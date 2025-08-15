"use client";
import React, { useState } from "react";
import Images from "@/assets/Requirements/Requirements";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  changeForgotPassword,
  sendMailForForgotPassword,
} from "@/actions/user";
import { useSearchParams } from "next/navigation";

function ChangePassword() {
  const params = useSearchParams();
  const id = params.get("id");
  const [isChangingPass, setIsChangingPass] = useState(false);
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      return toast.error("Both fileds are required");
    }

    if (password !== confirmPassword) {
      return toast.error("Password are not matching");
    }

    try {
      setIsChangingPass(true);

      const res = await changeForgotPassword({ id, password });
      if (res?.success) {
        setPassword("");
        setConfirmPassword("");

        toast.success(res?.success);
        router.push(`/auth/login`);
      } else {
        toast.error(res?.error);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsChangingPass(false);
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
              <label htmlFor="password" className="text-sm font-bold">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                minLength={6}
                maxLength={15}
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="text-sm font-bold">
                Confirm Password
              </label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder=""
                minLength={6}
                maxLength={15}
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex flex-col gap-4 mt-3 ">
              <button
                type="submit"
                className="text-sm font-bold bg-secondary-color text-white p-2 rounded-2xl cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isChangingPass}
              >
                {isChangingPass ? "Changing Password..." : "Chnage Password"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ChangePassword;
