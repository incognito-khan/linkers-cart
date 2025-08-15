"use client";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  User,
  XCircle,
  SquareChartGantt,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { gettingOrderById } from "@/store/slices/orderSlice";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import moment from "moment";
import Spinner from "@/components/Spinner/Spinner";
import Navbar from "@/components/layout/navbar";

function OrderItemCard({ item }) {
  return (
    <div className="flex items-center gap-4 p-4 border rounded-lg bg-white">
      <div className="flex-shrink-0">
        <img
          src={item?.product?.images?.[0]?.url || "/placeholder.svg"}
          alt={item?.product?.name}
          className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md border"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium text-gray-900 truncate">
          {item?.product?.name}
        </h3>
        <p className="text-sm text-gray-500 mt-1">Quantity: {item?.quantity}</p>
        <p className="text-sm text-gray-500">
          Price: ${item?.product?.price.toFixed(2)} each
        </p>
      </div>
      <div className="text-right">
        <p className="font-semibold text-gray-900">${item?.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default function OrderDetailsPage() {
  const order = useSelector((state) => state.order.order);
  const dispatch = useDispatch();
  const params = useParams();
  const orderId = params?.id;
  console.log("Order ID from params:", orderId);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const gettingOrder = async () => {
    await dispatch(gettingOrderById({ orderId, setLoading })).unwrap();
  };

  useEffect(() => {
    gettingOrder();
  }, []);

  useEffect(() => {
    console.log(order, "Order details fetched successfully");
  }, [order]);

  const baseSteps = [
    { name: "PENDING", icon: Clock },
    { name: "PROCESSING", icon: Package },
    { name: "SHIPPED", icon: Truck },
    { name: "DELIVERED", icon: CheckCircle },
  ];

  function getOrderSteps(currentStatus) {
    if (currentStatus === "CANCELLED") {
      return [
        {
          name: "CANCELLED",
          icon: XCircle,
          status: "current",
        },
      ];
    }

    const currentIndex = baseSteps.findIndex(
      (step) => step.name === currentStatus
    );

    return baseSteps.map((step, index) => {
      let status = "upcoming";
      if (index < currentIndex) status = "completed";
      else if (index === currentIndex) status = "current";

      return {
        ...step,
        status,
      };
    });
  }

  const getStatusColor = (status) => {
    switch (status) {
      case "COMPLETED":
        return "text-green-600 bg-green-100";
      case "current":
        return "text-blue-600 bg-blue-100";
      default:
        return "text-gray-400 bg-gray-100";
    }
  };

  const getConnectorColor = (status) => {
    return status === "COMPLETED" ? "bg-green-600" : "bg-gray-300";
  };

  const orderSteps = getOrderSteps(order?.status || "PENDING");

  const itemsTotal = order?.orderItems?.reduce((total, item) => {
    return total + item.product.price * item.quantity;
  }, 0);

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
        <div className="max-w-4xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          {order && typeof order === "object" && (
            <>
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                      #{order?.orderNumber}
                    </h1>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Order Date</p>
                    <p className="font-medium text-gray-900">
                      {moment(order?.createdAt).format("DD MMM YYYY")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-6">
                  Order Status
                </h2>

                {/* Mobile Progress */}
                <div className="sm:hidden">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-gray-900">
                      Current Status
                    </span>
                    <span className="text-sm font-medium text-blue-600">
                      {order?.status}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {orderSteps?.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <div
                          key={step.name}
                          className="flex items-center gap-3"
                        >
                          <div
                            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(
                              step.status
                            )}`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span
                            className={`text-sm ${
                              step.status === "current"
                                ? "font-medium text-gray-900"
                                : step.status === "completed"
                                ? "text-gray-700"
                                : "text-gray-400"
                            }`}
                          >
                            {step.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Desktop Progress */}
                <div className="hidden sm:block">
                  <div className="flex items-center justify-between">
                    {orderSteps?.map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <div
                          key={step.name}
                          className="flex flex-col items-center relative"
                        >
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(
                              step.status
                            )} mb-2`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span
                            className={`text-xs text-center ${
                              step.status === "current"
                                ? "font-medium text-gray-900"
                                : step.status === "completed"
                                ? "text-gray-700"
                                : "text-gray-400"
                            }`}
                          >
                            {step.name}
                          </span>
                          {index < orderSteps.length - 1 &&
                            orderSteps.length > 1 && (
                              <div
                                className={`absolute top-5 left-full w-full h-0.5 ${getConnectorColor(
                                  step.status
                                )} -translate-y-1/2`}
                                style={{ width: "calc(100vw / 5)" }}
                              />
                            )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">
                Estimated Delivery
              </span>
            </div>
            <p className="text-blue-800 font-semibold mt-1">
              {order.estimatedDelivery}
            </p>
          </div> */}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Shipping Information */}
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Shipping Information
                    </h2>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <User className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-900">
                          {order?.shippingAddress?.fullName}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Phone className="w-5 h-5 text-gray-400" />
                        <span className="text-gray-900">
                          {order?.shippingAddress?.phoneNumber}
                        </span>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                        <div className="text-gray-900">
                          <p>{`${order?.shippingAddress?.street}, ${order?.shippingAddress?.state}`}</p>
                          <p>
                            {order?.shippingAddress?.city},{" "}
                            {order?.shippingAddress?.postalCode}
                          </p>
                          <p>{order?.shippingAddress?.country}</p>
                        </div>
                      </div>
                      {!order?.shipment && (
                        <div className="flex items-center gap-3">
                          <SquareChartGantt className="w-5 h-5 text-gray-400" />
                          <span className="text-gray-900">
                            PENDING
                          </span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="bg-white rounded-lg shadow-sm p-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Order Items
                    </h2>
                    <div className="space-y-4">
                      {order?.orderItems?.map((item) => (
                        <OrderItemCard key={item.id} item={item} />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1">
                  {order?.shipment && (
                    <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                      <h2 className="text-lg font-semibold text-gray-900 mb-4">
                        Shipment Details
                      </h2>
                      <div className="space-y-3">
                        <div className="flex justify-between text-gray-600">
                          <span>Tracking Number</span>
                          <span className="text-xs">
                            {order?.shipment?.trackingNumber}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>Shipped At</span>
                          <span>
                            {moment(order?.shipment?.shippedAt).format(
                              "DD MMM YYYY"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>Delivered At</span>
                          <span>
                            {moment(order?.shipment?.deliveredAt).format(
                              "DD MMM YYYY"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between text-gray-600">
                          <span>Carrier</span>
                          <span>{order?.shipment?.carrier}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">
                      Order Summary
                    </h2>
                    <div className="space-y-3">
                      <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>${itemsTotal?.toFixed(2)}</span>
                      </div>
                      {order?.coupon && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount</span>
                          <span>
                            -$
                            {order?.coupon?.discountType === "PERCENTAGE"
                              ? `${order?.coupon?.discountValue?.toFixed(2)}%`
                              : `${order?.coupon?.discountValue?.toFixed(2)}`}
                          </span>
                        </div>
                      )}
                      {/* <div className="flex justify-between text-gray-600">
                      <span>Shipping</span>
                      <span>${order.summary.shipping.toFixed(2)}</span>
                    </div> */}
                      <div className="border-t pt-3">
                        <div className="flex justify-between text-lg font-semibold text-gray-900">
                          <span>Total</span>
                          <span>${order?.totalAmount?.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 space-y-3">
                      <button
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                        onClick={() => router.back()}
                      >
                        Back
                      </button>
                      {/* <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                      Contact Support
                    </button> */}
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
