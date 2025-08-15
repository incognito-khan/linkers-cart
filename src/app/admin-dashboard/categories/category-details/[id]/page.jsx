"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Eye, EyeOff, Calendar, User } from "lucide-react";
import ProductCard from "@/components/ProductCard/ProductCard";
import { useRouter, useParams } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { getCategoryByIdWithProducts } from "@/store/slices/categorySlice";

export default function CategoryDetailsPage() {
  const category = useSelector((state) => state.category.category);
  console.log(category, "category from id page");
  const params = useParams();
  const { id } = params;
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const dispatch = useDispatch();

  const gettingCategoryData = async () => {
    await dispatch(
      getCategoryByIdWithProducts({ setLoading, categoryId: id })
    ).unwrap();
  };

  useEffect(() => {
    gettingCategoryData();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {loading && (
        <div className="fixed top-0 left-0 w-screen h-screen bg-black/50 flex items-center justify-center z-50">
          <div className="flex flex-col items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-3 border-blue-600 mb-4"></div>
            <p className="text-gray-600 text-lg"></p>
          </div>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation */}
        <div className="mb-6">
          <div
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors duration-200 cursor-pointer"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Categories
          </div>
        </div>

        {/* Private Category Notice */}
        {!category?.visibility && (
          <div className="mb-6 bg-amber-50 border border-amber-200 rounded-lg p-4">
            <div className="flex items-center gap-2 text-amber-800">
              <EyeOff className="h-5 w-5" />
              <span className="font-medium">Private Category</span>
              <span className="text-sm">
                This category is not publicly visible
              </span>
            </div>
          </div>
        )}

        {/* Category Details Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="grid lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Category Image */}
            <div className="relative">
              <img
                src={category?.images?.[0]?.url}
                alt={category?.name}
                className="w-full h-64 lg:h-80 object-cover rounded-lg"
                priority
              />
            </div>

            {/* Category Information */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900">
                    {category?.name}
                  </h1>
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      category?.visibility
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {category?.visibility ? (
                      <Eye className="h-3 w-3" />
                    ) : (
                      <EyeOff className="h-3 w-3" />
                    )}
                    {category?.visibility ? "Public" : "Private"}
                  </span>
                </div>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {category?.description}
                </p>
              </div>

              {/* Metadata */}
              <div className="space-y-3 pt-4 border-t border-gray-100">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Calendar className="h-4 w-4" />
                  <span>Created on {formatDate(category?.createdAt)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <User className="h-4 w-4" />
                  <span>Created by {category?.createdBy?.name}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span className="font-medium">Slug:</span>
                  <code className="bg-gray-100 px-2 py-1 rounded text-xs">
                    {category?.slug}
                  </code>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 lg:p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Products in {category?.name}
              </h2>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                {category?.Product?.length}{" "}
                {category?.Product?.length === 1 ? "Product" : "Products"}
              </span>
            </div>

            {/* Products Grid or Empty Message */}
            {category?.Product?.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category?.Product?.map((product) => (
                  <ProductCard key={product?.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No product found in this category.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
