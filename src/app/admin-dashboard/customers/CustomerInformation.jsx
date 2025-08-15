import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { StarRating } from "../charts/charts";
import { OrderTable } from "../TableComponents";

function CustomerInformation() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const [tags, setTags] = useState(["Vip Customer", "Europe"]);

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <div className="w-full text-white">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full pr-3 lg:pl-0 pl-4 gap-5">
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
          <div className="flex gap-10">
            <div className="bg-custom-purple md:w-[70%] w-full md:h-[400px] h-[500px] px-6 rounded-lg">
              <div className="md:flex md:flex-row flex-col items-center justify-between">
                <div className="flex gap-5 py-7 ">
                  <Image
                    src={Images.avatar}
                    className="w-[70px] h-[70px]"
                    alt=""
                  />
                  <div className="flex flex-col">
                    <h1 className="font-semibold mb-2">Asia Iktiar</h1>
                    <p className="text-gray-300">Pakistan</p>
                    <p className="text-gray-300">5 Order</p>
                    <p className="text-gray-300">Customer for 9 years</p>
                  </div>
                </div>
                <div className="flex items-center justify-center my-5">
                  <StarRating rating={4.5} />
                </div>
              </div>
              <div className="border border-white mb-6"></div>
              <div className="flex flex-col gap-7">
                <h1 className="font-semibold text-lg">Customer Notes</h1>
                <div className="flex flex-col gap-2">
                  <label htmlFor="N" className="text-gray-300">
                    Notes
                  </label>
                  <textarea
                    className="bg-transparent border border-white rounded-md p-3 resize-none outline-none"
                    id="N"
                    placeholder="Add notes about customer"
                  ></textarea>
                </div>
              </div>
            </div>
            <div className="md:flex flex-col gap-5 w-[30%] hidden">
              <div className="bg-custom-purple w-full p-7 rounded-md">
                <div className="flex mb-5 justify-between">
                  <h1 className="font-semibold text-lg">Overview</h1>
                  <p className="text-blue-500">Edit</p>
                </div>
                <div className="flex text-gray-300 flex-col gap-3">
                  <p>Address</p>
                  <div className="flex flex-col">
                    <p>Panapur langa</p>
                    <p>Hajipur vaishail</p>
                    <p>84414</p>
                    <p>India</p>
                  </div>
                  <div className="flex flex-col ">
                    <p>Email Address</p>
                    <p>randhirppl@gmail.com</p>
                  </div>
                  <div className="flex flex-col ">
                    <p>Phone</p>
                    <p>+91 8804789764</p>
                  </div>
                  <div className="border border-white my-4"></div>
                  <p className="text-red-600">Delete Customer</p>
                </div>
              </div>
            </div>
          </div>
          <div className="md:hidden flex flex-col gap-5">
            <div className="bg-custom-purple w-full p-7 rounded-md">
              <div className="flex mb-5 justify-between">
                <h1 className="font-semibold text-lg">Overview</h1>
                <p className="text-blue-500">Edit</p>
              </div>
              <div className="flex text-gray-300 flex-col gap-3">
                <p>Address</p>
                <div className="flex flex-col">
                  <p>Panapur langa</p>
                  <p>Hajipur vaishail</p>
                  <p>84414</p>
                  <p>India</p>
                </div>
                <div className="flex flex-col ">
                  <p>Email Address</p>
                  <p>randhirppl@gmail.com</p>
                </div>
                <div className="flex flex-col ">
                  <p>Phone</p>
                  <p>+91 8804789764</p>
                </div>
                <div className="border border-white my-4"></div>
                <p className="text-red-600">Delete Customer</p>
              </div>
            </div>
          </div>
          <div className="flex gap-10 w-full md:mt-[290px] mt-[330px]">
            <div className="bg-custom-purple md:w-[70%] w-full flex flex-col gap-5 rounded-md p-3 mt-[-320px]">
              <h1 className="text-lg font-semibold px-6 py-2">
                Customer Orders
              </h1>
              <div className="mt-[-12px]">
                <OrderTable />
              </div>
            </div>
            <div className="bg-custom-purple md:block hidden w-[30%] xl:h-[250px] h-[260px] mt-[-280px] p-7 rounded-md">
              <div className="flex flex-col gap-1">
                <h1 className="text-lg font-semibold mb-5">Tags</h1>
                <label htmlFor="tag">Add Tags</label>
                <input
                  type="text"
                  placeholder="Enter Tag Name"
                  id="tag"
                  className="p-2 rounded-md bg-transparent outline-none border border-white px-4"
                />
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag) => (
                    <div
                      key={tag}
                      className="flex items-center bg-gray-200 text-gray-600 px-3 py-1 rounded-md mt-2 text-sm"
                    >
                      <span>{tag}</span>
                      <button
                        className="ml-2 text-gray-400 hover:text-gray-600"
                        onClick={() => removeTag(tag)}
                      >
                        &#x2715;
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerInformation;
