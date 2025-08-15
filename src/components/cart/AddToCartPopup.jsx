"use client";

import { FaTimes } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { selectTotalItems, selectSubtotal } from "@/store/slices/cartSlice";

export default function AddToCartPopup({ isOpen, onClose, product }) {
  const getSubtotal = useSelector(selectSubtotal);
  const getTotalItems = useSelector(selectTotalItems);

  const router = useRouter();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl mx-4 relative flex justify-center items-center gap-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 w-10 h-10 bg-[#6d62ff] hover:bg-[#776dff] cursor-pointer text-white rounded-full flex items-center justify-center transition-colors shadow-lg z-10"
        >
          <FaTimes className="w-5 h-5" />
        </button>
        {/* Content */}
        <div className="p-8 h-[100%] mt-[-30px] w-[70%]">
          {/* Success Message */}
          <h2 className="text-green-700 font-semibold text-xl mb-8 text-left">
            Added to cart successfully. What is next?
          </h2>

          {/* Product Info */}
          <div className="flex items-center gap-6 mb-4 pb-6 ">
            <div className="w-[175px] h-full bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center flex-shrink-0">
              <img
                src={product?.images?.[0]?.url || "/placeholder.svg"}
                alt={product?.name}
                className="w-[175px] h-[175px] object-cover"
              />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 text-xl mb-2">
                {product?.name}
              </h3>
              <p className="text-gray-700 text-lg">
                {product?.quantity || 1} x{" "}
                <span className="text-red-600 font-medium text-lg">
                  ${product?.price}
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="p-8 border-l border-gray-300 w-[30%]">
          {/* Checkout Section */}
          <div className="space-y-6">
            {/* Checkout Button */}
            <button className="w-full bg-[#6d62ff] hover:bg-[#8e86ff] text-white font-bold py-4 rounded-lg text-sm transition-colors">
              CHECKOUT
            </button>
          </div>
          {/* Order Summary */}
          <div className="text-center py-4">
            <p className="text-gray-700 font-semibold text-base mb-1">
              Order subtotal
            </p>
            <p className="text-red-500 text-3xl font-bold mb-2">
              ${getSubtotal}
            </p>
            <p className="text-gray-500 text-sm">
              Your cart contains {getTotalItems} items
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={onClose}
              className="w-full border border-[#6d62ff] text-[#6d62ff]  cursor-pointer hover:bg-[#6d62ff] hover:text-white  py-3 rounded-lg text-sm transition-colors"
            >
              CONTINUE SHOPPING
            </button>
            <button
              onClick={() => {
                router.push("/cart");
                onClose();
              }}
              className="w-full border border-[#6d62ff] text-[#6d62ff]  cursor-pointer hover:bg-[#6d62ff] hover:text-white  py-3 rounded-lg text-sm transition-colors"
            >
              VIEW CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
