import { ShoppingCart, Heart, RefreshCw, Search } from "lucide-react";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishList, isWishListed } from "@/store/slices/wishlistSlice";
import { useDispatch } from "react-redux";
import { useAddToCartPopup } from "@/app/hooks/useAddToCartPopup";
import AddToCartPopup from "../cart/AddToCartPopup";
import { useState } from "react";

export default function ProductTable({ products }) {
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
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <tbody>
          {products?.map((product) => (
            <tr key={product.id} className="">
              <td className="py-3 px-4 border border-gray-300">
                <div className="relative w-[130px] overflow-hidden group">
                  {product?.sale && (
                    <span className="absolute top-0 left-0 bg-[#ff3e6c] text-white text-xs font-bold px-1 py-0.5 rounded z-10">
                      SALE
                    </span>
                  )}
                  <img
                    src={product?.images?.[0]?.url || "/placeholder.svg"}
                    alt={product?.name}
                    className="w-full h-full object-contain relative z-0"
                  />
                </div>
              </td>
              <td className="py-3 px-4 border border-gray-300 hover:text-[#6d62ff] cursor-pointer transition-colors font-medium">
                {product.name}
              </td>
              <td className="py-3 px-4 border border-gray-300">
                <div className="flex">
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
              </td>
              <td className="py-3 px-4 border border-gray-300">
                <span className="font-bold text-[#ff3e6c]">
                  ${product?.price}
                </span>
                <span className="ml-2 text-gray-500 line-through text-sm">
                  ${product?.originalPrice}
                </span>
              </td>
              <td className="py-3 px-4 border border-gray-300">
                <div className="flex flex-col items-center gap-3 space-x-2">
                  <div className="w-full">
                    <button className="bg-[#6d62ff] text-center text-white px-3 py-2 w-full rounded-full flex items-center justify-center text-sm cursor-pointer hover:bg-[#5a4eff] transition-colors">
                      <ShoppingCart
                        className="w-4 h-4 mr-1"
                        onClick={() => handleClick(product)}
                      />
                      ADD TO CART
                    </button>
                  </div>
                  <div className="flex gap-3">
                    <button className="p-1.5 rounded-full hover:bg-[#6d62ff] hover:text-white cursor-pointer w-8 h-8 flex justify-center items-center transition-colors">
                      <Heart
                        className="w-4 h-4"
                        onClick={() => handleClick(product)}
                      />
                    </button>
                    <button className="p-1.5 rounded-full hover:bg-[#6d62ff] hover:text-white cursor-pointer w-8 h-8 flex justify-center items-center transition-colors">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                    <button className="p-1.5 rounded-full hover:bg-[#6d62ff] hover:text-white cursor-pointer w-8 h-8 flex justify-center items-center transition-colors">
                      <Search className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </td>
            </tr>
          ))}
          <AddToCartPopup
            isOpen={isOpen}
            onClose={closePopup}
            product={selectedProduct}
          />
        </tbody>
      </table>
    </div>
  );
}
