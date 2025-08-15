"use client";
import React, { useState, useEffect } from "react";
import Images from "@/assets/Requirements/Requirements";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Image from "next/image";
import { gettingAllOrderUsers } from "@/store/slices/userSlice";
import { useDispatch, useSelector } from "react-redux";

function Customer() {
  const { users } = useSelector((state) => state.user);
  console.log("users:", users);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const getAllUsers = async () => {
    await dispatch(gettingAllOrderUsers({ setLoading })).unwrap();
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const data = [
    {
      name: "Rakesh Mishra",
      location: "Swaynchester",
      orders: 5,
      spent: "$961.14",
    },
    {
      name: "Lakshman Singh",
      location: "Kaydenville",
      orders: 12,
      spent: "$22.18",
    },
    {
      name: "Dinanath Sah",
      location: "East Freidaton",
      orders: 6,
      spent: "$59.64",
    },
    {
      name: "Anmol Yadav",
      location: "South Marcellus",
      orders: 3,
      spent: "$54.52",
    },
    {
      name: "Rauhaan Singh Rajput",
      location: "South Olestad",
      orders: 15,
      spent: "$45.8",
    },
    {
      name: "Lokesh Rahul",
      location: "Dereckberg",
      orders: 12,
      spent: "$85.78",
    },
    {
      name: "Randhir Kumar",
      location: "Francekview",
      orders: 5,
      spent: "$128.66",
    },
    {
      name: "Khushi Kumari",
      location: "Port Kathryne",
      orders: 7,
      spent: "$113.39",
    },
    {
      name: "Pooja Kumari",
      location: "McGlyntown",
      orders: 14,
      spent: "$80.80",
    },
    {
      name: "Ruhi Kumari",
      location: "Krystalview",
      orders: 5,
      spent: "$42.03",
    },
  ];

  return (
    <div className="w-full">
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Customer</h1>
            <div className="flex gap-2">
              <button className="gap-2 items-center sm:w-28 h-10 bg-white text-blue-600 rounded-md p-2 mobile-lg:w-[80px]">
                Export
              </button>
              <button className="flex text-center gap-2 items-center sm:w-[150px] h-10 rounded-md p-2 bg-blue-600 mobile-lg:w-[80px]">
                <Image
                  src={Images.Add}
                  alt="BlueSettings"
                  className="w-6 h-6"
                />
                <p className="font-small text-sm text-white hidden sm:block">
                  Add Customer
                </p>
                <p className="font-small text-sm text-white block sm:hidden">
                  Add
                </p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple flex flex-col gap-10 text-white p-7 rounded-md w-full">
            <div className="flex gap-5 text-gray-300 sm:justify-normal justify-between">
              <p className="font-medium cursor-pointer">All Customers</p>
              <p className="font-medium cursor-pointer">New Customers</p>
              <p className="font-medium cursor-pointer mobile-lg:block hidden">
                From Europe
              </p>
              <p className="font-medium cursor-pointer mobile-lg:block hidden">
                Returning Customers
              </p>
            </div>
            <div className="flex gap-5 text-gray-300 mobile-lg:hidden mt-[-10px] justify-between">
              <p className="font-medium cursor-pointer">From Europe</p>
              <p className="font-medium cursor-pointer">Returning Customers</p>
            </div>
            <div className="flex w-full">
              <div className="flex mobile-sm:flex-col sm:flex-row justify-between w-full">
                <div className="flex gap-3 w-full">
                  <div className="text-gray-400">
                    <select className="lg:w-[200px] sm:w-[150px] w-[100px] outline-none border border-white h-[50px] rounded-md px-2">
                      <option>Filter</option>
                    </select>
                  </div>
                  <div className="flex w-full">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="text-white w-full sm:w-[50%] px-5 outline-none h-[50px]  border border-white rounded-md"
                    ></input>
                  </div>
                </div>
                <div className="flex sm:gap-3 mobile-sm:mt-3 sm:mt-0 sm:justify-normal justify-between">
                  <div className="border p-2 rounded-md bg-white">
                    <Image
                      src={Images.Blue_Edit}
                      className="sm:w-10 sm:h-8 w-6 h-6 cursor-pointer"
                      alt=""
                    />
                  </div>
                  <div className="border p-2 rounded-md ml-4 bg-white">
                    <Image
                      src={Images.Blue_Delete}
                      className="sm:w-10 sm:h-8 w-6 h-6 cursor-pointer"
                      alt=""
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <div className="text-white rounded-md w-full">
                <h1 className="font-semibold text-xl mb-4">
                  Users <span className="text-gray-400">{users?.length}</span>
                </h1>

                {/* Table format for larger screens */}
                <div className="hidden sm:block w-full">
                  <table className="w-full text-left">
                    <thead>
                      <tr>
                        <th className="pb-2">
                          <input type="checkbox" />
                        </th>
                        <th className="pb-2">Name</th>
                        <th className="pb-2">Location</th>
                        <th className="pb-2">Email</th>
                        <th className="pb-2">Orders</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users?.map((user, index) => (
                        <tr key={index} className="border-b border-white">
                          <td className="py-2">
                            <input type="checkbox" />
                          </td>
                          <td className="py-2 flex items-center gap-2">
                            <img
                              src={user?.images?.[0]?.url}
                              alt={user?.name}
                              className="w-8 h-8 rounded-full"
                            />{" "}
                            {/* Placeholder for avatar */}
                            {user?.name}
                          </td>
                          <td className="py-2">{user?.countryAddress}</td>
                          <td className="py-2">{user?.email}</td>
                          <td className="py-2">{user?.totalOrders}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Card format for smaller screens */}
                {/* <div className="sm:hidden flex w-full flex-col gap-4">
                  {data.map((item, index) => (
                    <div
                      key={index}
                      className="bg-custom-purple rounded-md p-4 text-white border border-gray-200"
                    >
                      <div className="flex items-center justify-between">
                        <Image
                          src={Images.CAvatar1}
                          className="w-8 h-8"
                          alt=""
                        />{" "}
                        {/* Placeholder for avatar 
                        <input type="checkbox" className="ml-auto" />
                      </div>
                      <div className="mt-2">
                        <p className="flex justify-between">
                          <span>
                            <strong>Name:</strong>
                          </span>
                          <span>{item.name}</span>
                        </p>
                        <p className="flex justify-between">
                          <span>
                            <strong>Location:</strong>
                          </span>
                          <span>{item.location}</span>
                        </p>
                        <p className="flex justify-between">
                          <span>
                            <strong>Orders:</strong>
                          </span>
                          <span>{item.orders}</span>
                        </p>
                        <p className="flex justify-between">
                          <span>
                            <strong>Spent:</strong>
                          </span>
                          <span>{item.spent}</span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div> */}
              </div>
            </div>
            {/* <div className="flex sm:flex-row flex-col gap-3 items-center justify-between mt-5 text-white px-3">
              <div className="flex gap-2">
                <Image
                  src={Images.ArrowLeft}
                  className="w-6 h-6 mt-2 cursor-pointer"
                  alt=""
                />
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  1
                </div>
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  2
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm mobile-sm:hidden">
                  3
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  4
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm mobile-sm:hidden">
                  5
                </div>
                <div className="flex justify-center items-center w-9 h-9 cursor-pointer text-center rounded-sm">
                  ...
                </div>
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  24
                </div>
                <Image
                  src={Images.ArrowRight}
                  className="w-6 h-6 mt-2 cursor-pointer"
                  alt=""
                />
              </div>
              <p className="ml-3">275 Results</p>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Customer;
