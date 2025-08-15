'use client';
import React, { useState, useEffect } from 'react';
import Timer from './Timer';
import { products } from '@/components/data/Home/productData.js'
import Product from "@/components/Home/products";

export default function ProductCarousel() {

  return (
    <>
      <div className="max-w-[1300px] mx-auto mb-6">
        <h1 className='text-4xl font-semibold'><span className='text-[#FF266F]'>Hot Deals!</span> Get Our Best Price</h1>
      </div>
      <div className="max-w-[1300px] mx-auto border-2 border-[#6d62ff] rounded-xl flex space-x-6">
        {/* Countdown Timer */}
        <div className="flex-shrink-0">
          <Timer targetDate="2025-12-31T23:59:59" />
        </div>

        {/* Product Carousel */}
        <Product mode={"Timer"} />
      </div>
    </>
  );
}
