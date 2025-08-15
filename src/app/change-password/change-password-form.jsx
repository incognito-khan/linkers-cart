"use client";

import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useState, useTransition } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { changeForgotPassword } from "@/actions/user";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { redirect } from "next/navigation";
import { useRouter } from "next/navigation";

export function ChangePasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const params = useSearchParams();
  const email = params.get("email");
  const [pending, startTransition] = useTransition();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      return toast.error("Please fill all the fields");
    } else if (password !== confirmPassword) {
      return toast.error("Password not matching");
    }

    try {
      startTransition(async () => {
        const res = await changeForgotPassword({ email, password });
        if (res?.success) {
          setPassword("");
          setConfirmPassword("");
          toast.success("Password changed successfully");
          router.push("/login");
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
                <p className="text-gray-600">Change your password</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-transparent"
                    autoFocus
                  />
                </div>

                <div>
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-transparent"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#6D62FF] hover:bg-[#8f87ff] cursor-pointer text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:cursor-not-allowed disabled:bg-[#8f87ff]"
                  disabled={pending}
                >
                  Change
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
