"use client";
import { FiChevronRight } from "react-icons/fi";
import { categories, brands } from "@/components/data/Home/Brands"
import '@/app/globals.css'

export default function CategoryGrid() {
  return (
    <div className="flex flex-col w-full max-w-[1300px] mx-auto gap-7 mt-10">
    <h1 className="text-3xl font-bold">Shop By Brands & Categories</h1>
    <div className="bg-white flex flex-col gap-5 rounded-xl shadow-sm">
     <div className="w-full px-10 py-3 flex items-center justify-between">
      <span className="font-bold text-lg text-black whitespace-nowrap mr-4">Brands:</span>
      <div className="flex-1 flex gap-6 items-center overflow-x-auto scrollbar-hide">
        {brands.map((brand, index) => (
          <div key={index} className="flex-shrink-0">
            <img
              src="https://opencart4.magentech.com/themes/so_xtore/image/cache/catalog/brand/brand2-300x200.jpg"
              alt={brand.alt}
              width={80}
              height={100}
              className="object-contain opacity-70 hover:opacity-100 transition-all cursor-pointer"
            />
          </div>
        ))}
      </div>
      <a href="#" className="text-sm underline text-black whitespace-nowrap ml-4">
        + See More Brands
      </a>
    </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-white overflow-hidden border-l border- border-r border-gray-200 relative group"
          >
            <div className="h-[110px] w-full relative">
              <img
                // src={cat.image}
                src="https://opencart4.magentech.com/themes/so_xtore/image/cache/catalog/demo/category/Categories_1-325x110.jpg"
                alt={cat.title}
                // fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm text-gray-900 mb-2">
                {cat.title}
              </h3>
              <ul className="space-y-1">
                {cat.links.map((link, i) => (
                  <li
                    key={i}
                    className="text-sm text-gray-600 hover:text-[#6D62FF] cursor-pointer transition-colors"
                  >
                    {link}
                  </li>
                ))}
              </ul>
            </div>
            <button className="absolute top-[50%] right-2 -translate-y-1/2 w-8 h-8 bg-white shadow-md rounded-full flex items-center justify-center text-gray-600 group-hover:bg-[#6D62FF] group-hover:text-white transition-colors">
              <FiChevronRight size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}
