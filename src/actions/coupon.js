"use server";

import { prisma } from "@/lib/prisma";
import { getSession } from "./session";

export async function addCoupon(formData) {
  try {
    console.log(formData, 'formData from coupon actions')
    const user = await getSession();

    // console.log(user, 'user from coupon actions')

    if (!user || !["ADMIN", "FACTORY", "WHOLESELLER"].includes(user.role)) {
      return { error: "Not allowed" };
    }


    await prisma.coupon.create({
      data: {
        code: formData.code,
        discountType: formData.discountType,
        discountValue: parseFloat(formData.discountValue),
        maxUsage: parseInt(formData.maxUsage),
        minOrderAmount: parseInt(formData.minOrderAmount),
        isActive: formData.isActive,
        startDate: new Date(formData.startDate),
        endDate: new Date(formData.endDate),
      },
    });

    return { success: "Coupon crated successfully" };
  } catch (err) {
    return { error: "Failed to coupon category.", err };
  }
}

export async function getDashboardCoupons({ limit, page, search }) {
  try {
    const user = await getSession();

    if (!user) {
      return { error: "Please Login To View Coupons" };
    }

    if (!limit) limit = 10;
    if (!page) page = 1;

    const skip = (page - 1) * limit;

    const where = search?.trim()
      ? {
        OR: [
          { code: { contains: search, mode: "insensitive" } },
          {
            discountType: {
              equals: search.toUpperCase() === "PERCENTAGE" || search.toUpperCase() === "FIXED"
                ? search.toUpperCase()
                : undefined,
            },
          }
        ],
      }
      : {};

    const [data, count] = await Promise.all([
      prisma.coupon.findMany({
        where,
        skip,
        take: limit,
      }),
      prisma.coupon.count({ where }),
    ]);

    return { success: "All Coupons fetched", data, count };
  } catch (error) {
    console.error("Error fetching coupons:", error);
    return { error: "Internal server error" };
  }
}

export async function getCouponByCode({ couponCode }) {
  try {
    console.log(couponCode, 'couponCode from actions')

    const coupon = await prisma.coupon.findUnique({
      where: {
        code: couponCode,
      },
    });

    console.log(coupon, 'coupon from actions')

    if (!coupon  || !coupon.isActive || coupon.usedCount >= coupon.maxUsage) {
      console.log("Coupon not found or inactive or exceeded max usage");
      return { error: "Incorrect Coupon Code" };
    }

    return { success: true, coupon };
  } catch (error) {
    console.error("Error fetching coupon by ID:", error);
    return { error: "Internal server error" };
  }
}

export async function editCoupon(formData, id) {
  try {

    console.log(formData, 'actions Coupon edit')
    if (!id || typeof id !== "string") {
      return { error: "Invalid Coupon ID" };
    }

    const user = await getSession();

    if (!user) {
      return { error: "Unauthorized" };
    }

    let isCouponExist = await prisma.coupon.findUnique({
      where: {
        id,
      },
    });

    if (!isCouponExist) {
      return { error: "Coupon not found" };
    }

    let data = {
      code: formData.code,
      discountType: formData.discountType,
      discountValue: parseFloat(formData.discountValue),
      maxUsage: parseInt(formData.maxUsage),
      minOrderAmount: parseInt(formData.minOrderAmount),
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
    };
    if (typeof formData.isActive === 'boolean') {
      data.isActive = formData.isActive;
    }

    const coupon = await prisma.coupon.update({
      where: { id },
      data,
    });

    return { success: true, coupon };
  } catch (error) {
    return {
      error: "Coupon update failed.",
    };
  }
}

export async function deleteCoupon({ couponIds }) {
  try {
    // Normalize input
    const ids = Array.isArray(couponIds) ? couponIds : [couponIds];

    if (!ids.length || !ids.every(id => typeof id === "string")) {
      return { error: "Invalid coupon ID(s) provided" };
    }

    const user = await getSession();
    if (!user.role === "ADMIN") {
      return { error: "Unauthorized" };
    }

    // Fetch products (based on role)
    const coupons = await prisma.coupon.findMany({
      where: {
        id: { in: ids },
      },
    });

    if (!coupons.length) {
      return { error: "No matching coupons found or unauthorized" };
    }

    // Check which IDs are actually found and allowed
    const foundIds = coupons.map(c => c.id);
    const notFoundIds = ids.filter(id => !foundIds.includes(id));

    // Delete products
    await prisma.coupon.deleteMany({
      where: { id: { in: foundIds } },
    });

    const message =
      foundIds.length === 1
        ? "Coupon deleted successfully"
        : `${foundIds.length} coupons deleted successfully`;

    return {
      success: message,
      deleted: foundIds,
      skipped: notFoundIds,
    };
  } catch (error) {
    return { error: "Unable to delete coupon" };
  }
}
