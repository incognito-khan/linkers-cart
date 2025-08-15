'use client'

import { useEffect, useState, useRef } from 'react'
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa'
import { motion } from 'framer-motion'

const team = [
    { name: 'Person 1', role: 'Tester', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
    { name: 'Person 2', role: 'Founder, CEO', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
    { name: 'Person 3', role: 'Art Director', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
    { name: 'Person 4', role: 'Dev Leader', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
    { name: 'Person 5', role: 'Designer', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
    { name: 'Person 6', role: 'Manager', image: '//aceno-camping-tech.myshopify.com/cdn/shop/files/product-digital-23.webp?v=1731556137&amp;width=1000' },
]

const TeamCarousel = () => {
    const containerRef = useRef(null)
    const [cardWidth, setCardWidth] = useState(0)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectedCards, SetselectedCards] = useState(1);

    useEffect(() => {
        const updateCardWidth = () => {
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth
                const cardsPerPage =
                    containerWidth < 640 ? 1 : containerWidth < 1024 ? 2 : 4
                setCardWidth(containerWidth / cardsPerPage)
            }
        }

        updateCardWidth()
        window.addEventListener('resize', updateCardWidth)
        return () => window.removeEventListener('resize', updateCardWidth)
    }, [])

    const handlePrev = () => {
        if (currentIndex > 0) {
            setCurrentIndex(currentIndex - 1)
        }
    }

    const updateSelectedCards = () => {
        const width = window.innerWidth;
      
        if (width >= 1024) {
          SetselectedCards(4);
        } else if (width >= 768) {
          SetselectedCards(2);
        } else {
          SetselectedCards(1);
        }
      };      

    useEffect(() => {
        updateSelectedCards();
        window.addEventListener("resize", updateSelectedCards);
        window.removeEventListener("resize", updateSelectedCards)
    }, [])

    const handleNext = () => {
        if (currentIndex < team.length - selectedCards) {
            setCurrentIndex(currentIndex + 1)
        }
    }

    console.log(currentIndex);
    

    return (
        <div className="w-full px-4 py-8 max-w-[1300px] mx-auto">
            <h2 className="text-3xl font-bold mb-6">Meet Our Team</h2>
            <div className="relative">
                {/* Prev Button */}
                <button
                    onClick={handlePrev}
                    className={`absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow w-10 h-10 flex items-center justify-center hover:text-white hover:bg-[#6d62ff] transition-colors cursor-pointer  `}
                >
                    <FaArrowLeft />
                </button>

                {/* Carousel Container */}
                <div
                    className="overflow-hidden"
                    ref={containerRef}
                >
                    <motion.div
                        className="flex"
                        animate={{ x: -currentIndex * cardWidth }}
                        transition={{ duration: 0.5, ease: 'easeInOut' }}
                        style={{ width: cardWidth * team.length }}
                    >
                        {team.map((member, index) => (
                            <div
                                key={index}
                                className="p-2"
                                style={{ width: cardWidth }}
                            >
                                <div className="bg-white p-4 rounded-lg shadow text-center">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        width={300}
                                        height={300}
                                        className="rounded-lg w-full h-auto object-cover"
                                    />
                                    <h3 className="mt-4 text-lg font-semibold text-start mb-2">{member.name}</h3>
                                    <p className="text-sm text-gray-500 uppercase text-start">{member.role}</p>
                                    <div className="border-b border-gray-300 my-4"></div>
                                    <p className="text-sm text-start text-gray-500 mt-2">
                                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                    </p>
                                    <div className="flex justify-center gap-4 mt-4 text-gray-500 text-lg">
                                        <i className="fab fa-twitter" />
                                        <i className="fab fa-instagram" />
                                        <i className="fab fa-facebook" />
                                        <i className="fab fa-pinterest" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Next Button */}
                <button
                    onClick={handleNext}
                    className={`absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white rounded-full shadow w-10 h-10 flex items-center justify-center hover:text-white hover:bg-[#6d62ff] transition-colors cursor-pointer ${currentIndex < team.length - selectedCards ? "opacity-50": "opacity-100"}`}
                >
                    <FaArrowRight />
                </button>
            </div>
        </div>
    )
}

export default TeamCarousel
