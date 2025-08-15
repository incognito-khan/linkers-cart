"use client";
import React, { useState, useRef, useEffect } from "react";
import Images from "@/assets/Requirements/Requirements";
import Navbar from "@/components/admin-dashboard/navbar/navbar";
import Sidebar from "@/components/admin-dashboard/sidebar/sidebar";
import Image from "next/image";
import { editProduct, getSingleProduct } from "@/store/slices/productSlice";
import { fetchAllCategories } from "@/store/slices/categorySlice";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "@/components/Spinner/Spinner";
import { toast } from "react-hot-toast";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";

// const categories = ["Women", "Men", "T-Shirt", "Hoodie", "Dress"];

function EditProduct() {
  const categories = useSelector((state) => state.category.categories);
  const product = useSelector((state) => state.product.product);
  console.log(product, "product from store");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    images: [],
    price: null,
    discountPrice: null,
    tags: [],
    metaTitle: "",
    metaDescription: "",
    shippingWeight: null,
    shippingDetails: "",
    category: "",
    digitalProduct: false,
    stock: null,
    brand: "",
  });
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [newImages, setNewImages] = useState([]);
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  console.log(id, "id from search params");

  useEffect(() => {
    dispatch(fetchAllCategories({ setLoading, limit: 5 }));
  }, []);

  useEffect(() => {
    dispatch(getSingleProduct({ setLoading, productId: id }));
    setFormData({
      name: product?.name || "",
      description: product?.description || "",
      images: product?.images || [],
      price: product?.price || null,
      discountPrice: product?.discountPrice || null,
      tags: product?.tags || [],
      metaTitle: product?.metaTitle || "",
      metaDescription: product?.metaDescription || "",
      shippingWeight: product?.shippingWeight || null,
      shippingDetails: product?.shippingDetails || "",
      category: product?.categoryId || "",
      digitalProduct: product?.digitalProduct || false,
      stock: product?.stock || null,
      brand: product?.brand || "",
    });
    setImages(product?.images || []);
  }, []);

  const handleDivClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImages((prev) => [...prev, file]);
    }
  };

  const handleRemoveImage = (index) => {
    const combined = [...images, ...newImages];
    const isExistingImage = index < images.length;

    if (isExistingImage) {
      setImages((prev) => prev.filter((_, i) => i !== index));
    } else {
      const newIndex = index - images.length;
      setNewImages((prev) => prev.filter((_, i) => i !== newIndex));
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const [isChecked, setIsChecked] = useState(false);

  const handleToggle = () => {
    setIsChecked(!isChecked);
  };

  const sizes = ["S", "M", "L", "XL"];
  const [selectedSizes, setSelectedSizes] = useState([]);

  const toggleSize = (size) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const addTag = (e) => {
    if (e.key === "Enter" && tagInput.trim() !== "") {
      e.preventDefault();
      if (!formData.tags.includes(tagInput.trim())) {
        setFormData((prev) => ({
          ...prev,
          tags: [...prev.tags, tagInput.trim()],
        }));
      }
      setTagInput(""); // clear input
    }
  };

  const removeTag = (tagToRemove) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }));
  };

  const handleChange = (e) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allImages = [...images, ...newImages];

    const payload = {
      ...formData,
      images: allImages,
      price: parseFloat(formData.price),
      discountPrice: formData.discountPrice
        ? parseFloat(formData.discountPrice)
        : 0,
      stock: parseFloat(formData.stock),
      shippingWeight: parseFloat(formData.shippingWeight),
      categoryId: formData.category,
    };

    console.log(payload, "payload");

    if (
      !payload.name ||
      payload.name.length < 3 ||
      !payload.price ||
      payload.price === 0 ||
      !payload.description ||
      payload.description.length < 10 ||
      !payload.images ||
      payload.images.length < 1 ||
      !payload.price ||
      payload.price === 0 ||
      payload.price === null ||
      !payload.discountPrice ||
      payload.discountPrice === 0 ||
      payload.discountPrice === null ||
      !payload.stock ||
      payload.stock === 0 ||
      payload.stock === null ||
      !payload.brand ||
      payload.brand.length < 3 ||
      !payload.category ||
      payload.category.length < 3 ||
      !payload.metaTitle ||
      payload.metaTitle.length < 3 ||
      !payload.metaDescription ||
      payload.metaDescription.length < 10 ||
      !payload.shippingDetails ||
      payload.shippingDetails.length < 10 ||
      !payload.shippingWeight ||
      payload.shippingWeight === 0 ||
      payload.shippingWeight === null ||
      !payload.tags ||
      payload.tags.length < 1
    ) {
      return toast.error("Please fill all fields correctly");
    }

    console.log(payload);

    await dispatch(
      editProduct({ setLoading, formData: payload, productId: id })
    ).unwrap();
    setImages([]);
    setNewImages([]);
    setFormData({
      name: "",
      description: "",
      images: [],
      price: null,
      discountPrice: null,
      tags: [],
      metaTitle: "",
      metaDescription: "",
      shippingWeight: null,
      shippingDetails: "",
      category: "",
      digitalProduct: false,
      stock: null,
      brand: "",
    });
    router.push("/admin-dashboard/products");
  };

  const handleCategoryChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      category: e.target.value,
    }));
  };

  const handleCheckboxToggle = () => {
    setFormData((prev) => ({
      ...prev,
      digitalProduct: !prev.digitalProduct,
    }));
  };

  useEffect(() => {
    console.log(formData, "formData from useEffect");
  }, [formData]);

  return (
    <div className="w-full text-white relative">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <Navbar toggleSidebar={toggleSidebar} />
      <div className="flex gap-9 w-full">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="flex flex-col lg:ml-0 ml-[-290px] w-full pr-3 lg:pl-0 pl-4 gap-5">
          <div className="flex items-center sm:w-full w-full justify-between bg-custom-purple h-[80px] my-4 rounded-md text-white px-5">
            <div className="flex flex-col gap-2">
              <div className="flex items-center cursor-pointer">
                <Image
                  src={Images.ArrowLeft}
                  className="w-6 h-6"
                  alt=""
                  onClick={() => router.push("/admin-dashboard/products")}
                />
                <span
                  className="text-gray-300 sm:text-base text-sm"
                  onClick={() => router.push("/admin-dashboard/products")}
                >
                  Back
                </span>
              </div>
              <h1 className="sm:text-xl sm:font-bold font-semibold text-md ">
                Edit Product
              </h1>
            </div>
            <div className="flex gap-2 item">
              <button
                className="gap-2 items-center h-10 Mobile-lg:text-base Mobile-sm:text-sm  bg-white text-blue-600 rounded-md p-2 Mobile-lg:w-[80px] cursor-pointer"
                onClick={() => router.push("/admin-dashboard/products")}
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
          <div className="flex gap-10">
            <div className="bg-custom-purple flex flex-col w-full Mobile-md:w-[202%] sm:w-11/12 p-7 rounded-md xl:h-[1490px]">
              <div className="flex flex-col gap-5 border-b border-white pb-16">
                <h1 className="text-xl font-semibold">Information</h1>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Summer">Product Name</label>
                  <input
                    type="text"
                    id="Summer"
                    className="p-3 text-black outline-none rounded-md bg-white"
                    placeholder="Summer T-Shirt"
                    name="name"
                    onChange={handleChange}
                    value={formData.name}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="Summer">Product Description</label>
                  <textarea
                    className="p-3 outline-none bg-white rounded-md text-black resize-none "
                    placeholder="Product Description"
                    name="description"
                    onChange={handleChange}
                    value={formData.description}
                  />
                </div>
              </div>
              <div className="flex flex-col gap-5 mt-5 border-b border-white pb-16">
                <h1 className="text-xl font-semibold">Images</h1>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  className="hidden"
                />
                <div
                  onClick={handleDivClick}
                  className="flex flex-col text-black justify-center item-center w-[w-full] h-[186px] rounded-md bg-white cursor-pointer relative"
                >
                  <div className="absolute top-0 left-0 p-3 flex flex-col gap-2 z-0">
                    <div className="flex items-center">
                      {[...images, ...newImages]?.map((image, index) => (
                        <div className="relative w-[50px] overflow-hidden">
                          <img
                            key={index}
                            src={
                              image instanceof File
                                ? URL.createObjectURL(image)
                                : image?.url || image
                            }
                            alt=""
                            className="rounded-md"
                          />
                          <button
                            className="absolute top-0 right-[2px] cursor-pointer z-20"
                            onClick={() => handleRemoveImage(index)}
                          >
                            <X className="w-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button className="border text-blue-600 text-lg font-medium border-gray-300 py-2 self-center w-[100px] rounded-md cursor-pointer">
                    Add File
                  </button>
                  <p className="text-center mt-2">Or drag and drop files</p>
                </div>
              </div>
              <div className="flex flex-col gap-5 mt-5 border-b border-white pb-12 w-full">
                <h1 className="text-xl font-semibold">Price</h1>
                <div className="flex gap-5">
                  <div className="flex flex-col w-2/4 gap-2">
                    <label htmlFor="price">Product Price</label>
                    <input
                      type="text"
                      id="price"
                      className="w-full p-2 rounded-md"
                      placeholder="Enter your Price"
                      name="price"
                      onChange={handleChange}
                      value={formData?.price}
                    />
                  </div>
                  <div className="flex flex-col w-2/4 gap-2">
                    <label htmlFor="price">Discount price</label>
                    <input
                      type="text"
                      id="price"
                      className="w-full p-2 rounded-md"
                      placeholder="Price at Discount"
                      name="discountPrice"
                      onChange={handleChange}
                      value={formData.discountPrice}
                    />
                  </div>
                </div>
                <div className="flex items-center">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                  <span className="ml-3 text-white text-base">
                    Add tax for this product
                  </span>
                </div>
              </div>
              <div className="flex flex-col gap-5 mt-5 border-b border-white pb-12 w-full">
                <h1 className="text-xl font-semibold">Different Options</h1>
                <div className="flex items-center">
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={isChecked}
                      onChange={handleToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                  <span className="ml-3 text-white text-base ">
                    This product has multiple options
                  </span>
                </div>
                <h1 className="text-lg font-semibold mt-3">Option 1</h1>
                {/* <div className="flex Mobile-sm:flex-col xl:flex-row item-center w-full gap-4">
                  <div className="flex flex-col Mobile-sm:w-full xl:w-2/4">
                    <label className="text-white text-sm mb-2">Size</label>
                    <select className="border h-[46px] cursor-pointer border-gray-300 rounded-md text-base px-3 py-2  bg-white text-gray-700 outline-none focus:ring-2 focus:ring-blue-500 w-full">
                      <option value="Size" selected hidden>
                        Size
                      </option>
                    </select>
                  </div>
                  <div className="sm:flex flex-col hidden sm:w-full xl:w-2/4">
                    <label className="text-white text-sm mb-2">Value</label>
                    <div className="flex items-center border border-gray-300 rounded-md bg-white px-2 py-1 w-full flex-shrink">
                      <div className="flex space-x-2">
                        {sizes.map((size) => (
                          <button
                            key={size}
                            onClick={() => toggleSize(size)}
                            className={`px-4 py-2 rounded-md text-sm text-white font-semibold ${
                              selectedSizes.includes(size)
                                ? "bg-custom-purple"
                                : "bg-gray-300"
                            }`}
                          >
                            {size}
                            <span className="ml-2 cursor-pointer">&times;</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="sm:hidden flex-col gap-2 flex">
                    <label htmlFor="s">Value</label>
                    <select
                      id="s"
                      className="p-3 rounded-md focus:ring-2 focus:ring-blue-500 outline-none text-black"
                    >
                      <option value="S">S</option>
                      <option value="M">M</option>
                      <option value="L">L</option>
                      <option value="XL">XL</option>
                    </select>
                  </div>
                </div> */}
                <div className="flex flex-col gap-5 mt-2 w-full">
                  <div className="flex gap-3 w-full">
                    <div className="flex flex-col gap-2 w-2/4">
                      <label htmlFor="">Stock</label>
                      <input
                        type="text"
                        className="p-2 rounded-md w-full"
                        placeholder="Enter Stock"
                        name="stock"
                        onChange={handleChange}
                        value={formData.stock}
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-2/4">
                      <label htmlFor="">Brand</label>
                      <input
                        type="text"
                        className="p-2 rounded-md w-full"
                        placeholder="Enter Brand"
                        name="brand"
                        onChange={handleChange}
                        value={formData.brand}
                      />
                    </div>
                  </div>
                  <div className="md:w-[270px] sm:w-[170px] sm:hidden mt-3 rounded-md h-[292px] flex gap-5 flex-col">
                    <h1 className="text-lg font-semibold">SEO Settings</h1>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="T">Title</label>
                      <input
                        type="text"
                        className="p-2 rounded-md "
                        id="T"
                        name="metaTitle"
                        onChange={handleChange}
                        value={formData.metaTitle}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label htmlFor="D">Description</label>
                      <textarea
                        className="p-2 rounded-md resize-none"
                        name="metaDescription"
                        onChange={handleChange}
                        value={formData.metaDescription}
                      ></textarea>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 mt-5 w-full">
                <h1 className="text-xl font-semibold">Shipping</h1>
                <div className="flex gap-3 w-full">
                  <div className="flex flex-col gap-2 w-2/4">
                    <label htmlFor="">Weight</label>
                    <input
                      type="text"
                      className="p-2 rounded-md w-full"
                      placeholder="Enter Weight"
                      name="shippingWeight"
                      onChange={handleChange}
                      value={formData.shippingWeight}
                    />
                  </div>
                  <div className="flex flex-col gap-2 w-2/4">
                    <label htmlFor="">Shpping Details</label>
                    <input
                      type="text"
                      className="p-2 rounded-md w-full"
                      placeholder="Enter Shpping Details"
                      name="shippingDetails"
                      onChange={handleChange}
                      value={formData.shippingDetails}
                    />
                  </div>
                </div>
                <div className="flex">
                  <label className="relative inline-flex cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={formData.digitalProduct}
                      onChange={handleCheckboxToggle}
                    />
                    <div
                      className="w-11 h-6 bg-gray-200 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-5 
                                            peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white 
                                             after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"
                    ></div>
                  </label>
                  <span className="ml-3 text-white text-base">
                    This is digital item
                  </span>
                </div>
                <div className="md:w-[270px] sm:w-[170px] sm:hidden mt-3 rounded-md h-[292px] flex gap-5 flex-col">
                  <h1 className="text-lg font-semibold">SEO Settings</h1>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="T">Title</label>
                    <input
                      type="text"
                      className="p-2 rounded-md "
                      id="T"
                      name="metaTitle"
                      onChange={handleChange}
                      value={formData.metaTitle}
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="D">Description</label>
                    <textarea
                      className="p-2 rounded-md resize-none"
                      name="metaDescription"
                      onChange={handleChange}
                      value={formData.metaDescription}
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-md flex-col gap-8 sm:flex hidden">
              <div className="md:w-[270px] sm:w-[170px] rounded-md h-[316px] p-5 bg-custom-purple flex flex-col gap-7">
                <h1 className="text-xl font-semibold">Categories</h1>
                <div className="flex flex-col gap-3">
                  {categories?.map((cat) => (
                    <div key={cat?.id} className="flex gap-3">
                      <input
                        type="radio"
                        id={cat?.id}
                        name="category"
                        value={cat?.id}
                        checked={formData.category === cat?.id}
                        onChange={handleCategoryChange}
                      />
                      <label htmlFor={cat?.name}>{cat?.name}</label>
                    </div>
                  ))}
                </div>
                <div className="text-blue-600 cursor-pointer">Create New</div>
              </div>
              <div className="md:w-[270px] sm:w-[170px] rounded-md md:h-[252px] p-5 bg-custom-purple flex flex-col gap-7">
                <h1 className="text-xl font-semibold">Tags</h1>
                <div className="flex flex-col gap-1">
                  <label htmlFor="tag">Add Tags</label>
                  <input
                    type="text"
                    placeholder="Enter Tag Name"
                    id="Tag"
                    className="p-2 rounded-md"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={addTag}
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.tags.map((tag) => (
                      <div
                        key={tag}
                        className="flex items-center bg-gray-200 text-gray-600 px-3 py-1 rounded-lg text-sm"
                      >
                        <span>{tag}</span>
                        <button
                          className="ml-2 text-gray-400 hover:text-gray-600"
                          onClick={() => removeTag(tag)}
                        >
                          &#x2715;
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="md:w-[270px] sm:w-[170px] rounded-md h-[292px] p-5 bg-custom-purple flex gap-5 flex-col">
                <h1 className="text-lg font-semibold">SEO Settings</h1>
                <div className="flex flex-col gap-2">
                  <label htmlFor="T">Title</label>
                  <input
                    type="text"
                    className="p-2 rounded-md "
                    id="T"
                    name="metaTitle"
                    onChange={handleChange}
                    value={formData.metaTitle}
                    placeholder="Meta Title"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="D">Description</label>
                  <textarea
                    className="p-2 rounded-md resize-none"
                    name="metaDescription"
                    onChange={handleChange}
                    value={formData.metaDescription}
                    placeholder="Meta Description"
                  ></textarea>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditProduct;
