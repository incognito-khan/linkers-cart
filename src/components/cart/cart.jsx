"use client";

import { useState } from "react";
import { FaPlus, FaMinus, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  updateQuantity,
  removeFromCart,
  selectTotalWeight,
  selectSubtotal,
  fetchCartItems,
} from "@/store/slices/cartSlice";
import Spinner from "../Spinner/Spinner";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const [loading, setLoading] = useState(false);
  const getSubtotal = useSelector(selectSubtotal);

  const [expandedSections, setExpandedSections] = useState({
    shipping: false,
    coupon: false,
  });
  const [shippingData, setShippingData] = useState({
    country: "United Kingdom",
    region: "",
    postCode: "",
  });
  const [couponCode, setCouponCode] = useState("");
  const router = useRouter();

  const toggleSection = (section) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleQuantityChange = async (id, action) => {
    const item = cartItems?.find((item) => item.id === id);
    // dispatch(updateQuantity(id, item.quantity + change));
    if (item) {
      await dispatch(
        updateQuantity({ productId: id, action })
      ).unwrap();
      await dispatch(fetchCartItems({ setLoading }));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 relative">
      {loading && (
        <div className="fixed left-0 top-0 w-screen h-screen z-50 bg-black/50 flex justify-center items-center">
          <Spinner size={"lg"} />
        </div>
      )}
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          Shopping Cart{" "}
        </h1>

        {/* Cart Table */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 p-4 bg-gray-100 border-b font-semibold text-gray-700 text-sm">
            <div className="col-span-1">IMAGE</div>
            <div className="col-span-4">PRODUCT</div>
            <div className="col-span-3">QUANTITY</div>
            <div className="col-span-2">UNIT PRICE</div>
            <div className="col-span-2">TOTAL</div>
          </div>
          {/* Cart Items */}
          {cartItems?.length === 0 ? (
            <div className="p-8 text-center text-gray-500">
              Your cart is empty
            </div>
          ) : (
            cartItems?.map((item) => (
              <div
                key={item?.id}
                className="grid grid-cols-12 gap-4 p-4 border-b items-center"
              >
                {/* Image */}
                <div className="col-span-1">
                  <img
                    src={
                      item?.images?.[0]?.url ||
                      "/placeholder.svg?height=60&width=60"
                    }
                    alt={item?.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                </div>

                {/* Product Info */}
                <div className="col-span-4">
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {item?.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    - Model: {item?.model || "id1-21"}
                  </p>
                </div>

                {/* Quantity Controls */}
                <div className="col-span-3">
                  <div className="flex items-center">
                    <input
                      type="number"
                      value={item?.quantity}
                      onChange={(e) =>
                        updateQuantity(
                          item?.id,
                          Number.parseInt(e.target.value) || 1
                        )
                      }
                      className="w-16 text-center border border-gray-300 rounded-l-lg py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                    />
                    <div className="flex flex-col">
                      <button
                        onClick={() =>
                          handleQuantityChange(item?.id, "increment")
                        }
                        className="bg-gray-800 hover:bg-gray-900 text-white px-3 py-1 text-xs transition-colors cursor-pointer"
                      >
                        <FaPlus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() =>
                          handleQuantityChange(item?.id, "decrement")
                        }
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-xs transition-colors cursor-pointer"
                      >
                        <FaMinus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Unit Price */}
                <div className="col-span-2">
                  <span className="font-semibold text-gray-900">
                    ${item?.price}
                  </span>
                </div>

                {/* Total */}
                <div className="col-span-2">
                  <span className="font-semibold text-gray-900">
                    ${item?.price * item?.quantity}
                  </span>
                </div>
              </div>
            ))
          )}

          {/* Totals */}
          {cartItems?.length > 0 && (
            <div className="p-4 bg-gray-50">
              <div className="flex justify-end space-y-2">
                <div className="text-right">
                  <div className="flex justify-between items-center mb-2 min-w-48">
                    <span className="font-semibold text-gray-700">
                      Sub-total
                    </span>
                    <span className="font-bold text-gray-900">
                      ${getSubtotal}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-700">Total</span>
                    <span className="font-bold text-gray-900">
                      ${getSubtotal}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* What would you like to do next? */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What would you like to do next?
          </h2>
          <p className="text-gray-600 mb-6">
            Choose if you have a discount code or reward points you want to use
            or would like to estimate your delivery cost.
          </p>

          {/* Estimate Shipping & Taxes */}
          <div className="border border-gray-200 rounded-lg mb-4">
            <button
              onClick={() => toggleSection("shipping")}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-900">
                Estimate Shipping & Taxes
              </span>
              {expandedSections.shipping ? (
                <FaChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <FaChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {expandedSections.shipping && (
              <div className="p-4 border-t border-gray-200">
                <p className="text-gray-600 mb-4">
                  Enter your destination to get a shipping estimate.
                </p>
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <select
                      value={shippingData.country}
                      onChange={(e) =>
                        setShippingData({
                          ...shippingData,
                          country: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="United Kingdom">United Kingdom</option>
                      <option value="United States">United States</option>
                      <option value="Canada">Canada</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Region / State
                    </label>
                    <select
                      value={shippingData.region}
                      onChange={(e) =>
                        setShippingData({
                          ...shippingData,
                          region: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">--- Please Select ---</option>
                      <option value="London">London</option>
                      <option value="Manchester">Manchester</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Post Code
                    </label>
                    <input
                      type="text"
                      placeholder="Post Code"
                      value={shippingData.postCode}
                      onChange={(e) =>
                        setShippingData({
                          ...shippingData,
                          postCode: e.target.value,
                        })
                      }
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <button className="bg-black hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                    GET QUOTES
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Use Coupon Code */}
          <div className="border border-gray-200 rounded-lg">
            <button
              onClick={() => toggleSection("coupon")}
              className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <span className="font-medium text-gray-900">Use Coupon Code</span>
              {expandedSections.coupon ? (
                <FaChevronUp className="w-4 h-4 text-gray-500" />
              ) : (
                <FaChevronDown className="w-4 h-4 text-gray-500" />
              )}
            </button>

            {expandedSections.coupon && (
              <div className="p-4 border-t border-gray-200">
                <p className="text-gray-600 mb-4">Enter your coupon here</p>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter your coupon here"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="bg-black text-sm hover:bg-gray-800 text-white font-semibold py-2 px-6 rounded-lg transition-colors">
                    APPLY COUPON
                  </button>
                  <button className="bg-red-500 hover:bg-red-600 text-sm text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    REMOVE
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex justify-between items-center">
          <button className="text-gray-600 hover:text-gray-800 font-medium transition-colors">
            Continue Shopping
          </button>
          <button
            onClick={() => router.push("/CheckOut")}
            className="bg-black hover:bg-gray-800 text-white font-bold py-3 px-8 rounded-lg transition-colors"
          >
            CHECKOUT
          </button>
        </div>
      </div>
    </div>
  );
}
