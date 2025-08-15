"use client";
import { useRef, useState, use, useEffect, act } from "react";
import { Heart, BarChart2, Star, Minus, Plus } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/Footer";
import { useAddToCartPopup } from "@/app/hooks/useAddToCartPopup";
import AddToCartPopup from "@/components/cart/AddToCartPopup";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  isItemAddedInCart,
  removeToCart,
} from "@/store/slices/cartSlice";
import { toggleWishList, isWishListed } from "@/store/slices/wishlistSlice";
import { getSingleProduct } from "@/store/slices/productSlice";
import { addReview } from "@/store/slices/reviewSlice";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import moment from "moment";
import Link from "next/link";

function ProductDetailPage() {
  //   console.log(params.id, "params");
  const params = useParams();
  const productId = params?.id;
  console.log(productId, "productId");
  const product = useSelector((state) => state.product.product);
  console.log(product, "product");
  const [activeTab, setActiveTab] = useState("description");
  const [selectedImage, setSelectedImage] = useState(0);
  const { isOpen, openPopup, closePopup } = useAddToCartPopup();
  const [zoomStyle, setZoomStyle] = useState({});
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [reviewFormData, setReviewFormData] = useState({
    rating: 0,
    comment: "",
  });
  const imageRef = useRef(null);
  const imageContainerRef = useRef(null);
  const dispatch = useDispatch();
  const wishListed = useSelector(isWishListed(productId));
  const cartAdded = useSelector(isItemAddedInCart(productId));
  useEffect(() => {
    dispatch(getSingleProduct({ productId: productId, setLoading }));
  }, []);

  // Example data for the product details
  const productDetails = {
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    stock: "2-3 Days",
    brand: "Acumin",
    code: "ABC-1",
    tags: "Sneakers",
    features: ["100% Brand New", "Contains 1 PCS", "Simple and easy"],
  };

  // Mock thumbnail images
  // const thumbnails = [
  //   product.image,
  //   product.image,
  //   product.image,
  //   product.image,
  // ];

  const handleClick = () => {
    console.log(productId, "productId from handleClick");
    if (cartAdded) {
      dispatch(removeToCart({ productId: productId }));
    } else {
      dispatch(addToCart({ productId: productId, quantity }));
      openPopup();
    }
  };

  const handleWishList = () => {
    console.log(productId, "productId from handleWishList");
    dispatch(toggleWishList({ productId: productId }));
  };

  const handleAddReview = async () => {
    console.log(
      productId,
      reviewFormData,
      "Product ID from add review function"
    );
    if (
      !reviewFormData.comment ||
      !reviewFormData.rating ||
      reviewFormData.rating === 0 ||
      !productId
    ) {
      return toast.error("Fill All Fields!", { duration: 2000 });
    }
    await dispatch(
      addReview({ formData: reviewFormData, setLoading, productId })
    ).unwrap();
    setReviewFormData({
      comment: "",
      rating: 0,
    });
    dispatch(getSingleProduct({ productId: productId, setLoading }));
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  const handleImageZoom = (e) => {
    if (!imageContainerRef.current || !imageRef.current) return;

    const { left, top, width, height } =
      imageContainerRef.current.getBoundingClientRect();
    const x = (e.clientX - left) / width;
    const y = (e.clientY - top) / height;

    // Calculate the transform values
    const transformX = (0.5 - x) * 40; // Adjust the multiplier for more/less movement
    const transformY = (0.5 - y) * 40;

    setZoomStyle({
      transform: `scale(1.5) translate(${transformX}px, ${transformY}px)`,
      transformOrigin: `${x * 100}% ${y * 100}%`,
    });
  };

  const handleResetZoom = () => {
    setZoomStyle({
      transform: "scale(1)",
    });
  };

  const handleRatingClick = (value) => {
    setReviewFormData((prev) => ({
      ...prev,
      rating: value,
    }));
  };

  const [offset, setOffset] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  //   const total = products.length;

  //   useEffect(() => {
  //     const updateVisible = () => {
  //       const w = window.innerWidth;
  //       if (w < 640) setVisibleCount(1);
  //       else if (w < 768) setVisibleCount(2);
  //       else if (w < 1024) setVisibleCount(3);
  //       else if (w < 1280) setVisibleCount(4);
  //       else setVisibleCount(5);
  //       setOffset((off) => Math.min(off, total - visibleCount));
  //     };
  //     updateVisible();
  //     window.addEventListener("resize", updateVisible);
  //     return () => window.removeEventListener("resize", updateVisible);
  //   }, [total, visibleCount]);

  //   const prev = () => setOffset((off) => Math.max(off - 1, 0));
  //   const next = () =>
  //     setOffset((off) => Math.min(off + 1, total - visibleCount));

  return (
    <>
      <Navbar />
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div
              className="border border-gray-200 cursor-pointer rounded-2xl overflow-hidden bg-white p-4 flex items-center justify-center h-[80%]"
              onMouseMove={handleImageZoom}
              onMouseLeave={handleResetZoom}
              ref={imageContainerRef}
            >
              <img
                src={
                  product?.images?.[selectedImage]?.url || "/placeholder.svg"
                }
                alt={product?.name}
                className="max-h-full object-contain transition-transform duration-100 ease-out"
                ref={imageRef}
                style={zoomStyle}
              />
            </div>
            <div className="flex space-x-2 overflow-x-auto">
              {product?.images?.map((thumb, index) => (
                <div
                  key={index}
                  className={`border rounded-md p-2 cursor-pointer w-20 h-20 flex items-center justify-center ${
                    selectedImage === index
                      ? "border-[#6D62FF] border-2"
                      : "border-gray-200"
                  }`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={thumb?.url || "/placeholder.svg"}
                    alt={`Thumbnail ${index + 1}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <h1 className="text-3xl font-semibold">{product?.name}</h1>

            <div className="flex items-center">
              {/* <div className="flex">{renderStars(product?.rating || 0)}</div> */}
              <span className="text-sm text-gray-500">
                {product?.reviews?.length} reviews
              </span>
            </div>

            <div className="text-base text-green-600">
              <span className="font-medium text-gray-600">Stock:</span>{" "}
              {product?.stock}
            </div>

            <p className="text-gray-600 text-base">{product?.description}</p>

            <div className="text-3xl font-medium text-rose-500">
              ${product?.price}
            </div>

            <div className="space-y-4">
              {/* <div>
                <h3 className="text-base font-medium mb-2">
                  Available Options:
                </h3>
                <div className="mb-4">
                  <label className="text-sm text-gray-800 block mb-2">
                    Color
                  </label>
                  <select className="border border-gray-300 rounded-md p-2 w-1/2 outline-none hover:border-gray-500 transition-all focus:bg-[#E9E9E9] cursor-pointer">
                    <option>-- Please Select --</option>
                    <option>Black</option>
                    <option>White</option>
                    <option>Blue</option>
                  </select>
                </div>
              </div> */}

              <div>
                <label className="text-sm text-gray-600 block mb-1">
                  Quantity:
                </label>
                <div className="flex items-center">
                  <button
                    onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
                    className="border bg-[#F9F9F9] cursor-pointer border-gray-200 rounded-l-md p-3"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={quantity}
                    readOnly
                    className="border-t border-b border-gray-200 outline-none p-2 w-16 text-center"
                  />
                  <button
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="border mr-2 bg-[#F9F9F9] cursor-pointer border-gray-200 rounded-r-md p-3"
                  >
                    <Plus className="w-4 h-4" />
                  </button>

                  <div className="flex gap-2">
                    <button
                      onClick={handleClick}
                      className="bg-[#6D62FF] hover:bg-[#6b64cf] transition-all  text-white px-6 py-2 rounded-full text-sm cursor-pointer"
                    >
                      {cartAdded ? "REMOVE FROM CART" : "ADD TO CART"}
                    </button>
                    {/* <Link href={'/Checkout'}>
                      <button className="border-[#6D62FF] border hover:bg-[#6b64cf] transition-all hover:text-white text-[#6D62FF] px-6 py-[10px] rounded-full text-sm cursor-pointer">
                        BUY NOW
                      </button>
                    </Link> */}
                  </div>
                </div>

                <div className="flex gap-4 space-x-4 justify-start items-center text-sm mt-4">
                  <button
                    onClick={handleWishList}
                    className={`flex items-center transition-all duration-200 cursor-pointer
                      ${
                        wishListed
                          ? "text-[#6D62FF]"
                          : "text-gray-600 hover:text-gray-900"
                      }
                    `}
                  >
                    <Heart
                      className={`w-4 h-4 mr-1 transition-all duration-200 ${
                        wishListed ? "fill-[#6D62FF] text-[#6D62FF]" : ""
                      }`}
                    />
                    {wishListed ? "Remove from Wishlist" : "Add to Wishlist"}
                  </button>
                  {/* <button className="flex items-center text-gray-600 hover:text-gray-900">
                    <BarChart2 className="w-4 h-4 mr-1" />
                    Add to compare
                  </button> */}
                </div>
              </div>
            </div>

            <div className="border-t border-gray-300 text-gray-600 pt-4 space-y-2 text-sm">
              <div>
                <span className="font-semimedium text-black">Brand:</span>{" "}
                {product?.brand}
              </div>
              {/* <div>
                <span className="font-semimedium text-black">
                  Product Code:
                </span>{" "}
                {productDetails.code}
              </div> */}
              <div className="flex items-center gap-2">
                <span className="font-semimedium text-black">Tags:</span>{" "}
                <div className="flex items-center gap-2">
                  {product?.tags?.map((tag, index) => (
                    <span key={index} className="uppercase text-[11px]">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-12 border border-gray-300 rounded-3xl p-10">
          <div className="border-b border-gray-300 flex items-center justify-center">
            <button
              className={`px-4 py-2 text-xl hover:border-b-2 hover:border-[#6D62FF] cursor-pointer font-medium ${
                activeTab === "description"
                  ? "border-b-2 border-[#6D62FF] "
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("description")}
            >
              Description
            </button>
            <button
              className={`px-4 py-2 text-xl cursor-pointer hover:border-b-2 hover:border-[#6D62FF] font-medium ${
                activeTab === "reviews"
                  ? "border-b-2 border-[#6D62FF] "
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("reviews")}
            >
              Reviews ({product?.reviews?.length})
            </button>
            <button
              className={`px-4 py-2 text-xl cursor-pointer hover:border-b-2 hover:border-[#6D62FF] font-medium ${
                activeTab === "shipping"
                  ? "border-b-2 border-[#6D62FF] "
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("shipping")}
            >
              Shipping Methods
            </button>
          </div>

          <div className="py-6">
            {activeTab === "description" && (
              <div className="space-y-4">
                <h3 className="font-semibold text-xl">Product Description</h3>
                <p className="text-gray-600 text-sm">{product?.description}</p>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                  {productDetails.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                </ul>
                <p className="text-gray-600 text-sm">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse
                  cillum dolore eu fugiat nulla pariatur. Excepteur sint
                  occaecat cupidatat non proident, sunt in culpa qui officia
                  deserunt mollit anim id est laborum.
                </p>
              </div>
            )}
            {activeTab === "reviews" && (
              <div>
                <div className="space-y-4">
                  {/* Review items */}
                  {!product?.reviews?.length && (
                    <div className="text-gray-800 font-medium flex justify-center mt-7">
                      No Review Found Related to this Product!
                    </div>
                  )}
                  {product?.reviews?.map((review, index) => {
                    return (
                      <div key={index} className="border-b border-gray-200">
                        <div className="grid grid-cols-1 md:grid-cols-3">
                          <div className="col-span-2 p-4 space-y-2">
                            <p className="font-medium">{review?.user?.name}</p>
                            <p className="text-sm text-gray-600 mt-2">
                              {review?.comment}
                            </p>
                            <div className="flex mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-4 h-4 ${
                                    star <= review.rating
                                      ? "fill-orange-300 text-orange-300"
                                      : "fill-gray-300 text-gray-300"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="p-4 text-right">
                            <p className="text-gray-500 text-sm">
                              {moment(review?.createdAt).format("DD MMM YYYY")}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Write a review form */}
                  <div className="mt-8">
                    <h3 className="font-medium text-lg mb-4">Write a review</h3>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          Review
                        </label>
                        <textarea
                          className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-gray-400 resize-none scrollbar-hide"
                          rows={3}
                          onChange={(e) =>
                            setReviewFormData((prev) => ({
                              ...prev,
                              comment: e.target.value,
                            }))
                          }
                        ></textarea>
                      </div>

                      <div>
                        <label className="block text-sm text-gray-600 mb-2">
                          Rating
                        </label>
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              size={28}
                              className={`cursor-pointer transition-colors ${
                                star <= reviewFormData.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              }`}
                              onClick={() => handleRatingClick(star)}
                            />
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          className="bg-black text-white px-6 py-2 rounded cursor-pointer"
                          onClick={handleAddReview}
                        >
                          CONTINUE
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div>
                <h2 className=" mb-4 text-2xl font-semibold ">Return Policy</h2>
                <p className="text-sm text-gray-600 space-y-2 mb-5 leading-[23px]">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Error
                  commodi laboriosam, quo dolorum maiores quod fugit quaerat
                  eius dolor, blanditiis dicta exercitationem beatae tempore
                  explicabo distinctio dignissimos pariatur. Totam, sed! Ab et
                  ex adipisci delectus consequatur, culpa quidem mollitia
                  placeat eos enim. Ipsa earum maxime atque? Ad voluptatem, non
                  neque ut nulla tempora incidunt debitis, sit atque ab dolorum
                  quae. <br />
                  Architecto consequuntur quas cum magni saepe? Qui perspiciatis
                  optio sequi error nihil harum accusamus unde maiores.
                  Asperiores ex sit nam, molestias neque, aspernatur et repellat
                  deserunt eos nobis totam earum. Non reprehenderit, molestias
                  libero et illo dolorum dolorem delectus autem voluptate
                  officia vel vero temporibus maxime quos. Libero recusandae
                  quae quis odio dolores nobis reiciendis, veniam, voluptates
                  ipsa repudiandae non! Vero et, adipisci repellat ex explicabo
                  odio laboriosam quia ratione qui, quam tenetur velit dolorem
                  sint aperiam voluptatum laudantium ab ducimus neque fugit.
                  Illum architecto, rerum officia odio rem dolorem? Accusantium
                  illo architecto praesentium, a deleniti ipsum non officia
                  adipisci maiores quaerat, nihil ex fugiat soluta voluptatibus
                  laborum iusto recusandae aperiam, iure saepe. Non aut
                  cupiditate, ipsum quaerat laboriosam voluptatibus! Animi nisi
                  consequuntur iure perspiciatis neque, obcaecati, adipisci a
                  sequi modi, optio dicta. Recusandae, aperiam dignissimos.
                  Reprehenderit modi facilis quibusdam, nobis nesciunt quae
                  repudiandae, accusamus exercitationem eveniet laborum, aperiam
                  odio. Possimus voluptate cupiditate deleniti quod esse! Eaque
                  fugiat odit minima ipsam omnis inventore, eius ducimus.
                  Ratione, quia. Eos dolorem facere, quidem suscipit
                  necessitatibus labore nemo non, molestias quis laboriosam
                  esse. Omnis quasi excepturi laudantium ad aperiam praesentium
                  dolorem, voluptatum nobis totam optio inventore fuga voluptas.
                  Tempore, id alias harum iste fugiat assumenda nisi laborum
                  fugit, reiciendis ab sint dicta culpa? Explicabo reiciendis
                  voluptatem, veritatis laudantium eaque neque, nisi odit
                  reprehenderit deserunt architecto, vitae delectus inventore.
                  Nesciunt, quis aliquid tempore aperiam adipisci non. Earum
                  itaque facilis a eos optio repudiandae dignissimos.
                </p>
                <h3 className=" mb-4 text-2xl font-semibold">
                  Shipping Information
                </h3>
                <ul className="list-disc pl-5 text-sm text-gray-600 space-y-2">
                  <li>Free shipping on orders over $100</li>
                  <li>Standard shipping: 3-5 business days</li>
                  <li>Express shipping: 1-2 business days</li>
                  <li>International shipping available to select countries</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
      {/* <div className="flex w-full gap-4 sm:flex-row flex-col justify-between max-w-[1300px] mx-auto mt-10">
        <h1 className="text-4xl font-semibold">Related Products</h1>
      </div> */}
      {/* <div className="relative w-full overflow-hidden max-w-[1300px] mx-auto  mb-10">
        <button
          onClick={prev}
          disabled={offset === 0}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white flex justify-center items-center flex-shrink-0 h-[40px] w-[40px] hover:bg-[#6D62FF] hover:text-white text-black` rounded-full shadow-md disabled:opacity-50 z-10"
        >
          <ChevronLeft className="cursor-pointer" />
        </button>
        <button
          onClick={next}
          disabled={offset >= total - visibleCount}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white flex justify-center items-center flex-shrink-0 h-[40px] w-[40px] hover:bg-[#6D62FF] hover:text-white text-black` rounded-full shadow-md disabled:opacity-50 z-10"
        >
          <ChevronRight className="cursor-pointer" />
        </button>

        {/* <div
          className="flex transition-transform duration-300"
          style={{
            transform: `translateX(-${(100 / visibleCount) * offset}%)`,
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              className="group relative flex-shrink-0 p-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5"
            >
              <div className="bg-white rounded-xl hover:shadow-[0px_5px_15px_rgba(0,0,0,0.35)] overflow-hidden">
                {/* Image Container 
                <Link href={`/product/${p.slug}`}>
                  <div className="relative overflow-hidden m-2">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="block mx-auto h-ful w-full object-contain z-50 relative"
                    />

                    {/* Overlay slides in from LEFT 
                    <div className="absolute inset-0 bg-gray-300 bg-opacity-80 mix-blend-multiply z-50 rounded-xl transform translate-x-full transition-transform duration-300 group-hover:translate-x-0"></div>

                    {/* Icons aligned right 
                    <div className="absolute inset-y-0 right-3 top-[-20px] flex flex-col z-50 items-center justify-center space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer">
                        <FiShoppingCart size={16} />
                      </button>
                      <button className="p-2 rounded-full bg-white shadow transition-colors hover:text-white text-black hover:bg-[#6D62FF] cursor-pointer">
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
                </Link>
                <div className="p-4 transition-transform duration-300">
                  <h3 className="text-center text-base font-medium">
                    {p.name}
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
                    ${p.price.toFixed(2)}{" "}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div> 
      </div> */}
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
      <AddToCartPopup isOpen={isOpen} onClose={closePopup} product={product} />
      <Footer />
    </>
  );
}

export default ProductDetailPage;
