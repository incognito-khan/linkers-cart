"use client";
export const dynamic = "force-dynamic";

import { ShoppingCart, Heart, RefreshCw, Search, Star } from "lucide-react";
import { useAddToCartPopup } from "@/app/hooks/useAddToCartPopup";
import AddToCartPopup from "@/components/cart/AddToCartPopup";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleWishList,
  isWishListed,
  fetchWishlistItems,
} from "@/store/slices/wishlistSlice";
import { addToCart } from "@/store/slices/cartSlice";
import Link from "next/link";

export default function WishlistPage() {
  const wishlistItems = useSelector((state) => state.wish.wishItems);
  const { isOpen, openPopup, closePopup } = useAddToCartPopup();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    addToCart({ productId: product.id });
    setSelectedProduct(product);
    openPopup();
  };

  const handleRemoveFromWishlist = async (product) => {
    await dispatch(toggleWishList({ productId: product.id })).unwrap();
    await dispatch(fetchWishlistItems({ setLoading })).unwrap();
  };

  if (wishlistItems?.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="mb-4">
          <Heart className="w-24 h-24 text-gray-300 mx-auto" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          Your wishlist is empty
        </h3>
        <p className="text-gray-600 mb-6">
          Start adding products you love to your wishlist
        </p>
        <a href="/Shop">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer">
            Continue Shopping
          </button>
        </a>
      </div>
    );
  }

  return (
    <div className="p-10">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <h1 className="text-4xl mb-5">Wishlist Products</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {wishlistItems?.map((product) => {
          const avgRating =
            product?.reviews?.length > 0
              ? product.reviews.reduce((sum, r) => sum + r.rating, 0) /
                product.reviews.length
              : 0;
          return (
            <Link href={`/Shop/${product?.id}`}>
              <div
                key={product?.id}
                className="rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="p-3">
                  <div className="relative overflow-hidden group">
                    {/* {product.onSale && (
                  <span className="absolute group-hover:hidden top-2 left-2 bg-[#ff3e6c] text-white text-xs font-bold px-2 py-1 rounded z-10">
                    SALE
                  </span>
                )} */}

                    <img
                      src={product?.images?.[0]?.url || "/placeholder.svg"}
                      alt={product?.name}
                      className="w-full h-auto object-contain relative z-0"
                    />

                    <div className="absolute inset-0 opacity-50 bg-[#c2c2c2] rounded-xl bg-opacity-20 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>

                    <div className="absolute right-1 top-1 flex flex-col gap-1 transform translate-x-[100px] group-hover:translate-x-[-5px] transition-transform duration-300 z-10 space-y-1">
                      <button
                        onClick={(e) => {
                          handleAddToCart(product);
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className="p-1.5 w-[35px] h-[35px] flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors mt-2"
                      >
                        <ShoppingCart className="w-[18px]" />
                      </button>

                      <button
                        onClick={(e) => {
                          handleRemoveFromWishlist(product);
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className={`p-1.5 w-[35px] h-[35px] flex justify-center items-center cursor-pointer rounded-full shadow-md transition-colors ${
                          isWishListed(product?.id)
                            ? "bg-[#ff3e6c] text-white hover:bg-[#e6356b]"
                            : "bg-white hover:bg-[#6D62FF] hover:text-white"
                        }`}
                      >
                        <Heart
                          className="w-[18px]"
                          fill={
                            isWishListed(product?.id) ? "currentColor" : "none"
                          }
                        />
                      </button>

                      <button className="p-1.5 w-[35px] h-[35px] bg-white flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer rounded-full shadow-md transition-colors">
                        <RefreshCw className="w-[18px]" />
                      </button>

                      <button className="p-1.5 w-[35px] h-[35px] bg-white flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer rounded-full shadow-md transition-colors">
                        <Search className="w-[18px]" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 text-center">
                    <h2 className="text-lg font-semibold">{product?.name}</h2>
                    <div className="flex justify-center mt-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= avgRating
                              ? "fill-orange-300 text-orange-300"
                              : "fill-gray-300 text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <div className="mt-1">
                      <span className="text-xl font-semibold text-[#ff3e6c]">
                        ${product?.price?.toFixed(2)}
                      </span>
                      {/* {product.originalPrice && (
                    <span className="ml-1 text-base text-gray-500 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )} */}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Add to Cart Popup */}
      <AddToCartPopup
        isOpen={isOpen}
        onClose={closePopup}
        product={selectedProduct}
      />
    </div>
  );
}
