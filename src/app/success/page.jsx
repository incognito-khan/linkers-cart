"use client";
import React, { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { confirmingOrder } from "@/store/slices/orderSlice";
import Navbar from "@/components/layout/navbar";
import Link from "next/link";

export default function OrderSuccessPage() {
  const dispatch = useDispatch();
  const pendingOrder = useSelector((state) => state.order.pendingOrder);
//   const [orderData, setOrderData] = useState(pendingOrder)
  const params = useSearchParams();
  const token = params.get("token");
  console.log(token, "token from success page");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.back();
    }
    confirmOrder();
  }, []);

  async function confirmOrder() {
    if (!pendingOrder) return;

    const isConfirmed = localStorage.getItem("orderConfirmed");
    if (isConfirmed) return;

    await dispatch(confirmingOrder({ pendingOrder, setLoading })).unwrap();
  }

  return (
    <div>
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar />
      <div
        className="overflow-hidden bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4"
        style={{ minHeight: "calc(100vh - 144px)" }}
      >
        <div className="w-full max-w-2xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center space-y-8">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center">
                <svg
                  className="w-12 h-12 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                Thank you for your order!
              </h1>
              <p className="text-xl text-gray-600 max-w-md mx-auto">
                Your order has been placed successfully and is being processed.
              </p>
            </div>

            {/* Order Number */}
            {/* <div className="bg-green-50 border-2 border-green-200 rounded-xl p-6">
              <p className="text-sm font-medium text-green-700 mb-2">
                Order Number
              </p>
              <p className="text-3xl font-bold text-green-800"># {orderData?.orderNumber}</p>
            </div> */}

            {/* Order Summary */}
            {/* <div className="bg-gray-50 rounded-xl p-8 text-left">
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">
                Order Summary
              </h2>

              <div className="space-y-6">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-lg font-semibold text-gray-700">
                    Total Paid:
                  </span>
                  <span className="text-xl font-bold text-gray-900">
                    ${orderData?.totalAmount}
                  </span>
                </div>

                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-lg font-semibold text-gray-700">
                    Payment Method:
                  </span>
                  <span className="text-lg text-gray-900">{orderData?.paymentMethod}</span>
                </div>

                <div className="py-3">
                  <span className="text-lg font-semibold text-gray-700 block mb-2">
                    Delivery Address:
                  </span>
                  <span className="text-lg text-gray-900">
                    {orderData?.street}, {orderData?.city}
                    <br />
                    {orderData?.state}, {orderData?.country} {orderData?.postalCode}
                  </span>
                </div>
              </div>
            </div> */}

            {/* Action Button */}
            <Link href={"/Shop"}>
              <button className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all duration-200 transform hover:scale-105 shadow-lg">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
