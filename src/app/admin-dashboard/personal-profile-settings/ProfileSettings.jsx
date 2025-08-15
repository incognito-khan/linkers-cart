"use client";
import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { gettingUserById, updatingUser } from "@/store/slices/userSlice";
import { X } from "lucide-react";
import { toast } from "react-hot-toast";
import Spinner from "@/components/Spinner/Spinner";

function ProfileSettings() {
  const user = useSelector((state) => state.user.user);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    countryAddress: "",
    images: [],
  });
  const router = useRouter();
  const dispatch = useDispatch();
  const fileInputRef = useRef(null);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const gettingUser = async () => {
    await dispatch(gettingUserById({ setLoading })).unwrap();
  };

  useEffect(() => {
    gettingUser();
    setFormData({
      name: user?.name,
      email: user?.email,
      phoneNumber: user?.phoneNumber,
      countryAddress: user?.countryAddress,
      images: user?.images || [],
    });
  }, []);

  const handleSubmit = async () => {
    if (
      !formData.name ||
      formData.name < 3 ||
      !formData.phoneNumber ||
      formData.phoneNumber < 5 ||
      !formData.countryAddress ||
      formData.countryAddress < 3
    ) {
      toast.error("All fields are required!");
    }
    console.log(formData, "formData from submit function");
    await dispatch(
      updatingUser({ formData, id: user?.id, setLoading })
    ).unwrap();
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleDivClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        images: [...(prev.images || []), file],
      }));
    }
  };

  const handleRemoveImage = () => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images?.slice(1) || [],
    }));
  };

  return (
    <div className="w-full relative">
      {loading && (
        <div className="fixed bg-black/50 top-0 right-0 h-screen w-screen flex items-center justify-center">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] w-full my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Settings</h1>
            <div className="flex gap-2">
              <button
                className="gap-2 items-center h-10 Mobile-lg:text-base Mobile-sm:text-sm  bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px] cursor-pointer"
                onClick={() => router.back()}
              >
                Cancel
              </button>
              <button
                className="text-center gap-2 items-center h-10 rounded-md p-2 bg-blue-600 Mobile-lg:w-[80px] Mobile-sm:w-[60px] cursor-pointer"
                onClick={handleSubmit}
              >
                <p className="font-lg text-sm text-white">Save</p>
              </button>
            </div>
          </div>
          <div className="bg-custom-purple text-white p-7 flex flex-col gap-7 rounded-md w-full">
            <div className="flex flex-col gap-3">
              <div className="flex gap-5 text-gray-300 Mobile-lg:justify-normal justify-between">
                <div className="flex flex-col gap-1">
                  <Link
                    href="/admin-dashboard/personal-profile-settings"
                    className="font-medium cursor-pointer text-white"
                  >
                    Profile
                  </Link>
                </div>
                <Link
                  href="/admin-dashboard/personal-notification-settings"
                  className="font-medium cursor-pointer"
                >
                  Notifications
                </Link>
                <Link
                  href="/admin-dashboard/personal-account-settings"
                  className="font-medium cursor-pointer Mobile-lg:block hidden"
                >
                  Accounts
                </Link>
                <Link
                  href="/admin-dashboard/personal-security-settings"
                  className="font-medium cursor-pointer Mobile-lg:block hidden"
                >
                  Security
                </Link>
              </div>
              <div className="flex gap-5 text-gray-300 Mobile-lg:hidden mt-[-10px] justify-between">
                <Link
                  href="/admin-dashboard/personal-account-settings"
                  className="font-medium cursor-pointer"
                >
                  Accounts
                </Link>
                <Link
                  href="/admin-dashboard/personal-security-settings"
                  className="font-medium cursor-pointer"
                >
                  Security
                </Link>
              </div>
              <div className="border border-gray-400 w-full"></div>
            </div>
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold">Profile Details</h1>
              <p className="text-gray-200">Enter your profile information</p>
            </div>
            <div className="flex flex-col gap-5 mt-5 border-b border-white pb-16">
              <h1 className="text-xl font-semibold">Images</h1>
              {formData.images?.length > 0 ? (
                <div className="w-full flex justify-center h-28">
                  <div className="h-full relative inline-block">
                    <img
                      // src={
                      //   typeof formData.images[0] === "string"
                      //     ? formData.images[0]?.url
                      //     : URL.createObjectURL(formData.images[0])
                      // }
                      src={
                        formData?.images[0]?.url
                          ? formData?.images[0]?.url
                          : URL.createObjectURL(formData.images[0])
                      }
                      alt="Selected"
                      className="h-full w-auto object-cover rounded border"
                    />
                    <div className="absolute right-0 top-0">
                      <X
                        className="cursor-pointer"
                        onClick={handleRemoveImage}
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                    className="hidden"
                  />
                  <div
                    onClick={handleDivClick}
                    className="flex flex-col text-black justify-center item-center w-[w-full] h-[186px] rounded-md border-dashed border border-gray-200"
                  >
                    <button className="border text-blue-600 text-lg font-medium border-gray-300 py-2 self-center w-[100px] rounded-md">
                      Add File
                    </button>
                    <p className="text-center mt-2 text-white">
                      Or drag and drop files
                    </p>
                  </div>
                </>
              )}
            </div>
            <div className="flex sm:flex-row flex-col gap-5 w-full">
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="e">Name</label>
                <input
                  type="text"
                  id="e"
                  className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  value={formData?.name}
                  onChange={handleChange}
                  name="name"
                />
              </div>
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="p">Email Address</label>
                <input
                  type="text"
                  id="p"
                  className="bg-transparent p-2 outline-none w-full border border-white text-gray-400 rounded-md"
                  value={formData?.email}
                  disabled
                  name="email"
                />
              </div>
            </div>
            <div className="flex sm:flex-row flex-col gap-5 w-full">
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="i">Phone Number</label>
                <input
                  type="text"
                  id="i"
                  className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  value={formData?.phoneNumber}
                  onChange={handleChange}
                  name="phoneNumber"
                />
              </div>
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="t">Country</label>
                <input
                  type="text"
                  id="t"
                  className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                  value={formData?.countryAddress}
                  onChange={handleChange}
                  name="countryAddress"
                />
              </div>
            </div>
            {/* <div className="border border-gray-200 w-full"></div>
            <div className="flex flex-col gap-1">
              <h1 className="text-xl font-semibold">Regional Settings</h1>
              <p className="text-gray-300">Set your language and timezone</p>
            </div>
            <div className="flex sm:flex-row flex-col gap-5 w-full">
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="w">Language</label>
                <select
                  id="w"
                  className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                >
                  <option value="English" hidden>
                    English
                  </option>
                </select>
              </div>
              <div className="flex flex-col gap-1 sm:w-1/2 w-full">
                <label htmlFor="n">Timezone</label>
                <select
                  id="n"
                  className="bg-transparent p-2 outline-none w-full border border-white rounded-md"
                >
                  <option value="GMT +02:00" hidden>
                    GMT +02:00
                  </option>
                </select>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
export default ProfileSettings;
