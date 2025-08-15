import { ShoppingCart, Heart, RefreshCw, Search } from "lucide-react";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishList, isWishListed } from "@/store/slices/wishlistSlice";
import { useDispatch } from "react-redux";
import { useAddToCartPopup } from "@/app/hooks/useAddToCartPopup";
import AddToCartPopup from "../cart/AddToCartPopup";
import { useState } from "react";

export default function ProductGrid4({ products }) {
  const { isOpen, openPopup, closePopup } = useAddToCartPopup();
  const dispatch = useDispatch();
  const [selectedProduct, setSelectedProduct] = useState(null);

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
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
      {products?.map((product) => (
        <div
          key={product?.id}
          className="rounded-lg overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
        >
          <div className="p-3">
            <div className="relative overflow-hidden rounded-md h-[200px] group">
              {product?.sale && (
                <span className="absolute group-hover:hidden top-2 left-2 bg-[#ff3e6c] text-white text-xs font-bold px-2 py-1 rounded z-10">
                  SALE
                </span>
              )}
              <img
                src={product?.images?.[0]?.url || "/placeholder.svg"}
                alt={product?.name}
                className="w-full h-full object-cover relative z-0"
              />
              <div className="absolute inset-0 opacity-50 bg-[#c2c2c2] rounded-md bg-opacity-20 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 "></div>

              <div className="absolute right-1 top-1 flex flex-col gap-1 transform translate-x-[100px] group-hover:translate-x-[-5px] transition-transform duration-300 z-10 space-y-1">
                <button className="p-1.5 w-[35px] h-[35px] flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer bg-white rounded-full shadow-md over:bg-gray-100 transition-colors mt-2">
                  <ShoppingCart
                    className="w-[18px]"
                    onClick={() => handleClick(product)}
                  />
                </button>
                <button className="p-1.5  w-[35px] h-[35px] bg-white flex justify-center items-center hover:bg-[#6D62FF] hover:text-white cursor-pointer rounded-full shadow-md hover:bg-ray-100 transition-colors">
                  <Heart
                    className="w-[18px]"
                    onClick={() => handleWishlist(product)}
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
            <div className="mt-3 text-center">
              <h2 className="text-lg font-semibold">{product?.name}</h2>
              <div className="flex justify-center mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-gray-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <div className="mt-1">
                <span className="text-xl font-semibold text-[#ff3e6c]">
                  ${product?.price}
                </span>
                <span className="ml-1 text-base text-gray-500 line-through">
                  ${product?.originalPrice}
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
      <AddToCartPopup
        isOpen={isOpen}
        onClose={closePopup}
        product={selectedProduct}
      />
    </div>
  );
}
