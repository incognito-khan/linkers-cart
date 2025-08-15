import { useRef, useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function CategorysSlider({ categories }) {
  const [cardsPerView, setCardsPerView] = useState(5);
  const [cardWidth, setCardWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef(null);
  const controls = useAnimation();

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width < 480) setCardsPerView(2);
      else if (width < 768) setCardsPerView(3);
      else if (width < 1024) setCardsPerView(5);
      else setCardsPerView(7);
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      const totalWidth = containerRef.current.offsetWidth;
      setCardWidth(totalWidth / cardsPerView);
    }
  }, [cardsPerView]);

  const scrollToIndex = (index) => {
    // limit index so it doesn't scroll beyond items
    const maxIndex = categories?.length - cardsPerView;
    const newIndex = Math.min(Math.max(index, 0), maxIndex);
    setCurrentIndex(newIndex);
    controls.start({ x: -newIndex * cardWidth });
  };

  const handlePrev = () => {
    scrollToIndex(currentIndex - 1);
  };

  const handleNext = () => {
    scrollToIndex(currentIndex + 1);
  };

  return (
    <div className="relative group mx-auto w-full max-w-[1300px] my-10">
      <h2 className="text-xl font-semibold mb-4 px-4">Shop By Categories</h2>
      <div className="overflow-hidden relative" ref={containerRef}>
        <motion.div
          className="flex w-full"
          animate={controls}
          initial={{ x: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {categories?.map((cat, idx) => (
            <Link href={`/Shop?cat=${cat?.name}`}>
              <div
                key={idx}
                className="w-full px-2"
                style={{ width: `${100 / cardsPerView}%` }}
              >
                <div className="text-center flex flex-col items-start justify-center w-full">
                  <div
                    className={`w-[120px] h-[120px] mx-auto rounded-full flex items-center justify-center bg-purple-100 overflow-hidden`}
                  >
                    <img
                      src={cat?.images?.[0]?.url}
                      alt={cat?.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className={`mt-2 text-sm font-medium text-black w-[120px] text-center`}>
                    {cat?.name}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </motion.div>

        <button
          onClick={handlePrev}
          className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white hover:bg-[#6D62FF] cursor-pointer transition-all hover:text-white shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100"
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white hover:bg-[#6D62FF] cursor-pointer transition-all hover:text-white shadow-md p-2 rounded-full opacity-0 group-hover:opacity-100"
          disabled={currentIndex >= categories?.length - cardsPerView}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
