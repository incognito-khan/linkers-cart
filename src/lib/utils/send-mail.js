import nodemailer from "nodemailer";

export const sendMailWithOtp = async (user, otp, otpExpiry) => {
  // write send mail with otp logic here
  try {
    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_PROVIDER, // or your email provider
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: `Linkers cart OTP Verification`,
      text: `Email: ${user.email}\nMessage: ${otp} \n OTP will be expired at ${otpExpiry}`,
    });

    return { success: "OTP sent" };
  } catch (error) {
    return { error: "Failed to send otp via email" };
  }
};
