import React, { useState, useEffect, useRef } from "react";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchDashboardCategories,
  categoryEdit,
  createCategory,
  categoryDelete,
} from "@/store/slices/categorySlice";
import CategoryCard from "@/components/CategoryCard/CategoryCard";
import Spinner from "@/components/Spinner/Spinner";
import { CircleX } from "lucide-react";
import { toast } from "react-hot-toast";

function Category() {
  const categories = useSelector((state) => state.category.dashboardCategories);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    description: "",
    visibility: false,
  });
  const [editedId, setEditedId] = useState("");
  const [isAddCategoryOpen, setIsAddCategoryOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [isViewCategoryOpen, setIsViewCategoryOpen] = useState(false);
  const [viewData, setViewData] = useState({});
  const fileInputRef = useRef(null);
  const dispatch = useDispatch();

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  useEffect(() => {
    dispatch(fetchDashboardCategories({ setLoading }));
  }, []);

  const handleEditOpen = (category) => {
    setFormData({
      name: category.name || "",
      slug: category.slug || "",
      description: category.description || "",
      visibility: category.visibility || false,
    });
    setEditedId(category.id);
    setIsEditOpen(true);
  };

  const handleEditSubmit = () => {
    console.log(formData, editedId, "formData from category page");
    dispatch(categoryEdit({ setLoading, formData, id: editedId }));
    dispatch(fetchDashboardCategories({ setLoading }));
    setIsEditOpen(false);
    setEditedId("");
    setFormData({
      name: "",
      slug: "",
      description: "",
      visibility: false,
    });
  };

  const handleAddSubmit = () => {
    const payload = {
      ...formData,
      images: images,
    };
    if (
      !payload.name ||
      payload.name.length < 3 ||
      !payload.slug ||
      payload.slug.length < 3 ||
      !payload.description ||
      payload.description.length < 10 ||
      !payload.images ||
      payload.images.length < 1
    ) {
      return toast.error("All fields are required");
    }

    console.log(payload);
    dispatch(createCategory({ setLoading, formData: payload }));
    dispatch(fetchDashboardCategories({ setLoading }));
    setIsAddCategoryOpen(false);
    setFormData({
      name: "",
      slug: "",
      description: "",
      visibility: false,
    });
  };

  const handleDivClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImages((prev) => [...prev, file]);
    }
  };

  const handleCategoryDelete = async (categoryId) => {
    await dispatch(categoryDelete({ setLoading, categoryId })).unwrap();
    dispatch(fetchDashboardCategories({ setLoading }));
  };

  const handleView = (category) => {
    console.log(category, "category from handleView");
    setViewData(category);
    setIsViewCategoryOpen(true);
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
      {isViewCategoryOpen && (
        <div className="fixed w-screen h-screen bg-black/50 flex items-center justify-center left-0 top-0 z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg flex flex-col items-center justify-center relative z-40">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsViewCategoryOpen(false)}
              />
            </div>
            <h2 className="mb-5 font-semibold text-[16px]">Category Details</h2>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Category Name:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.name}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Category Description:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.description}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Created By:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.createdBy?.email}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Created By Role:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.createdBy?.role}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Total Stock:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.totalStock}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Slug:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">{viewData?.slug}</p>
              </div>
            </div>
            <div className="w-full flex items-center gap-10 mt-5">
              <div className="w-full text-right">
                <h5 className="text-[14px]">Visibility:</h5>
              </div>
              <div className="w-full">
                <p className="text-[14px]">
                  {viewData?.visibility === true ? "True" : "False"}
                </p>
              </div>
            </div>
            <div className="flex justify-end w-full mt-10">
              <button
                onClick={() => setIsViewCategoryOpen(false)}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
      {isAddCategoryOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/60 flex items-center justify-center z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg relative">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsAddCategoryOpen(false)}
              />
            </div>
            <h2 className="text-xl mb-4 font-semibold">Add Category</h2>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <p className="mb-2 font-medium text-[14px]">Name</p>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData?.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none"
                />
              </div>
              <div>
                <p className="mb-2 font-medium text-[14px]">Slug</p>
                <input
                  type="text"
                  placeholder="Slug"
                  value={formData?.slug}
                  onChange={(e) =>
                    setFormData({ ...formData, slug: e.target.value })
                  }
                  className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4">
              <p className="mb-2 font-medium text-[14px]">Description</p>
              <textarea
                type="text"
                placeholder="Description"
                value={formData?.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none w-full"
              />
            </div>
            <div className="mt-5">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                className="hidden"
              />
              <div
                onClick={handleDivClick}
                className="flex flex-col text-black justify-center item-center w-[w-full] h-[186px] rounded-md bg-white cursor-pointer relative border border-gray-500"
              >
                <div className="absolute top-0 left-0 p-3 flex flex-col gap-2">
                  {images?.map((image, index) => (
                    <li key={index} className="text-[14px] list-none">
                      {image?.name}
                    </li>
                  ))}
                </div>
                <button className="border text-blue-600 text-lg font-medium border-gray-300 py-2 self-center w-[100px] rounded-md cursor-pointer">
                  Add File
                </button>
                <p className="text-center mt-2">Or drag and drop files</p>
              </div>
            </div>
            <div className="mt-4">
              <button
                onClick={handleAddSubmit}
                className="px-4 py-2 rounded-md bg-custom-purple text-white text-[14px] inline-block w-auto cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
      {isEditOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/60 flex items-center justify-center z-40">
          <div className="bg-white w-[500px] p-5 rounded-lg relative">
            <div className="absolute top-0 right-0 pt-4 pr-4 text-black">
              <CircleX
                className="cursor-pointer"
                onClick={() => setIsEditOpen(false)}
              />
            </div>
            <h2 className="text-xl mb-4 font-semibold">Edit Category</h2>
            <div className="grid grid-cols-2 gap-5">
              <div>
                <p className="mb-2 font-medium text-[14px]">Name</p>
                <input
                  type="text"
                  placeholder="Name"
                  value={formData?.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none"
                />
              </div>
              <div>
                <p className="mb-2 font-medium text-[14px]">Slug</p>
                <input
                  type="text"
                  placeholder="Slug"
                  value={formData?.slug}
                  onChange={(e) =>
                    setFormData({ ...formData, slug: e.target.value })
                  }
                  className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none"
                />
              </div>
            </div>
            <div className="mt-4">
              <p className="mb-2 font-medium text-[14px]">Description</p>
              <textarea
                type="text"
                placeholder="Description"
                value={formData?.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                className="py-2 px-4 border border-gray-500 rounded-md focus:outline-none w-full"
              />
            </div>
            <div className="mt-2 flex items-center gap-3">
              <input
                type="checkbox"
                checked={formData?.visibility}
                onChange={(e) =>
                  setFormData({ ...formData, visibility: e.target.checked })
                }
              />
              <p>Want to Public?</p>
            </div>
            <div className="mt-4">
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
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full lg:pl-0 pl-4 pr-3 gap-5">
          <div className="flex items-center justify-between bg-custom-purple h-[62px] my-4 rounded-md text-white px-5">
            <h1 className="text-xl font-bold">Dashboard</h1>
            <div className="flex items-center gap-4">
              <button
                className="flex gap-2 items-center h-10 bg-blue-500 rounded-md p-2 cursor-pointer"
                onClick={() => setIsAddCategoryOpen(true)}
              >
                <Image
                  src={Images.Add}
                  alt="BlueSettings"
                  className="w-6 h-6"
                />
                <p className="font-medium">Add Category</p>
              </button>
              <button className="flex gap-2 items-center w-28 h-10 bg-white text-blue-600 rounded-md p-2">
                <Image
                  src={Images.BlueSettings}
                  alt="BlueSettings"
                  className="w-6 h-6"
                />
                <p className="font-medium">Manage</p>
              </button>
            </div>
          </div>
          <div className="w-full flex flex-col gap-5">
            {!categories?.length && !loading ? (
              <div className="flex items-center justify-center h-full w-full text-xl font-semibold">
                You Have No Category Right Now
              </div>
            ) : (
              <div className="grid grid-cols-3 w-full gap-5">
                {categories?.map((category, index) => (
                  <CategoryCard
                    category={category}
                    key={index}
                    handleEditOpen={handleEditOpen}
                    handleCategoryDelete={handleCategoryDelete}
                    handleView={handleView}
                  />
                ))}
              </div>
            )}
            {/* <div className="flex w-full gap-5">
              <div className="sm:w-1/3 w-1/2 sm:hidden block overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category5}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Wedding Clothes
                  </h3>
                  <p className="text-xs md:text-sm">41 items</p>
                </div>
              </div>
              <div className="sm:w-1/3 w-1/2 sm:hidden block overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category8}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
              <div className="sm:w-1/3 w-1/2 sm:block hidden overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category6}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-opacity-50 hover:opacity-10 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
              <div className="sm:w-1/3 w-1/2 sm:block hidden overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category3}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
              <div className="sm:w-1/3 w-1/2 sm:block hidden overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category1}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
            </div> */}
            {/* <div className="flex w-full gap-5">
              <div className="sm:w-1/3 w-1/2 sm:hidden block overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category6}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
              <div className="sm:w-1/3 w-1/2 sm:hidden block overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category3}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
            </div> */}
            {/* <div className="flex w-full gap-5">
              <div className="sm:w-1/3 w-full sm:hidden block overflow-hidden rounded-md relative">
                <div className="relative ">
                  <Image
                    src={Images.Category1}
                    className="h-auto w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
                    alt="Category Image"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50 opacity-0 hover:opacity-50 hover:bg-transparent transition-opacity">
                    <div className="bg-white Mobile-lg:px-5 flex gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold">
                      <Image
                        src={Images.Blue_Edit}
                        className="w-6 h-6"
                        alt=""
                      />
                      <p>Edit</p>
                    </div>
                  </div>
                </div>
                <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
                  <h3 className="text-sm md:text-base lg:text-lg font-semibold">
                    Men Clothes
                  </h3>
                  <p className="text-xs md:text-sm">24 items</p>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Category;
