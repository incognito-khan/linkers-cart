"use client";

import React, { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { gettingShipmentById } from "@/store/slices/shipmentSlice";
import Navbar from "@/components/layout/navbar";
import Image from "next/image";

// Mock data for the shipment
const shipmentData = {
  id: "SHP-2024-001234",
  trackingNumber: "TRK-XYZ1234567",
  status: "SHIPPED",
  createdAt: "2024-01-15T10:30:00Z",
  updatedAt: "2024-01-16T14:22:00Z",
  order: {
    number: "ORD-2024-005678",
    date: "2024-01-15T09:15:00Z",
    customer: {
      name: "Sarah Johnson",
      email: "sarah.johnson@email.com",
    },
  },
  shipping: {
    carrier: "FedEx",
    shippedAt: "2024-01-16T08:45:00Z",
    deliveredAt: null,
    address: {
      street: "1234 Oak Street",
      city: "San Francisco",
      state: "CA",
      zipCode: "94102",
      country: "United States",
    },
  },
  products: [
    {
      id: "1",
      name: "Wireless Bluetooth Headphones",
      image: "/placeholder.svg?height=80&width=80",
      quantity: 2,
      price: 129.99,
    },
    {
      id: "2",
      name: "USB-C Charging Cable",
      image: "/placeholder.svg?height=80&width=80",
      quantity: 1,
      price: 24.99,
    },
    {
      id: "3",
      name: "Phone Case - Clear",
      image: "/placeholder.svg?height=80&width=80",
      quantity: 1,
      price: 19.99,
    },
  ],
};

const statusColors = {
  PENDING: "bg-yellow-100 text-yellow-800 border-yellow-200",
  SHIPPED: "bg-blue-100 text-blue-800 border-blue-200",
  DELIVERED: "bg-green-100 text-green-800 border-green-200",
  CANCELLED: "bg-red-100 text-red-800 border-red-200",
};

function ProductCard({ product }) {
  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
      <div className="flex-shrink-0">
        <Image
          src={product?.product?.images?.[0]?.url || "/placeholder.svg"}
          alt={product?.product?.name}
          width={80}
          height={80}
          className="rounded-md object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-medium text-gray-900 truncate">
          {product?.product?.name}
        </h4>
        <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
          <span>Qty: {product?.quantity}</span>
          <span className="font-medium text-gray-900">
            ${product?.product?.price}
          </span>
        </div>
      </div>
      <div className="text-right">
        <div className="text-sm font-medium text-gray-900">
          ${(product?.price * product?.quantity).toFixed(2)}
        </div>
      </div>
    </div>
  );
}

export default function ShipmentDetailsPage() {
  const shipment = useSelector((state) => state.shipment.shipment);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { id } = useParams();
  const dispatch = useDispatch();
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const gettingShipmentData = async () => {
    await dispatch(
      gettingShipmentById({ setLoading, shipmentId: id })
    ).unwrap();
  };

  useEffect(() => {
    gettingShipmentData();
  }, [id]);

  const totalAmount = shipment?.items?.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );

  return (
    <div className="relative">
      {loading && (
        <div className="fixed bg-black/50 top-0 right-0 h-screen w-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Shipment Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 mb-2">
                  Shipment Details
                </h1>
              </div>
              <div className="mt-4 sm:mt-0">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${
                    statusColors[shipment?.status]
                  }`}
                >
                  {shipment?.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-2">
                  Tracking Information
                </h3>
                <p className="text-lg font-mono text-gray-900 mb-1">
                  {shipment?.trackingNumber}
                </p>
              </div>
              <div className="space-y-2">
                <div>
                  <span className="text-sm text-gray-500">Created: </span>
                  <span className="text-sm text-gray-900">
                    {formatDate(shipment?.createdAt)}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Updated: </span>
                  <span className="text-sm text-gray-900">
                    {formatDate(shipment?.updatedAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Order Summary
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Order Number: </span>
                  <span className="text-sm font-medium text-gray-900">
                    {shipment?.order?.orderNumber}
                  </span>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Order Date: </span>
                  <span className="text-sm text-gray-900">
                    {formatDate(shipment?.order?.createdAt)}
                  </span>
                </div>
                <div className="pt-2 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Customer
                  </h4>
                  <p className="text-sm text-gray-900">
                    {shipment?.address?.fullName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {shipment?.order?.user?.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Shipping Information
              </h2>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-500">Carrier: </span>
                  <span className="text-sm font-medium text-gray-900">
                    {shipment?.carrier}
                  </span>
                </div>
                {shipment?.shippedAt && (
                  <div>
                    <span className="text-sm text-gray-500">Shipped At: </span>
                    <span className="text-sm text-gray-900">
                      {formatDate(shipment?.shippedAt)}
                    </span>
                  </div>
                )}
                {shipment?.deliveredAt && (
                  <div>
                    <span className="text-sm text-gray-500">
                      Delivered At:{" "}
                    </span>
                    <span className="text-sm text-gray-900">
                      {formatDate(shipment?.deliveredAt)}
                    </span>
                  </div>
                )}
                <div className="pt-2 border-t border-gray-200">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">
                    Shipping Address
                  </h4>
                  <div className="text-sm text-gray-900 leading-relaxed">
                    <p>{shipment?.address?.street}</p>
                    <p>
                      {shipment?.address?.city}, {shipment?.address?.state}{" "}
                      {shipment?.address?.postalCode}
                    </p>
                    <p>{shipment?.address?.country}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Products Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-gray-900">
                Products ({shipment?.items?.length} items)
              </h2>
              <div className="text-right">
                <p className="text-sm text-gray-500">Total Amount</p>
                <p className="text-lg font-semibold text-gray-900">
                  ${totalAmount?.toFixed(2)}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {shipment?.items?.map((product) => (
                <ProductCard key={product?.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
