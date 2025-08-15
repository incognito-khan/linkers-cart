"use client";
import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";

function CategoryDescription() {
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
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full pr-3 lg:pl-0 pl-4 gap-5">
          <div className="flex items-center sm:w-full w-full justify-between bg-custom-purple h-[80px] my-4 rounded-md text-white px-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center">
                <Image src={Images.ArrowLeft} className="w-6 h-6" alt="" />
                <span className="text-gray-300 sm:text-base text-sm">Back</span>
              </div>
              <h1 className="sm:text-xl sm:font-bold font-semibold text-md ">
                Women Clothes
              </h1>
            </div>
            <div className="flex gap-2 item">
              <button className="gap-2 items-center h-10 Mobile-lg:text-base Mobile-sm:text-sm  bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px]">
                Cancel
              </button>
              <button className="text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px] Mobile-sm:w-[60px]">
                <p className="font-lg text-sm text-white">Save</p>
              </button>
            </div>
          </div>
          <div className="flex gap-10 w-full ">
            <div className="bg-custom-purple rounded-md text-white flex flex-col gap-5 p-7 xl:h-[1490px] w-full ">
              <h1 className="font-semibold text-xl">
                Products <span className="text-gray-400">12</span>
              </h1>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full h-[80px] flex gap-3 Mobile-lg:gap-5 items-center px-4 border border-white rounded-md relative group">
                <Image src={Images.options} className="h-7" alt="Options" />
                <Image
                  src={Images.Product2}
                  className="w-[50px] h-[50px]"
                  alt="Product"
                />
                <p>Women Striped T-Shirt</p>
                <div className="absolute right-4 hidden sm:flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="p-1 hover:text-gray-300">
                    <Image src={Images.Edit} className="w-6 h-6" alt="Edit" />
                  </button>
                  <button className="p-1 hover:text-gray-300">
                    <Image
                      src={Images.Delete}
                      className="w-6 h-6"
                      alt="Delete"
                    />
                  </button>
                </div>
              </div>
              <div className="w-full flex gap-4 cursor-pointer justify-center items-center h-[70px] border border-white rounded-md">
                <Image src={Images.BlueAdd} className="w-6 h-6" alt="" />
                <p className="text-blue-600">Add Product</p>
              </div>
              <div className="md:hidden block">
                <div className="rounded-md py-3">
                  <div className="flex flex-col gap-10">
                    <h1 className="text-xl font-semibold">
                      Category Visibility
                    </h1>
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
                      <span className="ml-3 text-white text-base">
                        Visible on site
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-full border-b border-white my-5"></div>
                <div className="rounded-md flex flex-col gap-5">
                  <h1 className="text-xl font-semibold">Category Info</h1>
                  <div className="flex flex-col gap-3">
                    <label htmlFor="label">Category Name</label>
                    <input
                      type="text"
                      className="p-2 rounded-md text-black outline-none"
                      id="label"
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <h1 className="">Image</h1>
                    <div className="flex flex-col text-black justify-center item-center w-[w-full] h-[186px] rounded-md bg-white">
                      <button className="border text-blue-600 text-lg font-medium border-gray-300 py-2 self-center w-[100px] rounded-md">
                        Add File
                      </button>
                      <p className="text-center mt-2">Or drag and drop files</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="md:flex hidden flex-col gap-6 text-white">
              <div className="bg-custom-purple xl:w-[350px] rounded-md p-7">
                <div className="flex flex-col gap-10">
                  <h1 className="text-xl font-semibold">Category Visibility</h1>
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
                    <span className="ml-3 text-white text-base">
                      Visible on site
                    </span>
                  </div>
                </div>
              </div>
              <div className="bg-custom-purple rounded-md w-[350px] p-7 flex flex-col gap-5">
                <h1 className="text-xl font-semibold">Category Info</h1>
                <div className="flex flex-col gap-3">
                  <label htmlFor="label">Category Name</label>
                  <input
                    type="text"
                    className="p-2 rounded-md text-black outline-none"
                    id="label"
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <h1 className="">Image</h1>
                  <div className="flex flex-col text-black justify-center item-center w-[w-full] h-[186px] rounded-md bg-white">
                    <button className="border text-blue-600 text-lg font-medium border-gray-300 py-2 self-center w-[100px] rounded-md">
                      Add File
                    </button>
                    <p className="text-center mt-2">Or drag and drop files</p>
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

export default CategoryDescription;
