"use client";
import React, { useState } from "react";
import Images from "@/assets/Requirements/Requirements";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { signupUser } from "@/actions/user";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

function signupUserForm() {
  const [isSigningUp, setIsSigningUp] = useState(false);

  const router = useRouter();
  const [passwordVisible, setpasswordVisible] = useState(false);
  const [role, setRole] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });

  const togglePasswordVisibility = () => {
    setpasswordVisible(!passwordVisible);
  };

  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;
    setRole(selectedValue);
    if (selectedValue === "Wholeseller") {
      router.push("/auth/signup-wholeseller");
    } else if (selectedValue === "Factory") {
      router.push("/auth/signup-factory");
    } else if (selectedValue === "Supplier") {
      router.push("/auth/signup-supplier");
    } else if (selectedValue === "User") {
      router.push("/auth/signup-user");
    }
  };

  const handleInputChange = (e) => {
    console.log(e.target);
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isAnyFieldEmpty = Object.values(formData).some(
      (value) =>
        value === "" || value === null || value === undefined || value === false
    );

    if (isAnyFieldEmpty) {
      return toast.error("All fields are required");
    }
    if (formData.password !== formData.confirmPassword) {
      return toast.error("Password not matching");
    }

    try {
      setIsSigningUp(true);
      const res = await signupUser({ formData, role: "User" });
      if (res?.success) {
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          agreeTerms: false,
        });

        toast.success(res?.success);
        router.push(`/auth/verify-otp?id=${res.id}`);
      } else {
        toast.error(res?.error);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsSigningUp(false);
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
          <div className="bg-[#30449E] flex-shrink h-[120px] rounded-xl p-3">
            <p className="text-gray-400 text-xs mb-1 px-3">Hello There,</p>
            <p className="text-white text-sm px-3">Wellcome Back, As User</p>
            <div className="bg-bg-color h-[30px] m-2 rounded-2xl flex justify-between item-center mt-6">
              <div
                onClick={() => router.push("/auth/login")}
                className="w-[80px] text-gray-400 rounded-2xl p-1 px-3 text-center text-xs font-semibold pt-[6px] cursor-pointer"
              >
                Login
              </div>
              <div className="text-xs w-[130px] bg-white text-black rounded-xl p-1 px-3 text-center font-semibold pt-[6px]">
                <label htmlFor="">Register as</label>
                <select
                  className="bg-transparent text-black outline-none relative cursor-pointer left-[6px] top-[-15px]"
                  value={role}
                  onChange={handleSelectChange}
                >
                  <option value="" hidden></option>
                  <option value="Wholeseller">Wholeseller</option>
                  <option value="Factory">Factory</option>
                  <option value="Supplier">Supplier</option>
                  <option value="User" disabled>
                    User
                  </option>
                </select>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <p className="text-sm font-bold">Create Your Account</p>
              <p className="text-sm mt-1 text-gray-400">
                Make sure your account keep secure.
              </p>
            </div>

            <div>
              <label htmlFor="name" className="text-sm font-bold">
                Full Name
              </label>
              <input
                onChange={(e) => handleInputChange(e)}
                name="name"
                value={formData.name}
                type="text"
                id="name"
                placeholder="Enter your email"
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="text-sm font-bold">
                Email Address
              </label>
              <input
                onChange={(e) => handleInputChange(e)}
                name="email"
                value={formData.email}
                type="email"
                id="email"
                placeholder="Enter your email"
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="relative">
              <label htmlFor="password" className="text-sm font-bold">
                Password
              </label>
              <input
                onChange={(e) => handleInputChange(e)}
                name="password"
                value={formData.password}
                type={passwordVisible ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
                minLength={6}
                maxLength={15}
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute inset-y-0 right-0 top-8 flex items-center pr-3 cursor-pointer">
                <Image
                  src={Images.hide}
                  alt="hide"
                  onClick={togglePasswordVisibility}
                  className="w-4 h-4"
                />
              </span>
            </div>
            <div className="relative">
              <label htmlFor="confirmPassword" className="text-sm font-bold">
                Confirm Password
              </label>
              <input
                onChange={(e) => handleInputChange(e)}
                name="confirmPassword"
                value={formData.confirmPassword}
                type={passwordVisible ? "text" : "password"}
                id="confirmPassword"
                minLength={6}
                maxLength={15}
                placeholder="Confirm your password"
                className="border border-gray-300 mt-2 w-full rounded-2xl text-sm h-10 px-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute inset-y-0 right-0 top-8 flex items-center pr-3 cursor-pointer">
                <Image
                  src={Images.hide}
                  alt="hide"
                  onClick={togglePasswordVisibility}
                  className="w-4 h-4"
                />
              </span>
            </div>
            <div>
              <input
                onChange={(e) => handleInputChange(e)}
                name="agreeTerms"
                checked={formData.agreeTerms}
                type="checkbox"
                id="login"
              />
              <label htmlFor="login" className="ml-2 text-sm font-semibold">
                I agree with the terms and conditions by creating an account
              </label>
            </div>
            <button
              type="submit"
              className="text-sm font-bold xl:h-[50px] bg-[#30449E] text-white p-2 rounded-2xl hover:bg-blue-600 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSigningUp ? "Creating Account..." : " Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default signupUserForm;
