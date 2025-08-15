"use client";

import React from "react";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { verifyOtp, resendOtp, getOtpExpiryTime } from "@/actions/user";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

export function VerifyOtpForm() {
  const inputRefs = useRef([]);
  const router = useRouter();
  const [timeLeft, setTimeLeft] = useState(Number);
  const endTimeRef = useRef(null);
  const frameRef = useRef(null);
  const params = useSearchParams();
  const email = params.get("email");
  const [pending, startTransition] = useTransition();
  const [resendOtpLoading, setResendOtpLoading] = useState(false);

  const length = 6;
  const [otp, setOtp] = useState(new Array(length).fill(""));

  // countdown timer for otp
  const startTimer = (expiryInMs) => {
    endTimeRef.current = expiryInMs;

    const tick = () => {
      const now = Date.now();
      const remaining = Math.round((endTimeRef.current - now) / 1000);

      if (remaining <= 0) {
        setTimeLeft(0);
        cancelAnimationFrame(frameRef.current);
        return;
      }

      setTimeLeft(remaining);
      frameRef.current = requestAnimationFrame(tick);
    };

    tick();
  };

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }

    const getOtpExpiry = async () => {
      try {
        const res = await getOtpExpiryTime({ email });
        if (res?.success) {
          startTimer(res.otpExpiresAt);
        } else {
          return toast.error(res?.error);
        }
      } catch (error) {
        toast.error("Something went wrong");
      }
    };

    getOtpExpiry();
  }, []);

  const handlePaste = async (index, e) => {
    const pastedContent = await navigator.clipboard.readText();
    console.log(pastedContent);

    const newOtp = [...otp];

    for (let i = 0; i < pastedContent.length; i++) {
      if (index < length) {
        newOtp[index] = pastedContent[i];
        if (index < length - 1) {
          index++;
        }
      }
    }

    setOtp(newOtp);

    console.log(index);

    inputRefs.current[index].focus();
  };

  const handleChange = (index, e) => {
    const value = e.target.value;
    // if (isNaN(value)) return;

    const newOtp = [...otp];
    // allow only one input
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // submit trigger
    const combinedOtp = newOtp.join("");
    // if (combinedOtp.length === length) handleSubmit();

    // Move to next input if current field is filled
    if (value && index < length - 1 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleClick = (index) => {
    inputRefs.current[index].setSelectionRange(1, 1);

    // optional
    if (index > 0 && !otp[index - 1]) {
      inputRefs.current[otp.indexOf("")].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0 &&
      inputRefs.current[index - 1]
    ) {
      // Move focus to the previous input field on backspace
      inputRefs.current[index - 1].focus();
    }
  };

  const handleResendOtp = async () => {
    setResendOtpLoading(true);

    try {
      const res = await resendOtp({ email });
      if (res?.success) {
        startTimer(res.otpExpiresAt);
        setOtp(Array(length).fill(""));

        return toast.success("OTP sent to email successfully");
      } else {
        return toast.error(res?.error);
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setResendOtpLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (otp.some((el) => el === "")) {
      return toast.error("Please fill all the fields");
    }
    try {
      startTransition(async () => {
        const enteredOtp = otp.join("");
        const currentDateTime = new Date();
        const res = await verifyOtp({ enteredOtp, email, currentDateTime });
        if (res?.success) {
          setOtp(Array(length).fill(""));
          toast.success("OTP verified successfully");
          router.push(`/change-password?email=${email}`);
        } else {
          toast.error(res?.error);
        }
      });
    } catch (error) {
      toast.error("Something went wrong");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 relative overflow-hidden">
      <Navbar />

      <div className="relative z-10">
        {/* Main Content */}
        <div className="flex items-center justify-center min-h-[calc(100vh-120px)] px-4 mb-10">
          <div className="grid lg:grid-cols-2 gap- max-w-6xl w-full items-center mt-20">
            {/* Left Side - Illustration */}
            <div className="hidden lg:flex justify-center">
              <img src="/login.jpg" alt="" />
            </div>

            {/* Right Side - Login Form */}
            <div className="max-w-md mx-auto w-full bg-gray-100 p-7 rounded-lg">
              <div className="text-left mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Welcome To Linkers Cart
                </h2>
                <p className="text-gray-600">Enter OTP sent to your email</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="flex gap-[10px] justify-center">
                  {otp.map((value, index) => {
                    return (
                      <input
                        key={index}
                        type="text"
                        ref={(input) => (inputRefs.current[index] = input)}
                        value={value}
                        onChange={(e) => handleChange(index, e)}
                        onClick={() => handleClick(index)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                        onPaste={(e) => handlePaste(index, e)}
                        className="flex-1 w-full p-2 bg-white border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-blue-100 text-center"
                      />
                    );
                  })}
                </div>

                <div className="mt-8 text-center">
                  <div className="text-gray-600">
                    Didn't received otp via email or expired?{" "}
                    <button
                      type="button"
                      className="text-teal-600 hover:text-teal-700 border-0 font-medium cursor-pointer disabled:cursor-not-allowed "
                      onClick={handleResendOtp}
                      disabled={resendOtpLoading}
                    >
                      Resend
                    </button>
                  </div>
                </div>

                <div className="text-gray-600">
                  {" "}
                  {timeLeft > 0
                    ? `OTP expires in: ${formatTime(timeLeft)}`
                    : "OTP expired"}
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#6D62FF] hover:bg-[#8f87ff] cursor-pointer text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:cursor-not-allowed disabled:bg-[#8f87ff]"
                  disabled={pending}
                >
                  Verify
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
