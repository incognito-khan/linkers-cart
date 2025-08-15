'use client';
import React from "react";
import Images from "@/assets/Requirements/Requirements";
import Image from "next/image";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CategoryCard({
  category,
  handleEditOpen,
  handleCategoryDelete,
  handleView,
}) {
  const router = useRouter();
  return (
    <div className="w-full sm:block hidden overflow-hidden rounded-md relative">
      <div className="relative ">
        <img
          src={category?.images?.[0]?.url}
          className="h-[200px] w-full object-cover aspect-[4/3] md:aspect-[4/3] lg:aspect-auto"
          alt="Category Image"
        />
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black bg-opacity-50 opacity-0 hover:opacity-50 transition-opacity">
          <div
            className="bg-white Mobile-lg:px-5 flex items-center gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold"
            onClick={() => {
              handleEditOpen(category);
            }}
          >
            <Image src={Images?.Blue_Edit} className="w-6 h-6" alt="" />
            <p>Edit</p>
          </div>
          <div
            className="bg-white Mobile-lg:px-5 flex items-center gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold"
            onClick={() => {
              // handleView(category);
              router.push(
                `/admin-dashboard/categories/category-details/${category?.id}`
              );
            }}
          >
            <Eye />
            <p>View</p>
          </div>
          <div
            className="bg-white Mobile-lg:px-5 flex items-center gap-3 text-blue-500 cursor-pointer Mobile-lg:p-3 py-2 px-2 rounded-md font-semibold"
            onClick={() => {
              handleCategoryDelete(category?.id);
            }}
          >
            <Image src={Images?.Blue_Delete} className="w-6 h-6" alt="" />
            <p>Delete</p>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-7 py-3 text-white rounded-b-md flex flex-col gap-1 bg-custom-purple">
        <h3 className="text-sm md:text-base lg:text-lg font-semibold">
          {category?.name}
        </h3>
        <p className="text-xs md:text-sm">
          {category?.totalStock || 0} items in stock
        </p>
      </div>
    </div>
  );
}
