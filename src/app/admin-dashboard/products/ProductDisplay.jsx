"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { ProductTable } from "@/components/admin-dashboard/TableComponents/TableComponents";
import Link from "next/link";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  getAllDashboardProducts,
  delProduct,
} from "@/store/slices/productSlice";
import Spinner from "@/components/Spinner/Spinner";
import { CircleX } from "lucide-react";
import { useRouter } from "next/navigation";

function ProductDisplay() {
  const products = useSelector((state) => state.product.products);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [isViewProductOpen, setIsViewProductOpen] = useState(false);
  const [viewProductData, setViewProductData] = useState({});
  const dispatch = useDispatch();
  const router = useRouter();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      dispatch(getAllDashboardProducts({ setLoading, search }));
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  useEffect(() => {
    dispatch(getAllDashboardProducts({ setLoading, search }));
  }, []);

  const handleDeleteProducts = async () => {
    await dispatch(
      delProduct({ productIds: selectedProducts, setLoading })
    ).unwrap();
    dispatch(getAllDashboardProducts({ setLoading, search }));
  };

  const handleViewProduct = (product) => {
    console.log("View Product:", product);
    setIsViewProductOpen(true);
    setViewProductData(product);
  };

  const handleEdit = (productId) => {
    router.push(`/admin-dashboard/products/edit?id=${productId}`);
  };
  return (
    <div className="w-full relative">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      {isViewProductOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsViewProductOpen(false)}
              />
            </div>
            <h2 className="mb-5 font-semibold text-[16px]">Product Details</h2>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Product Name:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.name}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Description:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.description}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Category:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.Category?.name}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Stock:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.stock}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Price:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.price}</p>
              </div>
            </div>
            {viewProductData?.discountPrice && (
              <div className="w-full flex items-center gap-10 mt-5">
                <div className="w-full text-right">
                  <h5 className="text-[14px]">Discounted Price:</h5>
                </div>
                <div className="w-full">
                  <p className="text-[14px]">
                    {viewProductData?.discountPrice}
                  </p>
                </div>
              </div>
            )}
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Brand:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.brand}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Tags:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewProductData?.tags?.map((tag, index) => (
                    <span key={index} className="capitalize">
                      {tag}
                      {index !== viewProductData.tags.length - 1 && ", "}
                    </span>
                  ))}
                </p>
              </div>
            </div>

            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Created By:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewProductData?.createdBy?.email}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Created By Role:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewProductData?.createdBy?.role}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Status:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewProductData?.status}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Published:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewProductData?.isPublished ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Featured:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewProductData?.isFeatured ? "Yes" : "No"}
                </p>
              </div>
            </div>
            <div className="flex justify-end w-full mt-10">
              <button
                onClick={() => setIsViewProductOpen(false)}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple w-full h-[62px] my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Product</h1>
            <div className="flex gap-2">
              <button className="gap-2 items-center sm:w-28 h-10 bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px] cursor-pointer">
                Export
              </button>
              <Link href="/admin-dashboard/products/add">
                <div className="flex text-center gap-2 items-center sm:w-32 h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px] cursor-pointer">
                  <Image
                    src={Images.Add}
                    alt="BlueSettings"
                    className="w-6 h-6"
                  />
                  <p className="font-small text-sm text-white hidden sm:block">
                    Add Product
                  </p>
                  <p className="font-small text-sm text-white block sm:hidden">
                    Add
                  </p>
                </div>
              </Link>
            </div>
          </div>
          <div className="bg-custom-purple p-7 rounded-md w-full">
            <div className="flex Mobile-sm:flex-col sm:flex-row justify-between Mobile-lg:px-0 Mobile-md:px-2">
              <div className="flex gap-3 w-full">
                <div className="text-gray-400">
                  <select className="bg-transparent outline-none border border-white w-full h-[40px] rounded-md px-2">
                    <option>Filter</option>
                  </select>
                </div>
                <div className="flex w-full">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="text-white px-5 outline-none w-full sm:w-[300px] h-[40px] bg-transparent border border-white rounded-md"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  ></input>
                </div>
              </div>

              <div className="flex sm:gap-3 Mobile-sm:mt-7 sm:mt-0 sm:justify-normal justify-between">
                {/* <div className="border p-2 rounded-md bg-white">
                  <Image
                    src={Images.Blue_Edit}
                    className="w-8 h-6 cursor-pointer"
                    alt=""
                  />
                </div> */}
                <div
                  className="border p-2 rounded-md ml-4 bg-white cursor-pointer"
                  onClick={handleDeleteProducts}
                >
                  <Image
                    src={Images.Blue_Delete}
                    className="w-8 h-6 cursor-pointer"
                    alt=""
                  />
                </div>
              </div>
            </div>
            {!products?.length && !loading ? (
              <div className="flex items-center justify-center h-full w-full text-xl font-semibold text-white">
                You Have No Product Right Now
              </div>
            ) : (
              <div className="sm:mt-10 mt-2">
                <ProductTable
                  products={products}
                  selectedProducts={selectedProducts}
                  setSelectedProducts={setSelectedProducts}
                  handleViewProduct={handleViewProduct}
                  handleEdit={handleEdit}
                  setLoading={setLoading}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProductDisplay;

{
  /* <div className="flex sm:flex-row flex-col sm:gap-0 xl:mt-[60px] gap-3 items-center justify-between mt-5 text-white px-3">
              <div className="flex gap-2">
                <Image
                  src={Images.ArrowLeft}
                  className="w-6 h-6 mt-2 cursor-pointer"
                  alt=""
                />
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  1
                </div>
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  2
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex Mobile-sm:hidden hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  3
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex Mobile-sm:hidden hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  4
                </div>
                <div className="flex justify-center items-center w-9 h-9 sm:flex Mobile-sm:hidden hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  5
                </div>
                <div className="flex justify-center items-center w-9 h-9 cursor-pointer text-center rounded-sm">
                  ...
                </div>
                <div className="flex justify-center items-center w-9 h-9 hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                  24
                </div>
                <Image
                  src={Images.ArrowRight}
                  className="w-6 h-6 mt-2 cursor-pointer"
                  alt=""
                />
              </div>
              <p className="ml-3">275 Results</p>
            </div> */
}
