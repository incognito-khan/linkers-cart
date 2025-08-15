"use client";
import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";

function AddCoupons() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="w-full">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center sm:w-full w-full justify-between bg-custom-purple Mobile-md:h-[80px] h-[100px] my-4 rounded-md text-white px-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <Image src={Images.ArrowLeft} className="w-6 h-6" alt="" />
                <span className="text-gray-300 sm:text-base text-sm">Back</span>
              </div>
              <h1 className="sm:text-xl sm:font-bold font-semibold text-md ">
                Add Coupons
              </h1>
            </div>
            <div className="flex gap-2 item Mobile-md:mt-6 mt-10">
              <button className="gap-2 items-center h-10 Mobile-lg:text-base Mobile-sm:text-sm  bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px]">
                Cancel
              </button>
              <button className="text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px] Mobile-sm:w-[60px]">
                <p className="font-lg text-sm text-white">Save</p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple p-7 rounded-md w-full">
            <div className="flex flex-col gap-6 text-white">
              <div className="flex flex-col gap-1">
                <h1 className="text-lg font-semibold">Coupon Information</h1>
                <p className="text-gray-200">
                  Code will be used by users in checkout
                </p>
              </div>
              <div className="flex sm:flex-row flex-col gap-5 w-full">
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <label htmlFor="p">Coupon Code</label>
                  <input
                    type="text"
                    id="p"
                    placeholder="Enter Coupon Code"
                    className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <label htmlFor="p">Coupon Name</label>
                  <input
                    type="text"
                    id="p"
                    placeholder="Enter Coupon Name"
                    className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  />
                </div>
              </div>
              <div className="border border-white my-5"></div>
              <div className="flex flex-col gap-1">
                <h1 className="text-lg font-semibold">Coupon Type</h1>
                <p className="text-gray-200">
                  Type of coupon you want to create
                </p>
              </div>
              <div className="flex md:flex-row flex-col gap-4 w-full">
                <div className="flex Mobile-lg:flex-row flex-col w-full gap-4">
                  <div className="flex flex-col gap-2 Mobile-lg:w-1/2 w-full cursor-pointer items-center justify-center border-2 border-blue-700 h-[108px] rounded-md">
                    <Image src={Images.AddCoupons1} className="w-6" alt="" />
                    <p className="text-blue-600 text-lg font-semibold">
                      Fixed Discount
                    </p>
                  </div>
                  <div className="flex flex-col gap-2 Mobile-lg:w-1/2 w-full cursor-pointer items-center justify-center border-2 border-white h-[108px] rounded-md">
                    <Image src={Images.AddCoupons2} className="w-5" alt="" />
                    <p className="text-lg">Fixed Discount</p>
                  </div>
                </div>
                <div className="flex Mobile-lg:flex-row flex-col w-full gap-4">
                  <div className="flex flex-col gap-2 Mobile-lg:w-1/2 w-full cursor-pointer items-center justify-center border-2 border-white h-[108px] rounded-md">
                    <Image src={Images.AddCoupons3} className="w-6" alt="" />
                    <p className="text-lg">Free Shipping</p>
                  </div>
                  <div className="flex flex-col gap-2 Mobile-lg:w-1/2 w-full cursor-pointer items-center justify-center border-2 border-white h-[108px] rounded-md">
                    <Image src={Images.Tag} className="w-6" alt="" />
                    <p className="text-lg">Price Discount</p>
                  </div>
                </div>
              </div>
              <div className="flex sm:flex-row flex-col gap-5 w-full">
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <label htmlFor="P">Discount Value</label>
                  <input
                    type="text"
                    id="P"
                    placeholder="Amount"
                    className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  />
                </div>
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <label htmlFor="Q">Applies to</label>
                  <select
                    type="text"
                    id="Q"
                    placeholder="Enter Coupon Name"
                    className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  >
                    <option value="Choose" hidden>
                      Choose
                    </option>
                  </select>
                </div>
              </div>
              <div className="flex sm:flex-row flex-col gap-5 w-full">
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <input
                    type="date"
                    id="P"
                    placeholder="Amount"
                    className="mt-[29px] bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  />
                  <div className="flex gap-2">
                    <input type="checkbox" id="a" />
                    <label htmlFor="a">Don't set duration</label>
                  </div>
                </div>
                <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                  <label htmlFor="k">Usage Limits</label>
                  <input
                    type="text"
                    id="k"
                    placeholder="Amount of uses"
                    className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  />
                  <div className="flex gap-2">
                    <input type="checkbox" id="d" />
                    <label htmlFor="d">Don't limit amout of uses</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddCoupons;
