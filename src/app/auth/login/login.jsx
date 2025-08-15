"use client";
import React, { useState } from "react";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { doLogin } from "@/store/slices/userSlice";

function Login() {
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [passwordVisible, setpasswordVisible] = useState(false);
  const [role, setRole] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "User",
    stayLoggedIn: false,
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

  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const isAnyFieldEmpty = Object.values(formData).some(
  //     (value) => value === ""
  //   );

  //   if (isAnyFieldEmpty) {
  //     return toast.error("All fields are required");
  //   }
  //   console.log(formData);
  //   try {
  //     setIsLoggingIn(true);

  //     dispatch(doLogin({ setLoading, formData, router }));

  //     setFormData({
  //       email: "",
  //       password: "",
  //       role: "User",
  //       stayLoggedIn: false,
  //     });
  //   } catch (error) {
  //     toast.error(error.message);
  //   } finally {
  //     setIsLoggingIn(false);
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isAnyFieldEmpty = Object.values(formData).some(
      (value) => value === ""
    );
    if (isAnyFieldEmpty) {
      return toast.error("All fields are required");
    }

    try {
      setIsLoggingIn(true);

      const resultAction = await dispatch(doLogin({ setLoading, formData }));

      console.log(resultAction, "resultAction");

      if (doLogin.fulfilled.match(resultAction)) {
        const data = resultAction.payload;

        if (data?.incompleteVerification) {
          router.push(`/auth/verify-otp?id=${data.id}`);
        } else if (data?.success) {
          router.push("/");
        }
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoggingIn(false);
      setFormData({
        email: "",
        password: "",
        role: "User",
        stayLoggedIn: false,
      });
    }
  };

  return (
    <div className="w-full">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-50 bg-black/50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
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
            <div className="bg-bg-color h-[30px] m-2 rounded-2xl flex justify-between item-center mt-6">
              <div className="w-[80px] bg-white text-black rounded-2xl p-1 px-3 text-center text-xs font-semibold pt-[6px]">
                Login
              </div>
              <div className="text-xs w-[130px] text-gray-400 rounded-xl p-1 px-3 text-center font-semibold pt-[6px]">
                <label htmlFor="">Register as</label>
                <select
                  className="bg-transparent outline-none cursor-pointer relative left-[6px] top-[-15px]"
                  value={role}
                  onChange={handleSelectChange}
                >
                  <option value="" hidden></option>
                  <option value="Wholeseller">Wholeseller</option>
                  <option value="Factory">Factory</option>
                  <option value="Supplier">Supplier</option>
                  <option value="User">User</option>
                </select>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            <div>
              <p className="text-sm font-bold">Login to Your Account</p>
              <p className="text-sm mt-1 text-gray-400">
                Make sure that you already have an account.
              </p>
            </div>
            <div>
              <label htmlFor="email" className="text-sm font-bold">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => handleInputChange(e)}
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
                name="role"
                value={formData.role}
                // defaultValue={formData.role}
                onChange={(e) => handleInputChange(e)}
              >
                <option value="Wholeseller">Wholeseller</option>
                <option value="Factory">Factory</option>
                <option value="Supplier">Supplier</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>
            <div className="relative">
              <label htmlFor="password" className="text-sm font-bold">
                Password
              </label>
              <input
                name="password"
                value={formData.password}
                onChange={(e) => handleInputChange(e)}
                type={passwordVisible ? "text" : "password"}
                id="password"
                placeholder="Enter your password"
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
            <div className="flex justify-between items-center">
              <div>
                <input
                  type="checkbox"
                  id="login"
                  name="stayLoggedIn"
                  checked={formData.stayLoggedIn}
                  onChange={(e) => handleInputChange(e)}
                />
                <label htmlFor="login" className="ml-2 text-sm font-semibold">
                  Stay Loggined
                </label>
              </div>
              <div
                onClick={() => router.push("/auth/forgot-password")}
                className="text-sm font-semibold text-blue-800 cursor-pointer"
              >
                Forget Password?
              </div>
            </div>
            <div className="flex flex-col gap-4 mt-3 ">
              <button
                type="submit"
                className="text-sm font-bold bg-secondary-color text-white p-2 rounded-2xl cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
                disabled={isLoggingIn}
              >
                {isLoggingIn ? "Loggin in..." : "Login"}
              </button>
            </div>
          </form>

          <div className="flex flex-col gap-4 mt-3 ">
            <button
              className="text-sm font-bold bg-secondary-color text-white p-2 rounded-2xl cursor-pointer disabled:cursor-not-allowed"
              onClick={() => router.push("/auth/signup-user")}
              disabled={isLoggingIn}
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
