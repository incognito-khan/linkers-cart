"use client";

import { useState, useEffect, useMemo } from "react";
import OrderCard from "@/components/OrderCard/OrderCard";
import Spinner from "@/components/Spinner/Spinner";
import { getAllUserOrders } from "@/store/slices/orderSlice";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "@/components/layout/navbar";

const type = "all" | "pending" | "shipped" | "delivered" | "cancelled";

export default function OrdersPage() {
  const orders = useSelector((state) => state.order.orders);
  //   const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const dispatch = useDispatch();

  const gettingAllOrders = () => {
    dispatch(getAllUserOrders({ setLoading }));
  };

  useEffect(() => {
    gettingAllOrders();
  }, []);

  // Filter orders based on active filter
  const filteredOrders = useMemo(() => {
    if (activeFilter === "all") {
      return orders;
    }
    return orders.filter((order) => order.status === activeFilter);
  }, [orders, activeFilter]);

  // Calculate counts for each filter
  const filterCounts = useMemo(() => {
    const counts = {
      all: orders?.length,
      pending: orders?.filter((o) => o.status === "PENDING").length,
      processing: orders?.filter((o) => o.status === "PROCESSING").length,
      shipped: orders?.filter((o) => o.status === "SHIPPED").length,
      delivered: orders?.filter((o) => o.status === "DELIVERED").length,
    };
    return counts;
  }, [orders]);

  const filters = [
    { key: "all", label: "All Orders", count: filterCounts.all },
    { key: "PENDING", label: "Pending", count: filterCounts.pending },
    { key: "PROCESSING", label: "Processing", count: filterCounts.processing },
    { key: "SHIPPED", label: "Shipped", count: filterCounts.shipped },
    { key: "DELIVERED", label: "Delivered", count: filterCounts.delivered },
  ];

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                My Orders
              </h1>
              <p className="text-gray-600">Track and manage your orders</p>
            </div>

            {/* Loading Spinner */}
            <div className="flex flex-col items-center justify-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
              <p className="text-gray-600 text-lg">
                <Spinner />
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                My Orders
              </h1>
              <p className="text-gray-600">Track and manage your orders</p>
            </div>

            {/* Filter Bar */}
            <div className="mb-8">
              <div className="flex flex-wrap gap-2">
                {filters?.map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      activeFilter === filter.key
                        ? "bg-blue-600 text-white"
                        : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-200"
                    }`}
                  >
                    {filter.label}
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        activeFilter === filter.key
                          ? "bg-blue-500 text-white"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Orders List or Empty State */}
            {filteredOrders?.length === 0 ? (
              <div className="text-center py-16">
                <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {activeFilter === "all"
                    ? "No orders yet"
                    : `No ${activeFilter} orders found`}
                </h3>
                <p className="text-gray-600 mb-8 max-w-md mx-auto">
                  {activeFilter === "all"
                    ? "You haven't placed any orders yet. Start shopping to see your orders here!"
                    : `You don't have any orders with ${activeFilter} status at the moment.`}
                </p>
                {/* {activeFilter === "all" && (
                  <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Start Shopping
                  </button>
                )} */}
              </div>
            ) : (
              <div className="space-y-6">
                {filteredOrders?.map((order) => (
                  <OrderCard key={order?.id} order={order} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
