"use client";

import { useState, useEffect, use } from "react";
import { FaHome, FaChevronRight, FaChevronDown } from "react-icons/fa";
import {
  deliveryAddresses,
  deliveryOptions,
  paymentOptions,
  orderItems,
  orderSummary,
  availableOffers,
} from "../../components/data/CheckOut/CheckOutData.js";
import Navbar from "@/components/layout/navbar.jsx";
import Footer from "@/components/layout/Footer.jsx";
import { useSelector, useDispatch } from "react-redux";
import { selectSubtotal } from "@/store/slices/cartSlice.js";
import { fetchCouponByCode } from "@/store/slices/couponSlice.js";
import {
  createAddress,
  gettingAllAddress,
} from "@/store/slices/addressSlice.js";
import { addOrder } from "@/store/slices/orderSlice.js";
import Spinner from "@/components/Spinner/Spinner.jsx";
import { Plus } from "lucide-react";
import { CircleX } from "lucide-react";
import { toast } from "react-hot-toast";

export default function CheckoutPage() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const addresses = useSelector((state) => state.address.addresses);
  console.log(addresses, "addresses in CheckoutPage");
  console.log(cartItems, "cartItems in CheckoutPage");
  const coupon = useSelector((state) => state.coupon.coupon);
  console.log(coupon, "coupon in CheckoutPage");
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [selectedDelivery, setSelectedDelivery] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState(1);
  const [expandedPayment, setExpandedPayment] = useState(1);
  const [couponCode, setCouponCode] = useState("");
  const subtotal = useSelector(selectSubtotal);
  const [discountedPrice, setDiscountedPrice] = useState(0);
  const [loading, setLoading] = useState(false);
  const [couponLoading, setCouponLoading] = useState(false);
  const [isAddAddressOpen, setAddIsAddressOpen] = useState(false);
  const [addressFormData, setAddressFormData] = useState({
    fullName: "",
    phoneNumber: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });
  const dispatch = useDispatch();

  const handleCouponFetch = async () => {
    await dispatch(
      fetchCouponByCode({ setCouponLoading, couponCode })
    ).unwrap();
  };

  useEffect(() => {
    if (!coupon || !coupon?.discountType) return;

    // Check for min order amount
    if (coupon?.minOrderAmount && subtotal < coupon?.minOrderAmount) {
      toast.error(
        `Minimum order of $${coupon?.minOrderAmount} required for this coupon.`
      );
      return;
    }

    let discount = 0;

    if (coupon?.discountType === "PERCENTAGE") {
      discount = (subtotal * coupon?.discountValue) / 100;
    } else if (coupon?.discountType === "FIXED") {
      discount = coupon?.discountValue;
    }

    const total = Math.max(0, subtotal - discount);
    setDiscountedPrice(total);
    console.log("Discounted Price:", total);
  }, [coupon, subtotal]);

  const handleAddressAddToggle = () => {
    setAddIsAddressOpen(!isAddAddressOpen);
    setAddressFormData({
      fullName: "",
      phoneNumber: "",
      street: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    });
  };

  useEffect(() => {
    dispatch(gettingAllAddress({ setLoading })).unwrap();
  }, []);

  const handleAddCouponAddressSubmit = async () => {
    console.log("Submitting Address:", addressFormData);
    await dispatch(
      createAddress({ formData: addressFormData, setLoading })
    ).unwrap();
    handleAddressAddToggle();
    dispatch(gettingAllAddress({ setLoading })).unwrap();
  };

  const handlePlaceOrder = async () => {
    if (
      !selectedAddress ||
      !selectedPayment ||
      !cartItems ||
      !cartItems.length
    ) {
      toast.error("Please place an order with items and select an address.");
      return;
    }
    const formData = {
      addressId: selectedAddress,
      orderItems: cartItems,
      deliveryMethod: selectedPayment,
      couponId: coupon?.id || null,
      totalAmount: discountedPrice > 0 ? discountedPrice : subtotal,
      status: "PENDING",
    };
    console.log(formData, "Order Data");
    await dispatch(addOrder({ setLoading, formData })).unwrap();
  };

  return (
    <div className="min-h-screen bg-white relative">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      {isAddAddressOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={handleAddressAddToggle}
              />
            </div>
            <h2 className="text-lg font-bold">Add Address</h2>
            <div className="mt-7 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Full Name</p>
                <input
                  type="text"
                  value={addressFormData.fullName}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      fullName: e.target.value,
                    }))
                  }
                  placeholder="Full Name"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">Phone Number</p>
                <input
                  type="text"
                  value={addressFormData.phoneNumber}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      phoneNumber: e.target.value,
                    }))
                  }
                  placeholder="Phone Number"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Street</p>
                <input
                  type="text"
                  value={addressFormData.street}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      street: e.target.value,
                    }))
                  }
                  placeholder="Street"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">City</p>
                <input
                  type="text"
                  value={addressFormData.city}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      city: e.target.value,
                    }))
                  }
                  placeholder="City"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">State</p>
                <input
                  type="text"
                  value={addressFormData.state}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      state: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                  placeholder="State"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">Postal Code</p>
                <input
                  type="text"
                  value={addressFormData.postalCode}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      postalCode: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                  placeholder="Postal Code"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Country</p>
                <input
                  type="text"
                  value={addressFormData.country}
                  onChange={(e) =>
                    setAddressFormData((prev) => ({
                      ...prev,
                      country: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                  placeholder="Country"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-end w-full gap-3">
              <button
                onClick={handleAddressAddToggle}
                className="px-4 py-2 rounded-md bg-bg-color text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCouponAddressSubmit}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            {/* Delivery Address */}
            <div className="bg-[#F8F8F8] rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3">
                  1
                </div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Delivery Address
                </h2>
              </div>

              <div className="space-y-4">
                {addresses?.map((address) => (
                  <div
                    key={address?.id}
                    className="bg-white shadow-[0px_8px_24px_rgba(149,157,165,0.2)] rounded-lg p-4"
                  >
                    <div className="flex items-start">
                      <input
                        type="radio"
                        name="address"
                        checked={selectedAddress === address?.id}
                        onChange={() => setSelectedAddress(address?.id)}
                        className="mt-1 mr-4"
                      />
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-medium text-gray-900">
                            {address?.fullName}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-medium">Address :</span>{" "}
                          {`${address?.street}, ${address?.city}, ${address?.state}, ${address?.country}`}
                        </p>
                        <p className="text-sm text-gray-600 mb-1">
                          <span className="font-medium">Pin Code :</span>{" "}
                          {address?.postalCode}
                        </p>
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Phone :</span>{" "}
                          {address?.phoneNumber}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  className="inline-flex items-center gap-2 cursor-pointer"
                  onClick={handleAddressAddToggle}
                >
                  <Plus className="text-blue-500" strokeWidth={3} />
                  <p className="text-blue-500">Add New Address</p>
                </div>
              </div>
            </div>

            {/* Payment Option */}
            <div className="bg-gray-50 rounded-lg p-6 shadow-sm">
              <div className="flex items-center mb-6">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm font-medium mr-3">
                  3
                </div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Payment Option
                </h2>
              </div>

              <div className="space-y-4">
                {paymentOptions.map((option) => (
                  <div
                    key={option.id}
                    className=" bg-white shadow-[0px_8px_24px_rgba(149,157,165,0.2)] p-4 font-medium rounded-lg"
                  >
                    <div
                      className="flex transition-all duration-300 items-center justify-between cursor-pointer"
                      onClick={() => {
                        setSelectedPayment(option.id);
                        setExpandedPayment(
                          expandedPayment === option.id ? null : option.id
                        );
                      }}
                    >
                      <div className="flex items-center flex-1">
                        <input
                          type="radio"
                          name="payment"
                          checked={selectedPayment === option.id}
                          className="mr-4"
                          readOnly
                        />
                        <span className="text-gray-900">{option.name}</span>
                      </div>
                      {option.hasDropdown && (
                        <FaChevronDown
                          className={`w-4 h-4 text-gray-400 transition-transform ${
                            expandedPayment === option.id ? "rotate-180" : ""
                          }`}
                        />
                      )}
                    </div>
                    {option.description && expandedPayment === option.id && (
                      <div className="mt-3 ml-8">
                        <p className="text-sm text-gray-600">
                          {option.description.split("Know more.")[0]}
                          <span className="text-teal-600 cursor-pointer">
                            Know more.
                          </span>
                        </p>
                      </div>
                    )}
                    {!option.description && expandedPayment === option.id && (
                      <div className="mt-3 ml-8">
                        <p className="text-sm text-gray-600">
                          {option.name} payment options will be displayed here.
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 shadow-sm sticky top-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-6">
                Order Summary
              </h2>
              <div className="border-b border-gray-300 my-2 mb-4"></div>
              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {cartItems?.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center">
                      <img
                        src={item?.images?.[0]?.url || "/placeholder.svg"}
                        alt={item?.name}
                        className="w-12 h-12 rounded-lg object-cover mr-3"
                      />
                      <span className="text-sm text-gray-700">
                        {item?.name} X {item?.quantity}
                      </span>
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      ${item?.price?.toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 pt-4 space-y-3 mb-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="text-gray-900">${subtotal.toFixed(2)}</span>
                </div>
                {/* <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Shipping</span>
                  <span className="text-gray-900">
                    ${orderSummary.shipping.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">
                    ${orderSummary.tax.toFixed(3)}
                  </span>
                </div> */}
                <div className="my-2 flex items-center gap-3">
                  <input
                    type="text"
                    className="py-2 px-3 border border-gray-500 focus:outline-none rounded-md"
                    placeholder="Enter Coupon"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button
                    className="py-2 px-4 bg-bg-color rounded-md cursor-pointer text-white"
                    onClick={handleCouponFetch}
                  >
                    {couponLoading ? <Spinner center={true} /> : "Apply"}
                  </button>
                </div>
                {discountedPrice > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-teal-600">Coupon/Code</span>
                    <span className="text-teal-600">
                      -$
                      {coupon?.discountType === "PERCENTAGE"
                        ? `${coupon?.discountValue}%`
                        : `${coupon?.discountValue}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-3">
                  <span className="text-gray-900">Total (USD)</span>
                  <span className="text-gray-900">
                    $
                    {discountedPrice > 0
                      ? discountedPrice.toFixed(2)
                      : subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Available Offers */}
              {/* <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex items-center mb-3">
                  <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center mr-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">
                    Available Offers
                  </span>
                </div>
                <ul className="space-y-2">
                  {availableOffers.map((offer, index) => (
                    <li key={index} className="text-xs text-gray-600 pl-7">
                      • {offer}
                    </li>
                  ))}
                </ul>
              </div> */}

              {/* Place Order Button */}
              <button
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors cursor-pointer"
                onClick={handlePlaceOrder}
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
