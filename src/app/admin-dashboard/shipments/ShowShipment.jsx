"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { ShowShipmentTable } from "@/components/admin-dashboard/TableComponents/TableComponents";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { gettingAllShipments } from "@/store/slices/shipmentSlice";
import { useRouter } from "next/navigation";

function ShowShipment() {
  const shipments = useSelector((state) => state.shipment.shipments);
  // console.log(shipments, "shipments from ShowShipment component");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const fetchingAllShipments = async () => {
    await dispatch(gettingAllShipments({ setLoading })).unwrap();
  };

  useEffect(() => {
    fetchingAllShipments();
  }, []);

  return (
    <div className="w-full">
      <Navbar toggleSidebar={toggleSidebar} />
      {loading && (
        <div className="fixed bg-black/50 top-0 right-0 h-screen w-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Shipment</h1>
            <div className="flex">
              <button
                className="flex text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600 cursor-pointer"
                onClick={() =>
                  router.push("/admin-dashboard/shipments/add-shipment")
                }
              >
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
              {shipments?.length > 0 && !loading ? (
                <ShowShipmentTable shipments={shipments} fetchingAllShipments={fetchingAllShipments} setLoading={setLoading} />
              ): (
                <div className="flex justify-center text-[16px] font-medium mt-3 text-white">
                  <p>No Shipment Found!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowShipment;
