"use client";
import React, { useState } from "react";
import Images from "@/assets/Requirements/Requirements";
import Link from "next/link";
import Image from "next/image";
import { redirect, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { sendMailForForgotPassword } from "@/actions/user";

function ForgotPassword() {
  const [isSendingMail, setIsSendingMail] = useState(false);
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("User");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !role) {
      return toast.error("All fields are required");
    }

    try {
      setIsSendingMail(true);

      const res = await sendMailForForgotPassword({ email, role });
      if (res?.alraedySentMailAndIsValid) {
        toast.error(res.alraedySentMailAndIsValid);
        router.push(`/auth/verify-otp?id=${res.id}&mode=change-password`);
      } else if (res?.success) {
        setEmail("");
        setRole("");

        toast.success(res?.success);
        router.push(`/auth/verify-otp?id=${res.id}&mode=change-password`);
      } else {
        toast.error(res?.error);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSendingMail(false);
    }
  };

  return (
    <div className="w-full">
      <div className="flex justify-center">
        <div className="sm:w-2/4 sm:block hidden">
          <div className="flex sticky top-0 h-screen items-center bg-custom-purple justify-center px-3">
            <Image
              src={Images.Logo}
              className="4K-devive:h-[200px] 2K-devive:h-[150px] md:h-[100px] lg:h-[130px]"
              alt=""
            />
          </div>
        </div>
        <div className="bg-white sm:w-2/4 p-5 py-[60px]">
          <div className="bg-secondary-color flex-shrink h-[120px] rounded-xl p-3">
            <p className="text-gray-400 text-xs mb-1 px-3">Hello There,</p>
            <p className="text-white text-sm px-3">Wellcome Back</p>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <p className="text-sm font-bold">Forgot Password Recovery</p>
              <p className="text-sm mt-1 text-gray-400">
                Make sure that you already have an account.
              </p>
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-bold">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="block">
              <label htmlFor="role" className="text-sm font-bold block mb-2">
                Select Role
              </label>{" "}
              <select
                className="w-[100%] p-2 rounded-2xl border border-gray cursor-pointer"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="Wholeseller">Wholeseller</option>
                <option value="Factory">Factory</option>
                <option value="Supplier">Supplier</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div className="flex flex-col gap-4 mt-3 ">
              <button
                type="submit"
                className="text-sm font-bold bg-secondary-color text-white p-2 rounded-2xl cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isSendingMail}
              >
                {isSendingMail ? "Sending Mail..." : "Send"}
              </button>
            </div>
          </form>

          <div className="flex flex-col gap-4 mt-3 ">
            <button
              className="text-sm font-bold bg-secondary-color text-white p-2 rounded-2xl cursor-pointer disabled:cursor-not-allowed"
              onClick={() => router.push("/auth/login")}
              disabled={isSendingMail}
            >
              Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
