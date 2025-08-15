"use client";
import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";

function GlobalSettings() {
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
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Choose a plan</h1>
          </div>
          <div className="bg-custom-purple text-white flex flex-col gap-6 p-7 rounded-md w-full">
            <div className="flex flex-col gap-4 justify-center items-center">
              <h1 className="font-semibold text-xl">Pricing Plans</h1>
              <div className="flex flex-col gap-1">
                <p className="mx-auto">
                  Familiarize yourself with the payment plans below.
                </p>
                <p className="mx-auto">
                  Pick best pracing plan to fit your needs.
                </p>
              </div>
              <div className="flex gap-1 mx-auto">
                <button className="bg-white py-2 text-black rounded-md px-4">
                  Bill Monthly
                </button>
                <button className="bg-white py-2 text-black rounded-md px-4">
                  Bill Annually
                </button>
              </div>
              <div className=" py-1 px-2 relative top-[640px] sm:top-[55px] md:left-0 sm:left-[150px] text-center rounded-md bg-blue-700">
                Recommended
              </div>
              <div className="w-full flex sm:flex-row flex-col gap-4 mt-5">
                <div className="md:w-1/3 sm:w-1/2 w-full border border-white flex gap-5 flex-col p-5 rounded-md">
                  <h1 className="text-3xl font-bold">
                    $12 <span className="text-base font-normal">/month</span>
                  </h1>
                  <div className="flex flex-col gap-1">
                    <h1 className="text-xl font-semibold">Basic Plan</h1>
                    <p>Start your business </p>
                  </div>
                  <div className="border border-gray-300 my-3"></div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free Domain</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Google Ads Credit</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 5 Users</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free SSL Security</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 100 Products</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Uncheck} className="w-5 h-5" alt="" />
                      <p>Chat Inbox</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Uncheck} className="w-5 h-5" alt="" />
                      <p>Unlimited Storage</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Uncheck} className="w-5 h-5" alt="" />
                      <p>No Transaction Fee</p>
                    </div>
                  </div>
                  <div className="flex justify-center mt-2">
                    <div className="bg-white w-full py-2 px-3 text-blue-800 font- text-center text-lg rounded-md">
                      Select Plan
                    </div>
                  </div>
                </div>
                <div className="md:w-1/3 sm:w-1/2 w-full border border-white flex gap-5 flex-col p-5 rounded-md">
                  <h1 className="text-3xl font-bold">
                    $20 <span className="text-base font-normal">/month</span>
                  </h1>
                  <div className="flex flex-col gap-1">
                    <h1 className="text-xl font-semibold">Professional</h1>
                    <p>Start your business </p>
                  </div>
                  <div className="border border-gray-300 my-3"></div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free Domain</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Google Ads Credit</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 5 Users</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free SSL Security</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 100 Products</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Chat Inbox</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Uncheck} className="w-5 h-5" alt="" />
                      <p>Unlimited Storage</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Uncheck} className="w-5 h-5" alt="" />
                      <p>No Transaction Fee</p>
                    </div>
                  </div>
                  <div className="flex justify-center mt-2">
                    <div className="w-full py-2 px-3 bg-blue-600 font- text-center text-lg rounded-md">
                      Select Plan
                    </div>
                  </div>
                </div>
                <div className="w-1/3 border border-white hidden md:flex gap-5 flex-col p-5 rounded-md">
                  <h1 className="text-3xl font-bold">
                    $45 <span className="text-base font-normal">/month</span>
                  </h1>
                  <div className="flex flex-col gap-1">
                    <h1 className="text-xl font-semibold">Business</h1>
                    <p>Start your business </p>
                  </div>
                  <div className="border border-gray-300 my-3"></div>
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free Domain</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Google Ads Credit</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 5 Users</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Free SSL Security</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Up to 100 Products</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Chat Inbox</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>Unlimited Storage</p>
                    </div>
                    <div className="flex gap-2 items-center">
                      <Image src={Images.Check} className="w-5 h-5" alt="" />
                      <p>No Transaction Fee</p>
                    </div>
                  </div>
                  <div className="flex justify-center mt-2">
                    <div className="w-full py-2 px-3 bg-white text-blue-800 font- text-center text-lg rounded-md">
                      Select Plan
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full border border-white flex gap-5 flex-col p-5 rounded-md">
                <h1 className="text-3xl font-bold">
                  $45 <span className="text-base font-normal">/month</span>
                </h1>
                <div className="flex flex-col gap-1">
                  <h1 className="text-xl font-semibold">Business</h1>
                  <p>Start your business </p>
                </div>
                <div className="border border-gray-300 my-3"></div>
                <div className="flex flex-col gap-3">
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Free Domain</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Google Ads Credit</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Up to 5 Users</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Free SSL Security</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Up to 100 Products</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Chat Inbox</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>Unlimited Storage</p>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Image src={Images.Check} className="w-5 h-5" alt="" />
                    <p>No Transaction Fee</p>
                  </div>
                </div>
                <div className="flex justify-center mt-2">
                  <div className="w-full py-2 px-3 bg-white text-blue-800 font- text-center text-lg rounded-md">
                    Select Plan
                  </div>
                </div>
              </div>
              <p className="text-gray-200 my-4 cursor-pointer">
                Cancel or upgrade your plan anytime
              </p>
            </div>
          </div>
          <div className="bg-custom-purple text-white flex flex-col gap-7 p-7 rounded-md w-full">
            <h1 className="text-xl font-semibold">
              Frequently Asked Questions
            </h1>
            <div className="border"></div>
            <div className="flex justify-between px-3 gap-3 items-center">
              <p className="sm:text-lg text-md">
                Is there any discount for yearly subscription?
              </p>
              <Image
                src={Images.DownArrow}
                className="w-3 h-2 cursor-pointer"
                alt=""
              />
            </div>
            <div className="border"></div>
            <div className="flex justify-between px-3 gap-3 items-center">
              <p className="sm:text-lg text-md">
                Can I change my current plan?
              </p>
              <Image
                src={Images.DownArrow}
                className="w-3 h-2 cursor-pointer"
                alt=""
              />
            </div>
            <div className="border"></div>
            <div className="flex justify-between px-3 gap-3 items-center">
              <p className="sm:text-lg text-md">
                How do I cancel a subscription?
              </p>
              <Image
                src={Images.DownArrow}
                className="w-3 h-2 cursor-pointer"
                alt=""
              />
            </div>
            <div className="border"></div>
            <div className="flex justify-between px-3 gap-3 items-center">
              <p className="sm:text-lg text-md">How to purchase a domain?</p>
              <Image
                src={Images.DownArrow}
                className="w-3 h-2 cursor-pointer"
                alt=""
              />
            </div>
            <div className="border"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GlobalSettings;
