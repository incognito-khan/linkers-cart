'use client'
import { useEffect, useRef, useState } from 'react'
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from 'react-icons/fa'
import { testimonialData } from "@/components/data/Home/Testimonial"

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0)
  const [cardWidth, setCardWidth] = useState(0)
  const containerRef = useRef(null)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        setCardWidth(containerRef.current.offsetWidth / 2)
      }
    }
    updateWidth()
    window.addEventListener('resize', updateWidth)
    return () => window.removeEventListener('resize', updateWidth)
  }, [])

  const handleNext = () => {
    if (index < testimonialData.length - 2) {
      setIndex(prev => prev + 1)
    }
  }

  const handlePrev = () => {
    if (index > 0) {
      setIndex(prev => prev - 1)
    }
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX
  }

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current
    if (diff > 50) handleNext()
    if (diff < -50) handlePrev()
  }

  return (
    <div className="w-full max-w-[1300px] mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Testimonial</h2>
      <div className="relative group transition-all overflow-hidden" ref={containerRef}>
        <div
          className="flex gap-10 transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${index * cardWidth}px)` }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {testimonialData.map((item, i) => (
            <div
              key={i}
              className="min-w-[100%] sm:min-w-[48%] flex flex-col sm:flex-row items-center gap-4 bg-white rounded-2xl shadow p-6 border border-gray-200"
            >
              <img
                src={item.img}
                alt={item.name}
                className=" rounded-xl object-cover"
              />
              <div className="text-left">
                <h4 className="text-pink-600 flex items-end font-semibold text-xl mb-5">
                  <span className="text-5xl text-gray-300 mr-2">
                    <FaQuoteLeft />
                  </span>
                  {item.name}
                </h4>
                <p className="text-gray-800">{item.text}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Arrows */}
        <button
          onClick={handlePrev}
          className="absolute group-hover:opacity-100 transition-all opacity-0 top-1/2 left-1 -translate-y-1/2 bg-[#f7f7f7] hover:bg-[#6d62ff] hover:text-white rounded-full w-10 h-10 shadow font-medium flex justify-center items-center cursor-pointer"
        >
          <FaArrowLeft />
        </button>
        <button
          onClick={handleNext}
          className="absolute group-hover:opacity-100 transition-all opacity-0 top-1/2 right-[13px] -translate-y-1/2 bg-[#f7f7f7] hover:bg-[#6d62ff] hover:text-white rounded-full w-10 h-10 shadow font-medium flex justify-center items-center cursor-pointer"
        >
          <FaArrowRight />
        </button>
      </div>
    </div>
  )
}
