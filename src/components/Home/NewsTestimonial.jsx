'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import { newsData, testimonialData } from "@/components/data/Home/Testimonial"

export default function SwipeSections() {
  const [newsIndex, setNewsIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const handleSwipe = (setIndex, maxIndex) => (_e, info) => {
    if (info.offset.x < -1) {
      setIndex(prev => Math.min(prev + 1, maxIndex));
    } else if (info.offset.x > 1) {
      setIndex(prev => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="grid grid-cols-1 mx-w-[1200px] w-full mx-auto md:grid-cols-2 gap-5 p-4">
      {/* Left: News */}
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-semibold">Latest News</h2>
          <a href="#" className="text-sm underline">+ See More</a>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm overflow-hidden">
          <motion.div
            className="flex cursor-grab"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleSwipe(setNewsIndex, newsData.length - 1)}
            animate={{ x: `-${newsIndex * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {newsData.map(item => (
              <div key={item.id} className="flex-[0_0_100%] flex gap-4 items-start px-4 py-2">
                <div className="w-[200px] h-[150px] relative rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt="news" className="object-cover w-full h-full" />
                  <div className="absolute top-2 left-2 bg-white text-black text-xs font-bold px-2 py-1 rounded">
                    <div>{item.date.split(' ')[0]}</div>
                    <div className="text-[10px] text-gray-500">{item.date.split(' ')[1]}</div>
                  </div>
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="text-sm text-gray-500">
                    Post by: <span className="text-blue-600">John Doe</span>
                  </p>
                  <h3 className="font-semibold text-md whitespace-normal break-words">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    Duis autem vel eum iriure dolor in hendrerit in vulputate velit esse...
                  </p>
                  <a href="#" className="text-sm underline mt-1 inline-block">+ Read more</a>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Right: Testimonial */}
      <div className="space-y-5">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-semibold">Testimonial</h2>
          <a href="#" className="text-sm underline">+ See More</a>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm overflow-hidden">
          <motion.div
            className="flex cursor-grab"
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleSwipe(setTestimonialIndex, testimonialData.length - 1)}
            animate={{ x: `-${testimonialIndex * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {testimonialData.map(item => (
              <div key={item.id} className="flex-[0_0_100%] flex gap-4 items-start px-4 py-3">
                <div className="w-[200px] h-[150px] relative rounded-xl overflow-hidden shrink-0">
                  <img src={item.image} alt="testimonial" className="object-cover w-full h-full" />
                </div>
                <div className="flex-1 overflow-hidden relative">
                  <div className="flex gap-3 items-end mb-3">
                    <FaQuoteLeft className="text-5xl text-gray-200 " />
                    <h3 className="text-pink-600 text-xl font-semibold mb-1">{item.name}</h3>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-3 pr-2">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
