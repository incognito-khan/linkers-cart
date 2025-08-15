"use client";
import React, { useState, useEffect } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import { CouponTable } from "@/components/admin-dashboard/TableComponents/TableComponents";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  createCoupon,
  getAllDashboardCoupons,
  delCoupon,
  couponEdit,
} from "@/store/slices/couponSlice";
import Spinner from "@/components/Spinner/Spinner";
import { CircleX } from "lucide-react";
import { toast } from "react-hot-toast";
import Pagination from "@/components/Pagination";
import moment from "moment";

function Coupons() {
  const coupons = useSelector((state) => state.coupon.coupons);
  console.log(coupons, "coupons from Coupons.jsx");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isAddCouponOpen, setIsAddCouponOpen] = useState(false);
  const [isEditCouponOpen, setIsEditCouponOpen] = useState(false);
  const [editedId, setEditedId] = useState("");
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [selectedCoupons, setSelectedCoupons] = useState([]);
  const [isViewCouponOpen, setIsViewCouponOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [formData, setFormData] = useState({
    code: "",
    discountType: "",
    discountValue: "",
    minOrderAmount: "",
    maxUsage: "",
    isActive: true,
    startDate: "",
    endDate: "",
  });
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(
      getAllDashboardCoupons({ limit: 10, setLoading, page, setCount, search })
    );
  }, []);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      dispatch(
        getAllDashboardCoupons({
          limit: 10,
          setLoading,
          page,
          setCount,
          search,
        })
      );
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [search]);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const toggleAddCoupon = () => {
    setIsAddCouponOpen(!isAddCouponOpen);
  };

  const toggleEditCoupon = () => {
    setIsEditCouponOpen(!isEditCouponOpen);
  };

  const handleAddCouponSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.code ||
      !formData.discountType ||
      !formData.discountValue ||
      !formData.maxUsage ||
      !formData.startDate ||
      !formData.endDate
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    await dispatch(createCoupon({ formData, setLoading })).unwrap();
    await dispatch(
      getAllDashboardCoupons({ limit: 10, setLoading, page, setCount, search })
    ).unwrap();
    setFormData({
      code: "",
      discountType: "",
      discountValue: "",
      maxUsage: "",
      isActive: true,
      startDate: "",
      endDate: "",
    });
    setIsAddCouponOpen(false);
  };

  const handlePageClick = (data) => {
    setPage(data.selected + 1);
  };

  // useEffect(() => {
  //   console.log(selectedCoupons);
  // }, [selectedCoupons]);

  const handleDeleteCoupons = async () => {
    await dispatch(
      delCoupon({ couponIds: selectedCoupons, setLoading })
    ).unwrap();
    dispatch(
      getAllDashboardCoupons({ limit: 10, setLoading, page, setCount, search })
    );
  };

  const handleEditOpen = (coupon) => {
    setFormData({
      code: coupon?.code || "",
      discountType: coupon?.discountType || "",
      discountValue: coupon?.discountValue || "",
      minOrderAmount: coupon?.minOrderAmount || "",
      maxUsage: coupon?.maxUsage || "",
      isActive: coupon?.isActive,
      startDate: coupon?.startDate
        ? new Date(coupon.startDate).toISOString().split("T")[0]
        : "",
      endDate: coupon?.endDate
        ? new Date(coupon.endDate).toISOString().split("T")[0]
        : "",
    });
    setEditedId(coupon.id);
    setIsEditCouponOpen(true);
  };

  const handleEditSubmit = async () => {
    console.log(formData, editedId, "formData from coupon page");
    await dispatch(couponEdit({ setLoading, formData, id: editedId })).unwrap();
    dispatch(
      getAllDashboardCoupons({ limit: 10, setLoading, page, setCount, search })
    );
    setIsEditCouponOpen(false);
    setEditedId("");
    setFormData({
      code: "",
      discountType: "",
      discountValue: "",
      maxUsage: "",
      isActive: true,
      startDate: "",
      endDate: "",
    });
  };

  const handleViewCoupon = (coupon) => {
    setIsViewCouponOpen(true);
    console.log(coupon, "coupon from handleViewCoupon");
    setFormData({
      code: coupon?.code || "",
      discountType: coupon?.discountType || "",
      discountValue: coupon?.discountValue || "",
      minOrderAmount: coupon?.minOrderAmount || "",
      maxUsage: coupon?.maxUsage || "",
      isActive: coupon?.isActive,
      startDate: coupon?.startDate
        ? new Date(coupon.startDate).toISOString().split("T")[0]
        : "",
      endDate: coupon?.endDate
        ? new Date(coupon.endDate).toISOString().split("T")[0]
        : "",
    });
  };

  function getFilteredCoupons(coupons, filterType) {
    if (filterType === "active") {
      return coupons.filter((coupon) => coupon.isActive === true);
    } else if (filterType === "inactive") {
      return coupons.filter((coupon) => coupon.isActive === false);
    } else {
      // "all" or any other value returns all coupons
      return coupons;
    }
  }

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
      {isViewCouponOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsViewCouponOpen(false)}
              />
            </div>
            <h2 className="mb-5 font-semibold text-[16px]">Coupon Details</h2>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Coupon Code:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{formData?.code}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Discounted Type:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{formData?.discountType}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Discounted Value:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{formData?.discountValue}</p>
              </div>
            </div>
            {formData?.minOrderAmount && (
              <div className="w-full flex items-center gap-10 mt-5">
                <div className="w-full text-right">
                  <h5 className="text-[14px]">Min Order:</h5>
                </div>
                <div className="w-full">
                  <p className="text-[14px]">{formData?.minOrderAmount}</p>
                </div>
              </div>
            )}
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Max Usage:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{formData?.maxUsage}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Start Date:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {moment(formData?.startDate).format("DD MMM YYYY")}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">End Date:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {moment(formData?.endDate).format("DD MMM YYYY")}
                </p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Active:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {formData?.isActive === true ? "True" : "False"}
                </p>
              </div>
            </div>
            <div className="flex justify-end w-full mt-10">
              <button
                onClick={() => setIsViewCouponOpen(false)}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {isEditCouponOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX className="cursor-pointer" onClick={toggleEditCoupon} />
            </div>
            <h2 className="text-lg font-bold">Edit Coupon</h2>
            <div className="mt-7 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Name</p>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, code: e.target.value }))
                  }
                  placeholder="Name"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">Max Usage</p>
                <input
                  type="number"
                  value={formData.maxUsage}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      maxUsage: e.target.value,
                    }))
                  }
                  placeholder="Max Usage"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Discounted Value</p>
                <input
                  type="number"
                  value={formData.discountValue}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      discountValue: e.target.value,
                    }))
                  }
                  placeholder="Discounted Value"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">
                  Minimum Order (Optional)
                </p>
                <input
                  type="number"
                  value={formData.minOrderAmount}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      minOrderAmount: e.target.value,
                    }))
                  }
                  placeholder="Minimum Order (Optional)"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 w-full">
              <p className="text-[14px] mb-1 font-medium">Discounted Type</p>
              <select
                value={formData.discountType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    discountType: e.target.value,
                  }))
                }
                className="px-2 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
              >
                <option value="">Select Discount Type</option>
                <option value="PERCENTAGE">Percentage</option>
                <option value="FIXED">Fixed</option>
              </select>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Start Date</p>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">End Date</p>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      endDate: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 self-start">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isActive: e.target.checked,
                  }))
                }
              />
              <p className="text-[14px]">Want to Live Immediately?</p>
            </div>
            <div className="mt-4 flex items-center justify-end w-full gap-3">
              <button
                onClick={toggleEditCoupon}
                className="px-4 py-2 rounded-md bg-bg-color text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleEditSubmit}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      {isAddCouponOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX className="cursor-pointer" onClick={toggleAddCoupon} />
            </div>
            <h2 className="text-lg font-bold">Add Coupon</h2>
            <div className="mt-7 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Name</p>
                <input
                  type="text"
                  value={formData.code}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, code: e.target.value }))
                  }
                  placeholder="Name"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">Max Usage</p>
                <input
                  type="number"
                  value={formData.maxUsage}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      maxUsage: e.target.value,
                    }))
                  }
                  placeholder="Max Usage"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Discounted Value</p>
                <input
                  type="number"
                  value={formData.discountValue}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      discountValue: e.target.value,
                    }))
                  }
                  placeholder="Discounted Value"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">
                  Minimum Order (Optional)
                </p>
                <input
                  type="number"
                  value={formData.minOrderAmount}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      minOrderAmount: e.target.value,
                    }))
                  }
                  placeholder="Minimum Order (Optional)"
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 w-full">
              <p className="text-[14px] mb-1 font-medium">Discounted Type</p>
              <select
                value={formData.discountType}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    discountType: e.target.value,
                  }))
                }
                className="px-2 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
              >
                <option value="">Select Discount Type</option>
                <option value="PERCENTAGE">Percentage</option>
                <option value="FIXED">Fixed</option>
              </select>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 w-full">
              <div>
                <p className="text-[14px] mb-1 font-medium">Start Date</p>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      startDate: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
              <div>
                <p className="text-[14px] mb-1 font-medium">End Date</p>
                <input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      endDate: e.target.value,
                    }))
                  }
                  className="px-3 py-2 focus:outline-none border border-gray-500 rounded-md w-full"
                />
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 self-start">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    isActive: e.target.checked,
                  }))
                }
              />
              <p className="text-[14px]">Want to Live Immediately?</p>
            </div>
            <div className="mt-4 flex items-center justify-end w-full gap-3">
              <button
                onClick={toggleAddCoupon}
                className="px-4 py-2 rounded-md bg-bg-color text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCouponSubmit}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Coupons</h1>
            <button
              className="flex gap-2 items-center w-28 h-10 text-white bg-blue-600 rounded-md p-2 cursor-pointer"
              onClick={toggleAddCoupon}
            >
              <Image src={Images.Add} alt="BlueSettings" className="w-6 h-6" />
              <p className="font-medium">Create</p>
            </button>
          </div>
          <div className="bg-custom-purple p-7 rounded-md w-full">
            <div className="flex flex-col gap-5">
              <div className="flex gap-5 text-white text-md">
                <p
                  onClick={() => getFilteredCoupons(coupons)}
                  className="cursor-pointer"
                >
                  All Coupons
                </p>
                <p
                  onClick={() => getFilteredCoupons(coupons, "active")}
                  className="cursor-pointer"
                >
                  Active Coupons
                </p>
                <p>Expired Coupons</p>
              </div>
              <div className="border border-gray-300"></div>
              <div className="flex Mobile-sm:flex-col sm:flex-row justify-between w-full">
                <div className="flex gap-3">
                  <div className="text-gray-400">
                    <select className="bg-transparent outline-none border border-white h-[40px] rounded-md px-2">
                      <option>Filter</option>
                    </select>
                  </div>
                  <div className="flex w-full">
                    <input
                      type="text"
                      placeholder="Search..."
                      className="text-white w-full px-5 outline-none h-[40px] bg-transparent border border-white rounded-md"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    ></input>
                  </div>
                </div>
                <div className="flex sm:gap-3 Mobile-sm:mt-3 sm:mt-0 sm:justify-normal justify-between">
                  <div className="border p-2 rounded-md ">
                    <Image
                      src={Images.Blue_Edit}
                      className="w-6 h-6 cursor-pointer"
                      alt=""
                    />
                  </div>
                  <div
                    className="border p-2 rounded-md ml-4"
                    onClick={handleDeleteCoupons}
                  >
                    <Image
                      src={Images.Blue_Delete}
                      className="w-6 h-6 cursor-pointer"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              {!coupons?.length && !loading ? (
                <div className="flex justify-center w-full">
                  <p className="text-[16px] font-semibold text-white">
                    No Coupon Available
                  </p>
                </div>
              ) : (
                <CouponTable
                  coupons={coupons}
                  selectedCoupons={selectedCoupons}
                  setSelectedCoupons={setSelectedCoupons}
                  setLoading={setLoading}
                  handleEditOpen={handleEditOpen}
                  handleViewCoupon={handleViewCoupon}
                />
              )}
              {count > 50 && coupons?.length && (
                <Pagination
                  count={Math.ceil(count / 10)}
                  onPageChange={handlePageClick}
                />
              )}
              {/* <div className="flex sm:flex-row flex-col gap-3 items-center justify-between mt-5 text-white px-3">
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
                  <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm Mobile-sm:hidden">
                    3
                  </div>
                  <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm">
                    4
                  </div>
                  <div className="flex justify-center items-center w-9 h-9 sm:flex hover:bg-white hover:text-blue-500 cursor-pointer text-center rounded-sm Mobile-sm:hidden">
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
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Coupons;
