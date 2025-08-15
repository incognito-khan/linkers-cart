"use client";

import { useState, useEffect } from "react";
import {
  IoSearchOutline,
  IoChevronUpOutline,
  IoChevronDownOutline,
} from "react-icons/io5";
import { Range } from "react-range";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export default function SidebarFilter({
  search,
  setSearch,
  handleSearch,
  categories,
}) {
  console.log(categories, "categories");
  const [openSections, setOpenSections] = useState({
    subCategory: true,
    manufacturer: true,
    color: true,
    size: true,
    price: true,
  });
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [currentCat, setCurrentCat] = useState(null);
  const searchKey = searchParams.toString();

  useEffect(() => {
    setCurrentCat(searchParams.get("cat"));
  }, [searchKey]);

  const handleCategoryChange = (catName) => {
    // Create a fresh URLSearchParams object
    const params = new URLSearchParams(searchParams.toString());

    if (currentCat === catName) {
      params.delete("cat");
    } else {
      params.set("cat", catName);
    }

    // Replace URL without navigation/reload
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handlePriceChange = (min, max) => {
    const params = new URLSearchParams(searchParams.toString());

    // Store price in query params
    params.set("minPrice", min);
    params.set("maxPrice", max);

    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleResetPrice = () => {
    console.log("Reset Price Clicked!");
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("minPrice");
    newParams.delete("maxPrice");

    setPriceRange([0, 10000]);

    router.replace(`${pathname}?${newParams.toString()}`);
  };

  const handleResetFilter = () => {
    console.log("Reset Filter Clicked!");
    const newParams = new URLSearchParams(searchParams.toString());
    newParams.delete("minPrice");
    newParams.delete("maxPrice");
    newParams.delete("cat");

    setPriceRange([0, 10000]);

    router.replace(`${pathname}?${newParams.toString()}`);
  };

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const renderOptions = (items) => (
    <div className="space-y-4 text-gray-700 text-sm cursor-pointer">
      {items.map((item) => {
        const [label, count] = item.match(/(.+?)\s*\((\d+)\)/).slice(1);
        return (
          <label key={item} className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="form-checkbox h-4 w-4" />
              <span>{label}</span>
            </div>
            <span className="text-gray-500">({count})</span>
          </label>
        );
      })}
    </div>
  );

  return (
    <aside className="w-full h-full max-w-xs p-4 space-y-6 border border-gray-200 rounded-3xl">
      {/* Search */}
      <div>
        <h3 className="text-lg font-semibold uppercase">Search</h3>
        <div className="relative mt-2">
          <input
            type="text"
            placeholder="Search"
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <IoSearchOutline
            className="absolute top-3 right-3 text-gray-400 cursor-pointer"
            onClick={() => handleSearch()}
          />
        </div>
      </div>
      <hr className="border-gray-300" />
      <div className="">
        <div className="flex itemscenter justify-between transition-all">
          <h3 className="text font-semibold uppercase mb-5 ">Categories</h3>
        </div>
        {categories?.map((cat, index) => {
          return (
            <label
              key={index}
              className={`flex justify-between items-center ${
                index !== 0 ? "mt-3" : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  className="form-checkbox h-4 w-4"
                  name="category"
                  value={cat?.name}
                  onChange={() => handleCategoryChange(cat.name)}
                  checked={currentCat === cat?.name}
                />
                <span>{cat?.name}</span>
              </div>
            </label>
          );
        })}
        <div className="w-full border-b my-6 border-gray-300"></div>
      </div>
      {/* Filter Sections */}
      {/* {[
        {
          key: "manufacturer",
          label: "Manufacturer",
          items: [
            "Clinic (7)",
            "Guerlain (6)",
            "Farmasi (5)",
            "Salon CHIC (4)",
          ],
        },
        {
          key: "color",
          label: "Color",
          items: [
            "Blue (5)",
            "Lime (5)",
            "Pink (5)",
            "Silver (5)",
            "Yellow (5)",
          ],
        },
        {
          key: "size",
          label: "Size",
          items: ["43 (5)", "39 (5)", "40 (5)", "41 (5)"],
        },
      ].map(({ key, label, items }) => (
        <div key={key} className="">
          <div
            onClick={() => toggleSection(key)}
            className="flex itemscenter justify-between cursor-pointer transition-all"
          >
            <h3 className="text font-semibold uppercase mb-5 ">{label}</h3>
            {openSections[key] ? (
              <IoChevronUpOutline />
            ) : (
              <IoChevronDownOutline />
            )}
          </div>
          {openSections[key] && renderOptions(items)}
          <div className="w-full border-b my-6 border-gray-300"></div>
        </div>
      ))} */}
      {/* Price Range */}
      <div>
        <div
          onClick={() => toggleSection("price")}
          className="flex items-center justify-between cursor-pointer"
        >
          <h3 className="text-lg font-semibold uppercase">Price</h3>
          {openSections.price ? (
            <IoChevronUpOutline />
          ) : (
            <IoChevronDownOutline />
          )}
        </div>
        {openSections.price && (
          <div className="mt-4 space-y-3">
            {/* Inputs */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={`$${priceRange[0].toFixed(2)}`}
                readOnly
                className="flex-1 w-1/3 text-center py-2 border border-gray-300 rounded-md text-sm"
              />
              <span className="text-sm font-medium">to</span>
              <input
                type="text"
                value={`$${priceRange[1].toFixed(2)}`}
                readOnly
                className="flex-1 text-center py-2 border w-1/3 border-gray-300 rounded-md text-sm"
              />
            </div>
            {/* Dual-thumb slider via react-range */}
            <Range
              step={1}
              min={0}
              max={10000}
              values={priceRange}
              onChange={(values) => {
                setPriceRange(values);
                handlePriceChange(values[0], values[1]);
              }}
              renderTrack={({ props, children }) => (
                <div
                  {...props}
                  className="w-full h-1 bg-gray-300 rounded-full relative"
                >
                  {/* Highlight */}
                  <div
                    className="absolute h-1 bg-black rounded-full"
                    style={{
                      left: `${(priceRange[0] / 10000) * 100}%`,
                      width: `${
                        ((priceRange[1] - priceRange[0]) / 10000) * 100
                      }%`,
                    }}
                  />
                  {children}
                </div>
              )}
              renderThumb={({ props }) => (
                <div
                  {...props}
                  className="w-4 h-4 bg-white border-2 border-red-700 rounded-full shadow-md"
                />
              )}
            />
          </div>
        )}
      </div>
      <div className="w-full flex flex-col gap-4">
        <button
          className="cursor-pointer py-2 mt-2 text-sm font-semibold text-white bg-black rounded-md hover:bg-gray-800 px-4 w-[150px]"
          onClick={() => {
            handleResetPrice();
          }}
        >
          RESET PRICE
        </button>
        <button
          className="w-[150px] cursor-pointer py-2 mt-2 text-sm font-semibold text-white bg-black rounded-md hover:bg-gray-800 px-4"
          onClick={() => {
            handleResetFilter();
          }}
        >
          RESET ALL
        </button>
      </div>
    </aside>
  );
}
