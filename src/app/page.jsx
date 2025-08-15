"use client";
import Navbar from "@/components/layout/navbar";
import { useRef, useState, useEffect } from "react";
import { useSwipeable } from "react-swipeable";
import clsx from "clsx";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CategorysSlider from "@/components/Home/Category";
import Product from "@/components/Home/products";
import Deals from "@/components/Home/Deals";
import CategoryGrid from "@/components/Home/BrandsCategory";
import { FaShippingFast } from "react-icons/fa";
import { BiMoneyWithdraw } from "react-icons/bi";
import { FiHeadphones } from "react-icons/fi";
import { MdCardGiftcard } from "react-icons/md";
import NewsTestimonial from "@/components/Home/NewsTestimonial";
import Footer from "@/components/layout/Footer";
import ProductCarousel from "@/components/Home/TimerProducts";
import { useDispatch, useSelector } from "react-redux";
import { fetchHomeData } from "@/store/slices/homeSlice";
import Spinner from "@/components/Spinner/Spinner";
import { createNewsletter } from "@/store/slices/newsletterSlice";
import { toast } from "react-hot-toast";

export default function Home() {
  const dispatch = useDispatch();
  const [current, setCurrent] = useState(0);
  const homeData = useSelector((state) => state.home.homeData);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    dispatch(fetchHomeData({ setLoading }));
  }, []);

  const banners = [
    {
      id: 2,
      image:
        "https://img.freepik.com/free-vector/abstract-yellow-geometric-gradient-pattern-background_1409-1846.jpg",
    },
    {
      id: 3,
      image:
        "https://img.freepik.com/premium-vector/blue-background-with-word-mac-it_707237-201.jpg",
    },
    {
      id: 1,
      image:
        "https://opencart4.magentech.com/themes/so_xtore/image/cache/catalog/slideshow/home1/slider2-960x480.jpg",
    },
  ];

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const handlers = useSwipeable({
    onSwipedLeft: nextSlide,
    onSwipedRight: prevSlide,
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  const features = [
    {
      icon: <FaShippingFast className="text-pink-500 text-3xl" />,
      title: "Free Shipping",
      desc: "on orders over $49.00",
    },
    {
      icon: <BiMoneyWithdraw className="text-pink-500 text-3xl" />,
      title: "7 Days Money Back",
      desc: "30 days money back",
    },
    {
      icon: <FiHeadphones className="text-pink-500 text-3xl" />,
      title: "Online Support",
      desc: "support online 24h on day",
    },
    {
      icon: <MdCardGiftcard className="text-pink-500 text-3xl" />,
      title: "Gift Promotion",
      desc: "on orders over $99.00",
    },
  ];

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (email === "") {
      return toast.error("Enter Valid Email.");
    }
    dispatch(createNewsletter({ email, setLoading }));
  };

  return (
    <div className="relative overflow-hidden">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen flex justify-center items-center z-50 bg-black/50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar />
      <div
        className="relative w-full max-w-[1300px] h-[400px] mx-auto overflow-hidden rounded-2xl group"
        {...handlers}
      >
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {banners.map((banner) => (
            <div key={banner.id} className="min-w-full">
              <img
                src={banner.image}
                alt="Banner"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute cursor-pointer left-4 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute cursor-pointer right-4 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
          {banners.map((_, index) => (
            <div
              key={index}
              className={clsx(
                "w-3 h-3 rounded-full",
                index === current ? "bg-white" : "bg-gray-400"
              )}
            />
          ))}
        </div>
      </div>
      <CategorysSlider categories={homeData?.categories} />
      <div className="w-full border-b max-w-[1300px] mx-auto border-gray-200 my-10"></div>
      <Product
        title={"New Arrival"}
        products={homeData?.newArrivals}
        categories={homeData?.categories}
      />
      {/* <Deals />
      <ProductCarousel /> */}
      {/* Featured product */}
      <Product
        title={"Trending Products"}
        products={homeData?.trendingProducts}
      />
      <Product
        title={"Best Sellers"}
        products={homeData?.bestSellers}
        categories={homeData?.categories}
      />
      <div className="bg-[#F7F7F7] rounded-4xl py-10 flex flex-col gap-20">
        {/* <CategoryGrid /> */}
        {/* <div className="bg-white rounded-2xl max-w-[1300px] w-full mx-auto shadow-sm overflow-hidden md:flex">
          <div className="grid grid-cols-2 grid-rows-2 flex-1 border-gray-200">
            {features.map((item, idx) => {
              // Determine where to put right or bottom borders
              const isRight = idx % 2 === 0; // left column items get a right border
              const isTop = idx < 2; // top row items get a bottom border

              return (
                <div
                  key={idx}
                  className={`
                flex flex-col items-center justify-center p-6 text-center
                ${isRight ? "border-r" : ""} 
                ${isTop ? "border-b" : ""} 
                border-gray-200
              `}
                >
                  {item.icon}
                  <h3 className="mt-2 font-bold text-sm text-black">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="w-full md:w-1/3">
            <img
              src="https://opencart4.magentech.com/themes/so_xtore/image/catalog/banners/index1/banner-shipping.png"
              alt="Delivery Guy"
              width={400}
              height={400}
              className="object-cover w-full h-full"
            />
          </div>
        </div> */}
        {/* <NewsTestimonial /> */}
        <main className=" bg-[#f8f8fa] w-full max-w-[1300px] mx-auto">
          <div className="bg-[#3E3C84] rounded-2xl py-8 px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            {/* Text Section */}
            <div>
              <h2 className="text-white text-2xl md:text-[28px] font-semibold">
                Sign Up For Newsletter
              </h2>
              <p className="text-white text-sm md:text-base mt-1">
                Get recommendations, tips, updates, promotions and more.
              </p>
            </div>

            {/* Input Section */}
            <form className="flex w-full md:w-auto items-center bg-white rounded-lg overflow-hidden">
              <input
                type="email"
                placeholder="Your email address..."
                className="px-4 py-3 w-full md:w-72 text-sm outline-none"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                type="submit"
                className="bg-[#7765FF] text-white text-sm font-medium px-5 py-3 hover:bg-[#6859e6] transition cursor-pointer"
                onClick={(e) => handleNewsletter(e)}
              >
                SUBSCRIBE
              </button>
            </form>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
