"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { OrderTableComponent } from "@/components/admin-dashboard/TableComponents/TableComponents";
import {
  gettingAllOrder,
  delOrder,
  updateOrder,
} from "@/store/slices/orderSlice";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "@/components/Spinner/Spinner";
import { CircleX } from "lucide-react";

function DashboardOrder() {
  const orders = useSelector((state) => state.order.orders);
  console.log(orders, "Orders from DashboardOrder");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isOrderViewOpen, setIsOrderViewOpen] = useState(false);
  const [orderViewData, setOrderViewData] = useState({});
  const dispatch = useDispatch();

  const gettingOrders = () => {
    dispatch(gettingAllOrder({ setLoading }));
  };

  useEffect(() => {
    gettingOrders();
  }, []);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleViewOrder = (order) => {
    setIsOrderViewOpen(true);
    setOrderViewData(order);
  };

  const handleDeleteOrder = async (orderId) => {
    await dispatch(delOrder({ orderId, setLoading })).unwrap();
    gettingOrders();
  };

  return (
    <div className="w-full relative">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-50 bg-black/50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      {isOrderViewOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white max-h-[800px] overflow-y-auto scrollbar-hide w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsOrderViewOpen(false)}
              />
            </div>
            <h2 className="mb-5 font-semibold text-[16px]">Order Details</h2>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Customer Name:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {orderViewData?.shippingAddress?.fullName}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Customer Email:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{orderViewData?.user?.email}</p>
              </div>
            </div>
            {orderViewData?.orderItems?.map((item, index) => (
              <>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Product {index + 1}:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">{item?.product?.name}</p>
                  </div>
                </div>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Quantity:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">{item?.quantity}</p>
                  </div>
                </div>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Price:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">{item?.product?.price}</p>
                  </div>
                </div>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Seller Email:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">
                      {item?.product?.createdBy?.email}
                    </p>
                  </div>
                </div>
              </>
            ))}
            {orderViewData?.coupon && (
              <>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Coupon Code:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">{orderViewData?.coupon?.code}</p>
                  </div>
                </div>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Coupon Discount:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">
                      {orderViewData?.coupon?.discountValue}{" "}
                      {`${
                        orderViewData?.coupon?.discountType === "PERCENTAGE"
                          ? "%"
                          : ""
                      }`}
                    </p>
                  </div>
                </div>
                <div className="w-full flex items-center gap-10 mt-5">
                  <div className="w-full text-right">
                    <h5 className="text-[14px]">Coupon Type:</h5>
                  </div>
                  <div className="w-full">
                    <p className="text-[14px]">
                      {orderViewData?.coupon?.discountType}
                    </p>
                  </div>
                </div>
              </>
            )}

            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Address:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{`${orderViewData?.shippingAddress?.street}, ${orderViewData?.shippingAddress?.city}, ${orderViewData?.shippingAddress?.state}, ${orderViewData?.shippingAddress?.country}`}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Total Amount:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{orderViewData?.totalAmount}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Order Status:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{orderViewData?.status}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Payment Status:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{orderViewData?.paymentStatus}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Payment Method:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{orderViewData?.paymentMethod}</p>
              </div>
            </div>
            <div className="flex justify-end w-full mt-10">
              <button
                onClick={() => setIsOrderViewOpen(false)}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Orders</h1>
            <div className="flex gap-2">
              <button className="gap-2 items-center sm:w-28 h-10 bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px]">
                Export
              </button>
              <button className="flex text-center gap-2 items-center sm:w-32 h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px]">
                <Image
                  src={Images.Add}
                  alt="BlueSettings"
                  className="w-6 h-6"
                />
                <p className="font-small text-sm text-white hidden sm:block">
                  Add Order
                </p>
                <p className="font-small text-sm text-white block sm:hidden">
                  Add
                </p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple p-7 rounded-md w-full">
            <div className="flex Mobile-sm:flex-col px-4 sm:flex-row justify-between w-full">
              <div className="flex gap-3">
                <div className="text-gray-400">
                  <select className="bg-transparent outline-none border border-white h-[40px] rounded-md px-2">
                    <option>Filter</option>
                  </select>
                </div>
                <div className="flex w-full">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="text-white w-full px-5 outline-none h-[40px] bg-transparent border border-white rounded-md"
                  ></input>
                </div>
              </div>
              <div className="flex sm:gap-3 Mobile-sm:mt-3 sm:mt-0 sm:justify-normal justify-between">
                <div className="border p-2 rounded-md ">
                  <Image
                    src={Images.Edit}
                    className="w-6 h-6 cursor-pointer"
                    alt=""
                  />
                </div>
                <div className="border p-2 rounded-md ml-4">
                  <Image
                    src={Images.Delete}
                    className="w-6 h-6 cursor-pointer"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className="mt-3">
              {!loading && !orders?.length ? (
                <div className="flex justify-center text-white text-lg font-semibold mt-7">
                  No Orders Found
                </div>
              ) : (
                <OrderTableComponent
                  orders={orders}
                  handleViewOrder={handleViewOrder}
                  handleDeleteOrder={handleDeleteOrder}
                  setLoading={setLoading}
                  gettingOrders={gettingOrders}
                />
              )}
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
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm Mobile-sm:hidden">
                  3
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  4
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm Mobile-sm:hidden">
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

export default DashboardOrder;
