"use client";
import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Link from "next/link";

function SecuritySettings() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  return (
    <div className="w-full">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Settings</h1>
            <div className="flex gap-2">
              <button className="gap-2 items-center h-10 Mobile-lg:text-base Mobile-sm:text-sm  bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px]">
                Cancel
              </button>
              <button className="text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px] Mobile-sm:w-[60px]">
                <p className="font-lg text-sm text-white">Save</p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple text-white p-7 flex flex-col gap-4 rounded-md w-full">
            <div className="flex flex-col gap-3">
              <div className="flex gap-5 text-gray-300 Mobile-lg:justify-normal justify-between">
                <div className="flex flex-col gap-1">
                  <Link
                    href="/admin-dashboard/personal-profile-settings"
                    className="font-medium cursor-pointer"
                  >
                    Profile
                  </Link>
                </div>
                <Link
                  href="/admin-dashboard/personal-notification-settings"
                  className="font-medium cursor-pointer"
                >
                  Notifications
                </Link>
                <Link
                  href="/admin-dashboard/personal-account-settings"
                  className="font-medium cursor-pointer Mobile-lg:block hidden"
                >
                  Accounts
                </Link>
                <Link
                  href="/admin-dashboard/personal-security-settings"
                  className="font-medium cursor-pointer Mobile-lg:block hidden text-white"
                >
                  Security
                </Link>
              </div>
              <div className="flex gap-5 text-gray-300 Mobile-lg:hidden mt-[-10px] justify-between">
                <Link
                  href="/admin-dashboard/personal-account-settings"
                  className="font-medium cursor-pointer"
                >
                  Accounts
                </Link>
                <Link
                  href="/admin-dashboard/personal-security-settings"
                  className="font-medium cursor-pointer text-white"
                >
                  Security
                </Link>
              </div>
              <div className="border border-gray-400 w-full"></div>
            </div>
            <div className="w-full flex flex-col gap-5 pb-5">
              <div className="flex justify-between">
                <div className="flex flex-col gap-1 mt-[5px]">
                  <h1 className="text-lg font-semibold">Personalized Offers</h1>
                  <p className="text-gray-300 text-sm">
                    Receive offers made special for you
                  </p>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
              </div>
              <div className="border border-gray-400 mt-2"></div>
            </div>
            <div className="w-full flex flex-col gap-5 pb-5">
              <div className="flex justify-between">
                <div className="flex flex-col gap-1 mt-[-5px]">
                  <h1 className="text-lg font-semibold">Online Webinars</h1>
                  <p className="text-gray-300 text-sm">
                    Get notified about upcoming webinars
                  </p>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
              </div>
              <div className="border border-gray-400 mt-2"></div>
            </div>
            <div className="w-full flex flex-col gap-5 pb-5">
              <div className="flex justify-between">
                <div className="flex flex-col gap-1 mt-[-5px]">
                  <h1 className="text-lg font-semibold">New Features</h1>
                  <p className="text-gray-300 text-sm">
                    Updates about new features and product releases
                  </p>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
              </div>
              <div className="border border-gray-400 mt-2"></div>
            </div>
            <div className="w-full flex flex-col gap-5 ">
              <div className="flex justify-between">
                <div className="flex flex-col gap-1 mt-[-5px]">
                  <h1 className="text-lg font-semibold">
                    Security and Billing
                  </h1>
                  <p className="text-gray-300 text-sm">
                    Account security and notifications about billing
                  </p>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
              </div>
              <div className="border border-gray-400 mt-2"></div>
            </div>
            <div className="w-full flex flex-col gap-5 mt-2">
              <div className="flex justify-between">
                <div className="flex flex-col gap-1">
                  <h1 className="text-lg font-semibold">Marketing</h1>
                  <p className="text-gray-300 text-sm">
                    Receive marketing newsletters about our new products.
                  </p>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecuritySettings;
