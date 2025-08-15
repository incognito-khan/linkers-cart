import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";

function CustomerInformationDetail() {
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
                Customer Information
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
          <div className="bg-custom-purple text-white p-7 rounded-md w-full">
            <div className="flex flex-col w-full gap-10">
              <div className="flex flex-col gap-1">
                <h1 className="font-semibold text-lg">Customer Information</h1>
                <p className="text-gray-300">
                  Most important information about the customer
                </p>
              </div>
              <div className="flex sm:flex-row flex-col w-full gap-5">
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">First Name</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="F">Last Name</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
              <div className="flex sm:flex-row flex-col w-full gap-5">
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Email Address</label>
                  <input
                    type="email"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Phone Number</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
              <div className="w-full border border-white"></div>
              <div className="flex flex-col gap-1">
                <h1 className="font-semibold text-lg">Customer Address</h1>
                <p className="text-gray-300">Shipping address information</p>
              </div>
              <div className="flex sm:flex-row flex-col w-full gap-5">
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Address</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Apartment</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
              <div className="flex sm:flex-row flex-col w-full gap-5">
                <div className="flex sm:w-[51.5%] w-full flex-col gap-1">
                  <label htmlFor="">City</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
                <div className="flex sm:w-[24.25%] w-full flex-col gap-1">
                  <label htmlFor="">Country</label>
                  <select
                    className="bg-transparent cursor-pointer p-2 outline-none border border-white rounded-md"
                    id="F"
                  >
                    <option value="Choose" hidden>
                      Choose
                    </option>
                  </select>
                </div>
                <div className="sm:flex hidden w-[24.25%] flex-col gap-1">
                  <label htmlFor="">Postal Code</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
              <div className="flex sm:flex-row flex-col w-full gap-5">
                <div className="flex sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Phone</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
                <div className="flex sm:hidden sm:w-1/2 w-full flex-col gap-1">
                  <label htmlFor="">Postal Code</label>
                  <input
                    type="text"
                    className="bg-transparent p-2 outline-none border border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
              <div className="w-full border border-white"></div>
              <div className="flex flex-col gap-1">
                <h1 className="font-semibold text-lg">Customer Notes</h1>
                <p className="text-gray-300">Add notes about customer</p>
              </div>
              <div className="flex w-full gap-5">
                <div className="flex w-full flex-col gap-1">
                  <label htmlFor="">Notes</label>
                  <textarea
                    type="text"
                    placeholder="Add notes about customer"
                    className="bg-transparent p-3 outline-none border resize-none border-white rounded-md"
                    id="F"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerInformationDetail;
