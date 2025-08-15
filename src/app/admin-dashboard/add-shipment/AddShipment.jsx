"use client";
import React, { useState } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { AddShipmentTable } from "@/components/admin-dashboard/TableComponents/TableComponents";
import Image from "next/image";

function AddShipment() {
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
            <h1 className="text-xl font-bold">Shipment</h1>
            <div className="flex">
              <button className="flex text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600">
                <Image
                  src={Images.Add}
                  alt="BlueSettings"
                  className="w-6 h-6"
                />
                <p className="font-normal text-md text-white">Add</p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple p-7 rounded-md w-full">
            <div className="text-white w-full">
              <h1 className="text-2xl font-bold mb-4 text-white">
                Shipment Information
              </h1>
              <AddShipmentTable />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddShipment;
