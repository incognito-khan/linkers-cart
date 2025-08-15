import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect } from "react";
import { FiShoppingCart, FiHeart, FiRepeat, FiSearch } from "react-icons/fi";
// import { products } from '@/components/data/Home/productData'
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishList } from "@/store/slices/wishlistSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Product({ title, products, categories }) {
  // console.log(categories, "categories from ProductCarousel");
  // console.log(products, "products from ProductCarousel");
  const [offset, setOffset] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const total = products?.length;
  const [view, setView] = useState(title);
  const dispatch = useDispatch();
  const router = useRouter();

  // responsive visibleCount
  useEffect(() => {
    const updateVisible = () => {
      const w = window.innerWidth;
      if (w < 640) setVisibleCount(1);
      else if (w < 768) setVisibleCount(2);
      else if (w < 1024) setVisibleCount(3);
      else if (w < 1280) setVisibleCount(4);
      else setVisibleCount(5);
      setOffset((off) => Math.min(off, total - visibleCount));
    };
    updateVisible();
    window.addEventListener("resize", updateVisible);
    return () => window.removeEventListener("resize", updateVisible);
  }, [total, visibleCount]);

  // autoplay
  useEffect(() => {
    if (view === "Timer") {
      const id = setInterval(() => {
        setOffset((o) => {
          const next = o + 1;
          // if at end, loop back to 0
          return next > total - visibleCount ? 0 : next;
        });
      }, 2000); // change interval (in ms) as needed
      return () => clearInterval(id);
    }
  }, [total, visibleCount, view]);

  const prev = () => setOffset((off) => Math.max(off - 1, 0));
  const next = () =>
    setOffset((off) => Math.min(off + 1, total - visibleCount));

  const handleClick = (product) => {
    console.log(product.id, "clicked");
    dispatch(addToCart({ productId: product.id }));
  };

  const handleWishList = (product) => {
    console.log(product.id, "productId");
    dispatch(toggleWishList({ productId: product.id }));
  };

  return (
    <>
      <div className="flex w-full gap-4 sm:flex-row flex-col justify-between max-w-[1300px] mx-auto mt-10">
        <h1 className="text-4xl font-semibold">{title}</h1>
        <div className="flex sm:gap-5 gap-2 sm:flex-nowrap flex-wrap">
          {categories?.slice(0, 5)?.map((cat, index) => (
            <Link key={index} href={`/Shop?cat=${cat?.name}`}>
              <p className="text-black hover:text-[#6D62FF] capitalize text-lg cursor-pointer font-semibold">
                {cat?.name}{" "}
              </p>
            </Link>
          ))}
        </div>
      </div>

      <div className="relative w-full overflow-hidden max-w-[1300px] mx-auto">
        <button
          onClick={prev}
          disabled={offset === 0}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white flex justify-center items-center flex-shrink-0 h-[40px] w-[40px] hover:bg-[#6D62FF] hover:text-white text-black rounded-full shadow-md disabled:opacity-50 z-10"
        >
          <ChevronLeft className="cursor-pointer" />
        </button>
        <button
          onClick={next}
          disabled={offset >= total - visibleCount}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white flex justify-center items-center flex-shrink-0 h-[40px] w-[40px] hover:bg-[#6D62FF] hover:text-white text-black  rounded-full shadow-md disabled:opacity-50 z-10"
        >
          <ChevronRight className="cursor-pointer" />
        </button>

        <div
          className="flex transition-transform duration-300"
          style={{
            transform: `translateX(-${(100 / visibleCount) * offset}%)`,
          }}
        >
          {products?.map((p) => {
            console.log(p, "product from ProductCarousel");
            return (
              <div
                key={p.id}
                className="group relative flex-shrink-0 p-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5"
              >
                <div className="bg-white rounded-xl hover:shadow-[0px_5px_15px_rgba(0,0,0,0.35)] overflow-hidden">
                  {/* Image Container */}
                  <div
                    className="relative overflow-hidden m-2 cursor-pointer"
                    onClick={() => router.push(`/Shop/${p.id}`)}
                  >
                    <div className="h-[190px] overflow-hidden rounded-md">
                      <img
                        src={p?.images?.[0]?.url}
                        alt={p?.name}
                        className="block mx-auto w-full h-full object-cover z-50 relative"
                      />
                    </div>

                    {/* Overlay slides in from LEFT */}
                    <div className="absolute inset-0 bg-gray-300 bg-opacity-80 mix-blend-multiply z-50 rounded-xl transform translate-x-full transition-transform duration-300 group-hover:translate-x-0"></div>

                    {/* Icons aligned right */}
                    <div className="absolute inset-y-0 right-3 top-[-20px] flex flex-col z-50 items-center justify-center space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        className={`p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer`}
                        onClick={(e) => {
                          handleClick(p);
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                      >
                        <FiShoppingCart size={16} />
                      </button>
                      <button
                        className="p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer"
                        onClick={(e) => {
                          handleWishList(p);
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                      >
                        <FiHeart size={16} />
                      </button>
                      <button className="p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer">
                        <FiRepeat size={16} />
                      </button>
                      <button className="p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer">
                        <FiSearch size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="p-4 transition-transform duration-300">
                    <h3 className="text-center text-base font-medium">
                      {p?.name}
                    </h3>
                    <div className="mt-2 flex justify-center items-center space-x-1">
                      {Array(5)
                        .fill(0)
                        .map((_, i) => (
                          <svg
                            key={i}
                            className={`h-4 w-4 ${
                              i < p.rating ? "text-yellow-400" : "text-gray-300"
                            }`}
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.96a1 1 0 00.95.690h4.162c.969 0 1.371 1.24.588 1.810l-3.370 2.455a1 1 0 00-.364 1.118l1.286 3.960c.300.921-.755 1.688-1.540 1.118l-3.370-2.455a1 1 0 00-1.176 0L5.080 16.960c-.784.570-1.838-.197-1.539-1.118l1.285-3.960a1 1 0 00-.364-1.118L1.092 8.387c-.783-.570-.380-1.810.588-1.810h4.162a1 1 0 00.951-.690l1.286-3.960z" />
                          </svg>
                        ))}
                    </div>
                    <p className="mt-2 text-center font-semibold text-pink-500">
                      ${p?.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
