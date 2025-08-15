"use client";

import { gettingAllOrder } from "@/store/slices/orderSlice";
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "@/components/layout/navbar";
import { addShipment } from "@/store/slices/shipmentSlice";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";

const shippingCarriers = [
  "DHL Express",
  "FedEx",
  "UPS",
  "Leopards Courier",
  "TCS",
  "PostEx",
  "Blue Dart",
  "DTDC",
];

export default function AddShipmentPage() {
  const orders = useSelector((state) => state.order.orders);
  const user = useSelector((state) => state.user.user);
  //   const [orders, setOrders] = useState([])
  const [selectedOrderId, setSelectedOrderId] = useState("");
  const [orderDetails, setOrderDetails] = useState(null);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [shippingCarrier, setShippingCarrier] = useState("");
  const [expectedDeliveryDate, setExpectedDeliveryDate] = useState("");
  const [shippedDate, setShippedDate] = useState("");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(gettingAllOrder({ setLoading }));
  }, []);

  useEffect(() => {
    if (selectedOrderId && orders?.length > 0) {
      const foundOrder = orders.find((order) => order.id === selectedOrderId);

      console.log(foundOrder, "foundOrder from useEffect add shipment page");

      if (foundOrder) {
        setLoading(true);

        console.log(user, "user from useEffect ");

        let updatedOrder;

        if (user.role !== "ADMIN") {
          const filteredProducts =
            foundOrder.orderItems?.filter(
              (item) => item.product?.createdBy.id === user.id
            ) || [];

          console.log(filteredProducts, "filteredProducts");

          updatedOrder = { ...foundOrder, orderItems: filteredProducts };
        } else {
          updatedOrder = foundOrder;
        }        

        // Simulate delay if needed, remove if you're using real data
        setTimeout(() => {
          setOrderDetails(updatedOrder); // Set full order object
          setSelectedProducts([]); // Clear previous selection
          setLoading(false);
        }, 500);
      } else {
        setOrderDetails(null);
        setSelectedProducts([]);
      }
    } else {
      setOrderDetails(null);
      setSelectedProducts([]);
    }
  }, [selectedOrderId, orders, user]);

  const handleOrderChange = (e) => {
    setSelectedOrderId(e.target.value);
  };

  const handleProductSelection = (productId, isChecked) => {
    if (isChecked) {
      setSelectedProducts((prev) => [...prev, productId]);
    } else {
      setSelectedProducts((prev) => prev.filter((id) => id !== productId));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      orderId: selectedOrderId,
      items: selectedProducts.map((productId) => {
        const product = orderDetails?.orderItems?.find(
          (item) => item.id === productId
        );
        return {
          productId: product?.product?.id,
          quantity: product?.quantity,
          price: product?.price,
        };
      }),
      carrier: shippingCarrier,
      deliveredAt: expectedDeliveryDate ? new Date(expectedDeliveryDate) : null,
      shippedAt: shippedDate ? new Date(shippedDate) : null,
      addressId: orderDetails?.shippingAddress?.id || null,
    };

    if (
      !formData.orderId ||
      !formData.items.length ||
      formData.items.some(
        (item) => !item.productId || !item.quantity || !item.price
      ) ||
      !formData.carrier ||
      !formData.deliveredAt ||
      !formData.shippedAt ||
      !formData.addressId
    ) {
      return toast.error("Please fill all required fields correctly.");
    }

    console.log("Shipment data:", formData);
    dispatch(addShipment({ formData, setLoading }));

    // Reset form after submission
    setSelectedOrderId("");
    setOrderDetails(null);
    setSelectedProducts([]);
    setShippingCarrier("");
    setExpectedDeliveryDate("");
    setTrackingNumber("");
    router.back();
  };

  return (
    <div>
      <Navbar />
      {loading && (
        <div className="fixed bg-black/50 top-0 right-0 h-screen w-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <h1
          style={{
            fontSize: "28px",
            fontWeight: "bold",
            marginBottom: "30px",
            textAlign: "center",
            color: "#1f2937",
          }}
        >
          Add New Shipment
        </h1>

        <form onSubmit={handleSubmit}>
          {/* Order Selection */}
          <div style={{ marginBottom: "30px" }}>
            <label
              htmlFor="order-select"
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
                color: "#374151",
              }}
            >
              Select Order
            </label>
            <select
              id="order-select"
              value={selectedOrderId}
              onChange={handleOrderChange}
              style={{
                width: "100%",
                padding: "12px",
                border: "2px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                backgroundColor: "white",
                cursor: "pointer",
              }}
            >
              <option value="">Choose an order...</option>
              {orders?.map((order) => (
                <option key={order?.id} value={order?.id}>
                  {order?.orderNumber} - {order?.shippingAddress?.fullName}
                </option>
              ))}
            </select>
          </div>

          {/* Order Details & Product Selection */}
          {selectedOrderId && (
            <div style={{ marginBottom: "30px" }}>
              {loading ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "40px",
                    color: "#6b7280",
                  }}
                >
                  Loading order details...
                </div>
              ) : orderDetails ? (
                <>
                  {/* Shipping Address */}
                  <div
                    style={{
                      backgroundColor: "#f9fafb",
                      padding: "20px",
                      borderRadius: "8px",
                      marginBottom: "20px",
                    }}
                  >
                    <h3
                      style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        marginBottom: "10px",
                        color: "#1f2937",
                      }}
                    >
                      Shipping Address
                    </h3>
                    <p style={{ color: "#4b5563", lineHeight: "1.5" }}>
                      {orderDetails?.shippingAddress?.street}
                      <br />
                      {orderDetails?.shippingAddress?.city},{" "}
                      {orderDetails?.shippingAddress?.state}{" "}
                      {orderDetails?.shippingAddress?.postalCode}
                      <br />
                      {orderDetails?.shippingAddress?.country}
                    </p>
                  </div>

                  {/* Product Selection */}
                  <div>
                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: "600",
                        marginBottom: "15px",
                        color: "#1f2937",
                      }}
                    >
                      Select Products to Ship
                    </h3>

                    <div
                      style={{
                        display: "grid",
                        gap: "15px",
                        gridTemplateColumns:
                          "repeat(auto-fill, minmax(300px, 1fr))",
                      }}
                    >
                      {orderDetails?.orderItems?.map((product) => (
                        <div
                          key={product?.id}
                          style={{
                            border: "2px solid #e5e7eb",
                            borderRadius: "12px",
                            padding: "16px",
                            backgroundColor: "white",
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                            cursor: "pointer",
                            transition: "all 0.2s ease",
                            ...(selectedProducts.includes(product?.id)
                              ? {
                                  borderColor: "#3b82f6",
                                  backgroundColor: "#eff6ff",
                                }
                              : {}),
                          }}
                          onClick={() => {
                            const isSelected = selectedProducts.includes(
                              product?.id
                            );
                            handleProductSelection(product?.id, !isSelected);
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product?.id)}
                            onChange={(e) =>
                              handleProductSelection(
                                product?.id,
                                e.target.checked
                              )
                            }
                            style={{
                              width: "18px",
                              height: "18px",
                              cursor: "pointer",
                            }}
                            onClick={(e) => e.stopPropagation()}
                          />

                          <img
                            src={
                              product?.product?.images?.[0]?.url ||
                              "/placeholder.svg"
                            }
                            alt={product?.name}
                            style={{
                              width: "60px",
                              height: "60px",
                              objectFit: "cover",
                              borderRadius: "8px",
                              backgroundColor: "#f3f4f6",
                            }}
                          />

                          <div style={{ flex: 1 }}>
                            <h4
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                marginBottom: "4px",
                                color: "#1f2937",
                              }}
                            >
                              {product?.product?.name}
                            </h4>
                            <p
                              style={{
                                fontSize: "14px",
                                color: "#6b7280",
                                marginBottom: "2px",
                              }}
                            >
                              Quantity: {product?.quantity}
                            </p>
                            <p
                              style={{
                                fontSize: "14px",
                                fontWeight: "600",
                                color: "#059669",
                              }}
                            >
                              ${product?.price?.toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedProducts?.length > 0 && (
                      <div
                        style={{
                          marginTop: "15px",
                          padding: "12px 16px",
                          backgroundColor: "#dbeafe",
                          borderRadius: "8px",
                          color: "#1e40af",
                        }}
                      >
                        {selectedProducts?.length} product
                        {selectedProducts?.length !== 1 ? "s" : ""} selected for
                        shipment
                      </div>
                    )}
                  </div>
                </>
              ) : null}
            </div>
          )}

          {/* Shipping Details - Only show after products are selected */}
          {selectedProducts?.length > 0 && (
            <div
              style={{
                backgroundColor: "#f9fafb",
                padding: "25px",
                borderRadius: "12px",
                marginBottom: "30px",
              }}
            >
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "600",
                  marginBottom: "20px",
                  color: "#1f2937",
                }}
              >
                Shipping Details
              </h3>

              <div
                style={{
                  display: "grid",
                  gap: "20px",
                  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                }}
              >
                <div>
                  <label
                    htmlFor="carrier-select"
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Shipping Carrier *
                  </label>
                  <select
                    id="carrier-select"
                    value={shippingCarrier}
                    onChange={(e) => setShippingCarrier(e.target.value)}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "16px",
                      backgroundColor: "white",
                    }}
                  >
                    <option value="">Select carrier...</option>
                    {shippingCarriers.map((carrier) => (
                      <option key={carrier} value={carrier}>
                        {carrier}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="delivery-date"
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Ship Date *
                  </label>
                  <input
                    id="delivery-date"
                    type="date"
                    value={shippedDate}
                    onChange={(e) => setShippedDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "16px",
                      backgroundColor: "white",
                    }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="delivery-date"
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Expected Delivery Date *
                  </label>
                  <input
                    id="delivery-date"
                    type="date"
                    value={expectedDeliveryDate}
                    onChange={(e) => setExpectedDeliveryDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    required
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "16px",
                      backgroundColor: "white",
                    }}
                  />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label
                    htmlFor="tracking-number"
                    style={{
                      display: "block",
                      marginBottom: "8px",
                      fontWeight: "600",
                      color: "#374151",
                    }}
                  >
                    Tracking Number (Optional)
                  </label>
                  <input
                    id="tracking-number"
                    type="text"
                    value={trackingNumber}
                    onChange={(e) => setTrackingNumber(e.target.value)}
                    placeholder="Enter tracking number if available"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "2px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "16px",
                      backgroundColor: "white",
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Submit Button */}
          {selectedProducts.length > 0 && (
            <div style={{ textAlign: "center" }}>
              <button
                type="submit"
                disabled={!shippingCarrier || !expectedDeliveryDate}
                style={{
                  backgroundColor:
                    shippingCarrier && expectedDeliveryDate
                      ? "#3b82f6"
                      : "#9ca3af",
                  color: "white",
                  padding: "15px 40px",
                  fontSize: "16px",
                  fontWeight: "600",
                  border: "none",
                  borderRadius: "8px",
                  cursor:
                    shippingCarrier && expectedDeliveryDate
                      ? "pointer"
                      : "not-allowed",
                  transition: "background-color 0.2s ease",
                }}
              >
                Create Shipment
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
