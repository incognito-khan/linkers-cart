"use client";

import { FaHome, FaChevronRight } from "react-icons/fa";
import { FaGoogle, FaFacebookF } from "react-icons/fa";
import { useState, useTransition } from "react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import { FcGoogle } from "react-icons/fc";
import { signupUser } from "@/actions/user";

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    agreeTerms: false,
  });
  const [isPending, startTransition] = useTransition();

  const handleInputChange = async (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.agreeTerms
    ) {
      alert("All fields are required");
    }
    try {
      startTransition(async () => {
        const res = await signupUser({ formData });
        if (res?.success) {
          setFormData({
            fullName: "",
            email: "",
            password: "",
            agreeTerms: false,
          });
          alert(res?.success);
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

      <div className="relative z-10 my-10">
        {/* Main Content */}
        <div className="flex items-center justify-center min-h-[calc(100vh-120px)] px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl w-full items-center">
            {/* Left Side - Illustration */}
            <div className="hidden lg:flex justify-center">
              <img src="/SginUp.jpg" alt="" />
            </div>

            {/* Right Side - Sign Up Form */}
            <div className="max-w-md mx-auto w-full bg-gray-100 p-7 rounded-lg">
              <div className="text-left mb-8">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Welcome To Linkers Cart
                </h2>
                <p className="text-gray-600">Create New Account</p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-white border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#6D62FF] focus:border-transparent"
                  />
                </div>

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

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-red-500 border-gray-300 rounded focus:ring-red-500 mt-1"
                  />
                  <span className="ml-2 text-sm text-gray-600">
                    I agree with{" "}
                    <a href="#" className="text-teal-600 hover:text-teal-700">
                      Terms
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-teal-600 hover:text-teal-700">
                      Privacy
                    </a>
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-[#6D62FF] hover:bg-[#8f87ff] cursor-pointer text-white font-semibold py-3 px-4 rounded-lg transition-colors"
                >
                  Sign Up
                </button>
              </form>

              <div className="mt-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-gray-50 text-gray-500">OR</span>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button className="w-full group hover:bg-[#6D62FF] cursor-pointer flex items-center justify-center px-4 py-3 bg-white border border-gray-100 rounded-lg transition-colors">
                    <FcGoogle className="w-5 h-5 mr-3 group-hover:text-white" />
                    <span className="text-gray-700 group-hover:text-white">
                      Sign up with Google
                    </span>
                  </button>

                  <button className="w-full group hover:bg-[#6D62FF] cursor-pointer flex items-center justify-center px-4 py-3 bg-white border border-gray-100 rounded-lg transition-colors">
                    <FaFacebookF className="w-5 h-5 mr-3 group-hover:text-white text-blue-600" />
                    <span className="text-gray-700 group-hover:text-white">
                      Sign up with Facebook
                    </span>
                  </button>
                </div>
              </div>

              <div className="mt-8 text-center">
                <p className="text-gray-600">
                  Already have an account?{" "}
                  <a
                    href="#"
                    className="text-teal-600 hover:text-teal-700 font-medium"
                  >
                    Log In
                  </a>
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
