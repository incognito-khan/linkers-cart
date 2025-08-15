"use client";
import SidebarFilter from "@/components/layout/Sidebar";
import React, { useState, useEffect } from "react";
import { FaTable } from "react-icons/fa6";
import ProductList from "@/components/Shop/product-list";
import ProductGrid2 from "@/components/Shop/product-grid-2";
import ProductGrid3 from "@/components/Shop/product-grid-3";
import ProductGrid4 from "@/components/Shop/product-grid-4";
import ProductTable from "@/components/Shop/product-table";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import { useDispatch, useSelector } from "react-redux";
import { getAllShopProducts } from "@/store/slices/productSlice";
import Spinner from "@/components/Spinner/Spinner";
import Pagination from "@/components/Pagination";
import { useSearchParams } from "next/navigation";
import { fetchAllCategories } from "@/store/slices/categorySlice";

function Shop() {
  const products = useSelector((state) => state.product.products);
  const categories = useSelector((state) => state.category.categories);
  const [activeView, setActiveView] = useState("list");
  const dispatch = useDispatch();
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const searchParams = useSearchParams();
  const cat = searchParams.get("cat");
  const navSearch = searchParams.get("search");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");

  // useEffect(() => {
  //   if (cat) {
  //     dispatch(getAllShopProducts({ search, setLoading, cat }));
  //   }
  //   if (navSearch) {
  //     const query = navSearch || search;
  //     dispatch(getAllShopProducts({ search: query, setLoading }));
  //   } else {
  //     dispatch(getAllShopProducts({ search, setLoading }));
  //   }
  // }, []);

  // useEffect(() => {
  //   const query = navSearch || search;
  //   dispatch(getAllShopProducts({ search: query, setLoading, cat }));
  // }, [cat, search, navSearch]);

  useEffect(() => {
    const query = navSearch || search;

    dispatch(
      getAllShopProducts({
        search: query,
        setLoading,
        cat,
        minPrice,
        maxPrice,
      })
    );
  }, [cat, search, navSearch, minPrice, maxPrice, dispatch]);

  useEffect(() => {
    dispatch(fetchAllCategories({ setLoading, limit: 5 }));
  }, []);

  const handleSearch = () => {
    dispatch(getAllShopProducts({ search, setLoading }));
  };

  return (
    <div className="flex gap-10 flex-col relative">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar />
      <div className="w-full max-w-[1300px] mx-auto flex gap-6 my-10">
        <SidebarFilter
          search={search}
          setSearch={setSearch}
          handleSearch={handleSearch}
          categories={categories}
        />
        <div className="flex gap-10 flex-col w-full">
          <div className="flex gap-10 flex-col w-full">
            <div className="w-full flex h-[60px]">
              <div className="w-[80%] flex gap-6 p-4 border-gray-300 border rounded-tr-none rounded-br-none rounded-lg">
                <button
                  type="button"
                  id="grid-view-2"
                  className={`btn btn-view cursor-pointer hidden-sm hidden-xs transition-colors hover:text-[#6d62ff] ${
                    activeView === "grid-2" ? "text-[#6d62ff]" : "text-gray-400"
                  }`}
                  onClick={() => setActiveView("grid-2")}
                >
                  <svg
                    id="2cols"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 260.25 246.15"
                    fill="currentColor"
                  >
                    <circle
                      className="cls-1"
                      cx="56.26"
                      cy="60.6"
                      r="56.14"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="201.63"
                      cy="58.62"
                      r="58.12"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="56.45"
                      cy="189.7"
                      r="55.95"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="203.8"
                      cy="189.7"
                      r="55.95"
                    ></circle>
                  </svg>
                </button>

                <button
                  type="button"
                  id="grid-view-3"
                  className={`btn btn-view cursor-pointer hidden-sm hidden-xs transition-colors hover:text-[#6d62ff] ${
                    activeView === "grid-3" ? "text-[#6d62ff]" : "text-gray-400"
                  }`}
                  onClick={() => setActiveView("grid-3")}
                >
                  <svg
                    id="3cols"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 264 264.45"
                    fill="currentColor"
                  >
                    <circle
                      className="cls-1"
                      cx="132.33"
                      cy="36.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="227.77"
                      cy="36.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="36.23"
                      cy="36.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="36.23"
                      cy="133.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="132.33"
                      cy="133.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="132.33"
                      cy="228.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="227.77"
                      cy="228.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="227.77"
                      cy="133.23"
                      r="36.23"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="36.23"
                      cy="228.23"
                      r="36.23"
                    ></circle>
                  </svg>
                </button>

                <button
                  type="button"
                  id="grid-view-4"
                  className={`btn btn-view cursor-pointer hidden-sm hidden-xs transition-colors hover:text-[#6d62ff] ${
                    activeView === "grid-4" ? "text-[#6d62ff]" : "text-gray-400"
                  }`}
                  onClick={() => setActiveView("grid-4")}
                >
                  <svg
                    id="4cols"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 265.22 265.44"
                    fill="currentColor"
                  >
                    <circle
                      className="cls-1"
                      cx="27.52"
                      cy="27.52"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="27.52"
                      cy="97.13"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="97.35"
                      cy="97.13"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="97.35"
                      cy="168.46"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="97.35"
                      cy="237.92"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="168.7"
                      cy="237.92"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="237.7"
                      cy="237.92"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="168.7"
                      cy="168.46"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="237.7"
                      cy="168.46"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="168.7"
                      cy="97.13"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="237.7"
                      cy="97.13"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="27.52"
                      cy="168.46"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="27.52"
                      cy="237.92"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="97.35"
                      cy="27.52"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="168.7"
                      cy="27.52"
                      r="27.02"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="237.7"
                      cy="27.52"
                      r="27.02"
                    ></circle>
                  </svg>
                </button>

                <button
                  type="button"
                  id="list-view"
                  className={`btn btn-default cursor-pointer list transition-colors hover:text-[#6d62ff] ${
                    activeView === "list" ? "text-[#6d62ff]" : "text-gray-400"
                  }`}
                  title="List"
                  onClick={() => setActiveView("list")}
                >
                  <svg
                    id="plist"
                    width="30"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 250.36 241.7"
                  >
                    <circle
                      className="cls-1"
                      cx="29.51"
                      cy="29.01"
                      r="29.01"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="29.51"
                      cy="121.57"
                      r="29.01"
                    ></circle>
                    <circle
                      className="cls-1"
                      cx="29.89"
                      cy="212.19"
                      r="29.01"
                    ></circle>
                    <rect
                      className="cls-1"
                      x="75.24"
                      y="23.35"
                      width="173.93"
                      height="8.19"
                    ></rect>
                    <rect
                      className="cls-1"
                      x="75.24"
                      y="117.71"
                      width="174.62"
                      height="8.19"
                    ></rect>
                    <rect
                      className="cls-1"
                      x="75.92"
                      y="117.7"
                      width="174.62"
                      height="8.19"
                    ></rect>
                    <rect
                      className="cls-1"
                      x="75.24"
                      y="208.09"
                      width="174.62"
                      height="8.19"
                    ></rect>
                  </svg>
                </button>

                <button
                  className={`text-3xl cursor-pointer transition-colors hover:text-[#6d62ff] ${
                    activeView === "table" ? "text-[#6d62ff]" : "text-gray-400"
                  }`}
                  id="table"
                  onClick={() => setActiveView("table")}
                >
                  <FaTable />
                </button>
              </div>
              <div className="w-[20%] p-4 border-gray-300 border rounded-tl-none rounded-bl-none rounded-lg">
                <select
                  name=""
                  id=""
                  className="w-full outline-none cursor-pointer"
                >
                  <option value="Default">Default</option>
                </select>
              </div>
            </div>

            {/* Display the appropriate view based on activeView state */}
            {!loading && products?.length === 0 ? (
              <div className="text-black font-medium text-[16px] flex justify-center mt-6">
                No Product Found!
              </div>
            ) : (
              <div className="w-full">
                {activeView === "list" && <ProductList products={products} />}
                {activeView === "grid-2" && (
                  <ProductGrid2 products={products} />
                )}
                {activeView === "grid-3" && (
                  <ProductGrid3 products={products} />
                )}
                {activeView === "grid-4" && (
                  <ProductGrid4 products={products} />
                )}
                {activeView === "table" && <ProductTable products={products} />}
              </div>
            )}
          </div>
          {/* {count > 50 && products?.length && (
            <Pagination
              count={Math.ceil(count / 50)}
              onPageChange={handlePageClick}
            />
          )} */}
        </div>
      </div>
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
            />
            <button
              type="submit"
              className="bg-[#7765FF] text-white text-sm font-medium px-5 py-3 hover:bg-[#6859e6] transition"
            >
              SUBSCRIBE
            </button>
          </form>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Shop;
