"use client";

import { FaUser, FaHeart, FaShoppingBag, FaTags } from "react-icons/fa";
import { HiChevronDown } from "react-icons/hi";
import { RxHamburgerMenu } from "react-icons/rx";
import logo from "../../../public/linkers-cart.png";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { fetchCartItems } from "@/store/slices/cartSlice";
import React, { useEffect, useState } from "react";
import { logout } from "@/store/slices/userSlice";
import Spinner from "../Spinner/Spinner";
import { getSession } from "@/actions/session";
import { getSessionState } from "@/store/slices/userSlice";
import { getAllShopProducts } from "@/store/slices/productSlice";
import { fetchWishlistItems } from "@/store/slices/wishlistSlice";

const links = [
  { name: "My Orders", url: "orders" },
  { name: "My Product", url: "/admin-dashboard/products" },
  { name: "Add Product", url: "/admin-dashboard/products/add" },
];

export default function Navbar() {
  const router = useRouter();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const products = useSelector((state) => state.product.products);
  const wishItems = useSelector((state) => state.wish.wishItems);
  console.log(wishItems, "wishItems from nav");
  // console.log(cartItems, "cartItems from nav");
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);
  const user = useSelector((state) => state.user.user)
  console.log(isLoggedIn, "isLoggedIn from nav");
  const wishlistItems = useSelector((state) => state.wishlist.wishlistItems);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [logoutLoading, setLogoutLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [isSearchTriggered, setIsSearchTriggered] = useState(false);
  const [session, setSession] = useState(null);
  const dispatch = useDispatch();
  // const { wishlistItems } = useWishlist();

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (search !== "") {
        setIsSearchTriggered(true);
        dispatch(getAllShopProducts({ setSearchLoading, search }));
      } else {
        setIsSearchTriggered(false);
      }
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  useEffect(() => {
    async function loadSession() {
      const res = await getSession();
      setSession(res);
    }
    loadSession();
  }, []);

  useEffect(() => {
    if (session?.id) {
      dispatch(fetchCartItems({ setLoading, sessionId: session.id }));
      dispatch(fetchWishlistItems({ setLoading, sessionId: session.id }));
    }
  }, [session]);

  useEffect(() => {
    dispatch(getSessionState({ setLoading }));
  }, []);

  const handleLogout = () => {
    dispatch(logout({ setLogoutLoading }));
    router.push("/");
  };

  const handleSearch = () => {
    router.push(`/Shop?search=${search}`);
  };

  return (
    <div className="bg-[#16143A] rounded-bl-2xl rounded-br-2xl text-white">
      {logoutLoading && (
        <div className="fixed left-0 top-0 w-screen h-screen z-50 bg-black/50 flex justify-center items-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <a href="/">
          <img src={logo.src} className="w-[200px]" alt="LinkersCart logo" />
        </a>

        {/* Search */}
        <div className="w-full max-w-xl mx-6 relative">
          {/* <button className="flex items-center px-4 text-sm text-black whitespace-nowrap border-r">
            All Category <HiChevronDown className="ml-1" />
          </button> */}
          <div className="bg-white rounded-lg overflow-hidden px-2 py-1 w-full lg:flex hidden">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 px-4 py-2 text-black outline-none"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button
              className="bg-[#FF2E93] rounded-md text-white px-5 py-2 text-sm font-semibold cursor-pointer"
              onClick={handleSearch}
            >
              SEARCH
            </button>
          </div>
          {search !== "" && !searchLoading && !products?.length ? (
            <div className="absolute top-full left-0 w-full px-4 py-3 bg-white z-50 rounded-lg flex justify-center">
              <p className="text-gray-800">No Product Found!</p>
            </div>
          ) : search !== "" && isSearchTriggered && searchLoading ? (
            <div className="absolute top-full left-0 w-full px-4 py-3 bg-white z-50 flex justify-center rounded-lg">
              <div className="flex flex-col items-center justify-center py-2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mb-4"></div>
                <p className="text-gray-600 text-lg"></p>
              </div>
            </div>
          ) : search !== "" && isSearchTriggered ? (
            <div className="absolute top-full left-0 flex flex-col gap-3 w-full px-4 py-3 bg-white z-50 rounded-lg">
              {products?.map((product, index) => (
                <Link key={index} href={`/Shop?search=${product?.name}`}>
                  <li className="text-gray-800 text-sm cursor-pointer list-none inline-block">
                    {product?.name}
                  </li>
                </Link>
              ))}
            </div>
          ) : null}
        </div>

        {/* Icons */}
        <div className="flex sm:flex-row flex-col sm:items-center items-end gap-4">
          <div className="flex gap-4">
            <div className="relative group">
              <div className="bg-[#1F1D48] group-hover:bg-[#6d62ff] p-2 rounded-md cursor-pointer">
                <FaUser className="text-white text-lg" />
              </div>
              <div className="absolute top-full p-2 right-0 mt-2 w-[170px] bg-white shadow-md rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-500 z-50">
                <ul className="text-sm text-gray-700">
                  {isLoggedIn &&
                    links.map((item) => (
                      <a href={item?.url} key={item?.name}>
                        <li
                          key={item}
                          className="px-4 py-2 border border-white hover:border-[#161179] rounded-md cursor-pointer"
                        >
                          {item?.name}
                        </li>
                      </a>
                    ))}
                  {isLoggedIn ? (
                    <li
                      className="px-4 py-2 border border-white hover:border-[#161179] rounded-md cursor-pointer"
                      onClick={handleLogout}
                    >
                      Logout
                    </li>
                  ) : (
                    <>
                      <a href={"/auth/login"}>
                        <li className="px-4 py-2 border border-white hover:border-[#161179] rounded-md cursor-pointer">
                          Login
                        </li>
                      </a>
                      <a href={"/auth/signup-user"}>
                        <li className="px-4 py-2 border border-white hover:border-[#161179] rounded-md cursor-pointer">
                          Register
                        </li>
                      </a>
                    </>
                  )}
                </ul>
              </div>
            </div>
            <a href="/Wishlist">
              <div className="bg-[#1F1D48] hover:bg-[#6d62ff] p-2 rounded-md relative z-20 cursor-pointer">
                {wishItems?.length > 0 && session && isLoggedIn && (
                  <div className="bg-pink-600 w-[20px] h-[20px] text-sm text-center rounded-full absolute top-[-10px] left-[-5px] z-10">
                    {wishItems?.length}
                  </div>
                )}
                <FaHeart className="text-white text-lg z-50" />
              </div>
            </a>
            <a href="/cart">
              <div className="relative bg-[#1F1D48] hover:bg-[#6d62ff] cursor-pointer p-2 rounded-md z-20">
                {cartItems?.length > 0 && session && isLoggedIn && (
                  <div className="bg-pink-600 w-[20px] h-[20px] text-sm text-center rounded-full absolute top-[-10px] left-[-5px] z-10">
                    {cartItems?.length}
                  </div>
                )}
                <FaShoppingBag className="text-white text-lg z-50" />
              </div>
            </a>
          </div>
          <div
            onClick={() => setSidebarOpen(true)}
            className="bg-[#ff3672] p-2 rounded-md lg:hidden block"
          >
            <RxHamburgerMenu />
          </div>
        </div>
      </div>

      {/* Center Navigation Links + Right-side Today's Deals */}
      <div className="lg:relative lg:flex hidden items-center px-6 pb-4 my-3">
        {/* Centered Navigation Links */}
        <div className="absolute left-1/2 transform -translate-x-1/2 flex gap-6 font-medium">
          <Link href={"/"} className="hover:text-[#6d62ff]">
            Home
          </Link>
          <Link href={"/Shop"} className="hover:text-[#6d62ff]">
            Shop
          </Link>
          <Link href={"/About"} className="hover:text-[#6d62ff]">
            About Us
          </Link>
          {isLoggedIn && user.role !== "USER" && (
            <Link href={"/admin-dashboard"} className="hover:text-[#6d62ff]">
              Dashboard
            </Link>
          )}
        </div>

        {/* Right-aligned Today's Deals */}
        <div className="ml-auto flex items-center gap-2 text-base text-white cursor-pointer">
          <FaTags className="text-white" />
          <span>Today's Deals</span>
        </div>
      </div>

      {/* Sidebar (Mobile View) */}
      <div
        className={`fixed inset-0 z-50 transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black bg-opacity-75"
        ></div>

        {/* Sidebar Panel */}
        <div className="relative bg-white text-black w-64 h-full p-6 shadow-lg z-50">
          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute top-4 right-4 text-2xl font-bold text-[#161179]"
          >
            &times;
          </button>
          <div className="mt-10 flex flex-col gap-4">
            <div className="flex items-center bg-gray-200 rounded-lg overflow-hidden px-2 py-1 w-full">
              <input
                type="text"
                placeholder="Search"
                className="px-4 py-2 text-black outline-none w-1/2"
              />
            </div>
            <Link href="/" className="hover:text-[#1ED1EF]">
              Home
            </Link>
            <Link href="/about-us" className="hover:text-[#1ED1EF]">
              Shop
            </Link>
            <Link href="/contact-us" className="hover:text-[#1ED1EF]">
              About us
            </Link>
            <button
              onClick={() => {
                setSidebarOpen(false);
              }}
              className="mt-4 bg-[#161179] text-white py-2 px-4 rounded-lg"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
