"use server";

import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { isRedirectError } from "next/dist/client/components/redirect-error";
import { cookies } from "next/headers";
import crypto from "crypto";
import { sendMailWithOtp } from "@/lib/utils/send-mail";
import { generateSecureOTP } from "@/lib/utils/generate-otp";
import { getSession } from "./session";
import { uploadImageToCloudinary } from "@/lib/utils/upload-image";

export async function signupUser({ formData, role }) {
  try {
    const isAnyFieldEmpty = Object.values(formData).some(
      (value) =>
        value === "" || value === null || value === undefined || value === false
    );
    if (isAnyFieldEmpty) {
      return { error: "All fields are required" };
    }

    role = role.toUpperCase();
    const existingUser = await prisma.user.findUnique({
      where: {
        email_role: {
          email: formData.email,
          role: role,
        },
      },
    });

    if (existingUser) {
      return { error: "Email already in use." };
    }

    // common fields for all types of registrations
    const hashedPassword = await bcrypt.hash(formData.password, 10);
    let data = {
      email: formData.email,
      password: hashedPassword,
      role,
      agreeTerms: formData.agreeTerms,
    };

    // specific fields
    if (role === "WHOLESELLER") {
      data.companyName = formData.companyName;
      data.businessType = formData.businessType;
      data.phoneNumber = formData.phoneNumber;
      data.countryAddress = formData.countryAddress;
    } else if (role === "FACTORY") {
      data.factoryName = formData.factoryName;
      data.contactPerson = formData.contactPerson;
      data.industryType = formData.industryType;
      data.taxId = formData.taxId;
      data.phoneNumber = formData.phoneNumber;
      data.countryAddress = formData.countryAddress;
    } else if (role === "SUPPLIER") {
      data.companyName = formData.companyName;
      data.contactPerson = formData.contactPerson;
      data.businessType = formData.businessType;
      data.phoneNumber = formData.phoneNumber;
      data.countryAddress = formData.countryAddress;
    } else if (role === "USER") {
      data.name = formData.name;
    }

    const otp = generateSecureOTP(6);
    const hashedOtp = await bcrypt.hash(otp, 10);
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes

    data.otp = hashedOtp;
    data.otpExpiry = otpExpiry;

    const user = await prisma.user.create({
      data,
    });

    await sendMailWithOtp(user, otp, otpExpiry);

    console.log(user);
    return {
      success: "Account created successfully",
      id: user.id,
    };
  } catch (error) {
    console.log(error.message);
    return { error: error.message };
  }
}

export async function loginUser({ formData }) {
  const cookieStore = await cookies();
  // console.log(formData);
  try {
    let { email, password, role, stayLoggedIn } = formData;
    if (!email || !password || !role) {
      return { error: "All fields are required" };
    }
    role = role.toUpperCase();
    const existingUser = await prisma.user.findUnique({
      where: {
        email_role: {
          email,
          role,
        },
      },
    });
    if (!existingUser) {
      return { error: "No account with this email and role" };
    }
    if (
      existingUser &&
      !(await bcrypt.compare(password, existingUser.password))
    ) {
      return { error: "Invalid email or password" };
    }

    if (existingUser && !existingUser.isVerified) {
      const otp = generateSecureOTP(6);
      const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);
      const hashedOtp = await bcrypt.hash(otp, 10);

      const user = await prisma.user.update({
        where: {
          email_role: {
            email: existingUser.email,
            role: existingUser.role,
          },
        },
        data: {
          otp: hashedOtp,
          otpExpiry,
        },
      });

      await sendMailWithOtp(existingUser, otp, otpExpiry);

      return {
        incompleteVerification:
          "Incompleted verifiaction, complete your verification first",
        id: existingUser.id,
      };
    }
    // console.log(existingUser);

    const tokenData = {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email,
      role: existingUser.role,
      cart: existingUser.cart || []
    };

    const token = jwt.sign(tokenData, process.env.JWT_SECRET, {
      expiresIn: stayLoggedIn ? "7d" : "1d",
    });
    cookieStore.set("token", token, {
      httpOnly: true,
      secure: true,
    });
    return { success: "Logged in successfully. Welcome", existingUser };
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { error: error.message };
  }
}

export async function gettingSession() {
  try {
    const user = await getSession();
    if (!user) return { error: "unauthorized" }

    return { success: true, session: user };
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return { error: "Failed to fetch user", detail: error };
  }
}

export async function getUserById() {
  try {
    const user = await getSession();
    if (!user) return { error: "unauthorized" }

    const existingUser = await prisma.user.findUnique({
      where: {
        id: user.id
      },
    });
    if (!existingUser) {
      return { error: "No account found" };
    }

    return { success: "User Found!", user: existingUser };
  } catch (error) {
    console.error("Failed to fetch user:", error);
    return { error: "Failed to fetch user", detail: error };
  }
}

export async function getAllStores() {
  try {
    const user = await getSession();
    if (!user) return { error: "unauthorized" }

    const stores = await prisma.user.findMany({
      where: {
        role: "ADMIN"
      },
      include: {
        Category: true,
        addresses: {
          orderBy: {
            createdAt: 'desc'
          },
          take: 1
        }
      }
    });

    return { success: "All Stores Fetched", stores: stores };
  } catch (error) {
    console.error("Failed to fetch stores:", error);
    return { error: "Failed to fetch stores", detail: error };
  }
}

export async function getAllOrderUsers() {
  try {
    const user = await getSession();
    if (!user || user.role !== "ADMIN") {
      return { error: "Unauthorized" };
    }

    // Get all orders including userId and shippingAddress
    const allOrders = await prisma.order.findMany({
      select: {
        userId: true,
        shippingAddress: true,
      },
    });

    // Group and count orders per user
    const userOrderMap = new Map();

    allOrders.forEach(order => {
      const existing = userOrderMap.get(order.userId);

      if (existing) {
        existing.totalOrders += 1;
        if (!existing.shippingAddress && order.shippingAddress) {
          existing.shippingAddress = order.shippingAddress;
        }
      } else {
        userOrderMap.set(order.userId, {
          totalOrders: 1,
          shippingAddress: order.shippingAddress || null,
        });
      }
    });

    const userIds = Array.from(userOrderMap.keys());

    // Fetch user details
    const users = await prisma.user.findMany({
      where: {
        id: {
          in: userIds,
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
        images: true,
        countryAddress: true,
        // Add other fields if needed (e.g., role, phone, etc.)
      },
    });

    // Combine user data with order aggregation
    const result = users.map(user => {
      const orderInfo = userOrderMap.get(user.id);
      return {
        ...user,
        totalOrders: orderInfo?.totalOrders || 0,
        shippingAddress: orderInfo?.shippingAddress || null,
      };
    });

    return { success: true, users: result };
  } catch (error) {
    console.error("Failed to fetch order users:", error);
    return { error: "Failed to fetch order users", detail: error };
  }
}

export async function updateUser({ formData, id }) {
  try {
    const user = await getSession();
    if (!user) return { error: "unauthorized" }

    const existingUser = await prisma.user.findUnique({
      where: {
        id: user.id
      },
    });
    if (!existingUser) {
      return { error: "No account found" };
    }

    let uploadedImages = [];

    if (formData.images.length > 0) {
      // uploading images on cloudinary
      const files = formData.images;
      const folderName = "categories";

      for (let file of files) {
        const res = await uploadImageToCloudinary(file, folderName);
        if (res.success) {
          uploadedImages.push(res.uploadedImage);
        } else {
          return { error: "Error while uploading images" };
        }
      }

    }

    let data = {
      name: formData.name,
      phoneNumber: formData.phoneNumber,
      countryAddress: formData.countryAddress,
      images: uploadedImages
    };

    console.log(data, "data from actions", id, "id from actions")


    const updatedUser = await prisma.user.update({
      where: { id },
      data,
    });

    return { success: "Updated successfully", updatedUser };
  } catch (error) {
    console.error("Failed to update user:", error);
    return { error: "Failed to update user", detail: error };
  }
}

export async function sendMailForForgotPassword({ email, role }) {
  try {
    if (!email || !role) {
      return { error: "Email and role are required" };
    }
    role = role.toUpperCase();
    const existingUser = await prisma.user.findUnique({
      where: {
        email_role: {
          email,
          role,
        },
      },
    });
    if (!existingUser) {
      return { error: "No account registered with this email and role" };
    }

    const now = new Date();
    if (existingUser && existingUser.otpExpiry > now) {
      // Already sent and still valid → skip sending
      return {
        alraedySentMailAndIsValid: "Email is already sent",
        id: existingUser.id,
      };
    }

    const otp = generateSecureOTP(6);

    const hashedOtp = await bcrypt.hash(otp, 10);
    const otpExpiry = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes
    console.log("forgot password fnx", otpExpiry.getTime(), Date.now());

    // Save OTP and expiry in DB
    const user = await prisma.user.update({
      where: {
        email_role: {
          email,
          role,
        },
      },
      data: {
        otp: hashedOtp,
        otpExpiry,
      },
    });

    // write send mail with otp logic here
    try {
      await sendMailWithOtp(user, otp, otpExpiry);

      console.log("After forgot mail send", otpExpiry.getTime(), Date.now());

      return {
        success: "OTP sent to email successfully",
        id: user.id,
      };
    } catch (error) {
      return { error: "Failed to send OTP" };
    }
  } catch (error) {
    if (isRedirectError(error)) throw error;
    return { error: error.message };
  }
}

export async function resendOtp({ id }) {
  if (!id) {
    return { error: "Id is required" };
  }

  // generating otp
  function generateSecureOTP(length) {
    const digits = "0123456789";
    let otp = "";
    for (let i = 0; i < length; i++) {
      const index = crypto.randomInt(0, digits.length);
      otp += digits[index];
    }
    return otp;
  }
  const otp = generateSecureOTP(6);
  const hashedOtp = await bcrypt.hash(otp, 10);
  const otpExpiry = new Date(Date.now() + 5 * 60 * 1000);

  // Save OTP and expiry in DB
  const user = await prisma.user.update({
    where: {
      id,
    },
    data: {
      otp: hashedOtp,
      otpExpiry: otpExpiry,
    },
  });

  // write send mail with otp logic here
  try {
    await sendMailWithOtp(user, otp, otpExpiry);

    return {
      success: "Email sent successfully",
      otpExpiresAt: otpExpiry.getTime(),
    };
  } catch (error) {
    return { error: error.message };
  }
}

export async function getOtpExpiryTime({ id }) {
  if (!id) {
    return { error: "Id is required" };
  }

  try {
    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    const otpExpiry = user?.otpExpiry.getTime();
    console.log("Get otp expiry", otpExpiry, Date.now());

    return {
      success: "OTP expiry got successfully",
      otpExpiresAt: otpExpiry,
    };
  } catch (error) {
    return { error: error.message };
  }
}

export async function verifyOtp({ enteredOtp, id, currentDateTime }) {
  // verify otp logic here
  try {
    if (!id || !enteredOtp) {
      return { error: "Id and OTP are required" };
    }

    const user = await prisma.user.findUnique({
      where: {
        id,
      },
    });

    if (!user || !user.otp || !user.otpExpiry) {
      return { error: "OTP not found or expired" };
    }

    if (!(await bcrypt.compare(enteredOtp, user?.otp))) {
      return { error: "Invalid OTP" };
    }

    if (currentDateTime > user.otpExpiry) {
      return { error: "OTP expired" };
    }

    // Optional: Clear OTP from DB after successful verification
    await prisma.user.update({
      where: {
        id,
      },
      data: {
        otp: null,
        otpExpiry: null,
        isVerified: true,
      },
    });

    return { success: "OTP verified successfully" };
  } catch (error) {
    console.error("Verify OTP Error:", error);
    return { error: error.message };
  }
}

export async function changeForgotPassword({ id, password }) {
  try {
    if (!password || !id) {
      return { error: "Password and id are required" };
    }
    // change forgot password in DB logic here
    const hashedPassword = await bcrypt.hash(password, 10);

    // Update password in DB
    await prisma.user.update({
      where: {
        id,
      },
      data: {
        password: hashedPassword,
      },
    });

    return { success: "Password changed successfully" };
  } catch (error) {
    return { error: "Something went wrong" };
  }
}

export async function logoutUser() {
  const cookieStore = await cookies();
  try {
    cookieStore.set("token", "", {
      httpOnly: true,
      secure: true,
      expires: new Date(0), // Expire immediately
    });

    return { success: "Logged out successfully" };
  } catch (error) {
    return { error: "Something went wrong while logging out" };
  }
}
