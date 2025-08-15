"use client";

import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useState, useTransition } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { loginUser } from "@/actions/user";

export function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });
  const [isPending, startTransition] = useTransition();

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("All fields are required");
    }
    try {
      startTransition(async () => {
        const res = await loginUser({ formData });
        if (res?.success) {
          setFormData({
            email: "",
            password: "",
            rememberMe: false,
          });
          alert("logged in successfully");
        } else {
          alert(res?.error);
        }
      });
    } catch (error) {
      alert("Something went wrong");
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
                <p className="text-gray-600">Log In Your Account</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-transparent"
                  />
                </div>

                <div>
                  <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-transparent"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-[#6D62FF] border-gray-300 rounded focus:ring-[#6D62FF]"
                    />
                    <span className="ml-2 text-sm text-gray-600">
                      Remember me
                    </span>
                  </label>
                  <a
                    href="/forgot-password"
                    className="text-sm text-teal-600 hover:text-teal-700"
                  >
                    Forgot Password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#6D62FF] hover:bg-[#8f87ff] cursor-pointer text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Log In
                </button>
              </form>

              <div className="">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm my-4">
                    <span className="px-2 bg-gray-50 text-gray-500">OR</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  {/* Google Button */}
                  <button className="w-full group hover:bg-[#6D62FF] cursor-pointer flex items-center justify-center px-4 py-3 bg-white border border-gray-100 rounded-lg transition-colors">
                    <FcGoogle className="w-5 h-5 mr-3 group-hover:text-white" />
                    <span className="text-gray-700 group-hover:text-white">
                      Log In with Google
                    </span>
                  </button>

                  {/* Facebook Button */}
                  <button className="w-full group hover:bg-[#6D62FF] cursor-pointer flex items-center justify-center px-4 py-3 bg-white border border-gray-100 rounded-lg transition-colors">
                    <FaFacebookF className="w-5 h-5 mr-3 text-blue-600 group-hover:text-white" />
                    <span className="text-gray-700 group-hover:text-white">
                      Log In with Facebook
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Don't have an account?{" "}
                  <Link
                    href="/SignUp"
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Sign Up
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
