import { useAddToCartPopup } from "@/app/hooks/useAddToCartPopup";
import { ShoppingCart, Heart, RefreshCw, Search } from "lucide-react";
import AddToCartPopup from "../cart/AddToCartPopup";
import { useState } from "react";
import { addToCart, isItemAddedInCart } from "@/store/slices/cartSlice";
import { toggleWishList, isWishListed } from "@/store/slices/wishlistSlice";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";

export default function ProductList({ products }) {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { isOpen, openPopup, closePopup } = useAddToCartPopup();
  const dispatch = useDispatch();

  const wishlist = useSelector((state) => state.wish.wishItems);
  const cart = useSelector((state) => state.cart.cartItems);

  const handleClick = (product) => {
    console.log(product.id, "clicked");
    dispatch(addToCart({ productId: product.id }));
    openPopup();
    setSelectedProduct(product);
  };

  const handleWishlist = (product) => {
    dispatch(toggleWishList({ productId: product.id }));
  };

  return (
    <div className="space-y-4">
      {products?.map((product) => {
        const wishListed = wishlist.some((item) => item.id === product.productId);
        const cartAdded = cart.some((item) => item.id === product.productId);

        console.log(cartAdded, "cartAdded from productlist");
        return (
          <div
            key={product?.id}
            className="rounded-lg overflow-hidden transition-shadow cursor-pointer hover:shadow-[0_5px_15px_rgba(0,0,0,0.35)] h-[250px]"
          >
            <div className="flex h-full">
              <div className="w-1/3 p-4 h-full">
                <Link href={`/Shop/${product?.id}`} className="h-full">
                  <div className="relative overflow-hidden group h-full rounded-md">
                    {product?.sale && (
                      <span className="absolute top-2 left-2 bg-[#ff3e6c] text-white text-xs font-bold px-2 py-1 rounded z-10">
                        SALE
                      </span>
                    )}
                    <img
                      src={product?.images?.[0]?.url || "/placeholder.svg"}
                      alt={product?.name}
                      className="w-full h-full object-contain relative z-0"
                    />
                    <div className="absolute inset-0 rounded-md opacity-50 bg-[#f0f0f0] bg-opacity-20 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 z-0"></div>

                    <div className="absolute inset-0 opacity-50 bg-[#c2c2c2] rounded-md bg-opacity-20 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 "></div>

                    <div className="absolute right-1 top-1 flex flex-col gap-1 transform translate-x-[100px] group-hover:translate-x-[-10px] transition-transform duration-300 z-10 space-y-1">
                      <button
                        className={`p-1.5 w-[35px] h-[35px] flex justify-center items-center ${
                          cartAdded
                            ? "text-[#6D62FF]"
                            : "hover:bg-[#6D62FF] hover:text-white text-black"
                        } cursor-pointer bg-white rounded-full shadow-md over:bg-gray-100 transition-colors mt-2`}
                      >
                        <ShoppingCart
                          className="w-[18px]"
                          onClick={(e) => {
                            handleClick(product);
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          fill={cartAdded ? "#6D62FF" : "none"}
                          strokeWidth={cartAdded ? 0 : 2}
                        />
                      </button>
                      <button
                        className={`p-1.5  w-[35px] h-[35px] bg-white flex justify-center items-center ${
                          wishListed
                            ? "text-[#6D62FF]"
                            : "hover:bg-[#6D62FF] hover:text-white text-black"
                        } cursor-pointer rounded-full shadow-md hover:bg-ray-100 transition-colors`}
                      >
                        <Heart
                          className="w-[18px]"
                          onClick={(e) => {
                            handleWishlist(product);
                            e.preventDefault();
                            e.stopPropagation();
                          }}
                          fill={wishListed ? "#6D62FF" : "none"}
                          strokeWidth={wishListed ? 0 : 2}
                        />
                      </button>
                      <button className="p-1.5  w-[35px] h-[35px] bg-white flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer rounded-full shadow-md hover:bg-ray-100 transition-colors">
                        <RefreshCw className="w-[18px]" />
                      </button>
                      <button className="p-1.5  w-[35px] h-[35px] bg-white flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer rounded-full shadow-md hover:bg-ray-100 transition-colors">
                        <Search className="w-[18px]" />
                      </button>
                    </div>
                  </div>
                </Link>
              </div>
              <div className="w-2/3 p-6 flex flex-col gap-10">
                <div>
                  <h2 className="text-xl font-semibold">{product?.name}</h2>
                  <div className="flex mt-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-4 h-4 text-gray-300"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mt-3 mb-[-16px]">
                    {product?.description}
                  </p>
                </div>
                <div className="">
                  <div className="mb-5">
                    <span className="font-semibold text-[#ff3e6c] text-2xl">
                      ${product?.price}
                    </span>
                    <span className="ml-2 text-gray-500 line-through">
                      ${product?.originalPrice}
                    </span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => {
                        // setSelectedProduct(product)
                        // openPopup()
                        // addToCart(product)
                        handleClick(product);
                      }}
                      className="bg-[#6d62ff] cursor-pointer text-white px-4 py-3 text-sm rounded-full flex items-center hover:bg-[#5a4eff] transition-colors"
                    >
                      <ShoppingCart className="w-5 h-5 mr-2" />
                      ADD TO CART
                    </button>
                    <button
                      className="p-2 hover:bg-[#6D62FF] hover:text-white rounded-full cursor-pointer w-10 text-sm h-10 flex justify-center items-center transition-colors"
                      onClick={() => handleWishlist(product)}
                    >
                      <Heart className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-[#6D62FF] hover:text-white rounded-full cursor-pointer w-10 text-sm h-10 flex justify-center items-center transition-colors">
                      <RefreshCw className="w-5 h-5" />
                    </button>
                    <button className="p-2 hover:bg-[#6D62FF] hover:text-white rounded-full cursor-pointer w-10 text-sm h-10 flex justify-center items-center transition-colors">
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <AddToCartPopup
        isOpen={isOpen}
        onClose={closePopup}
        product={selectedProduct}
      />
    </div>
  );
}
