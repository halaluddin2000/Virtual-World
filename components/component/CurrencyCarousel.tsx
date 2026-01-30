"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PriceRange, useMallFilter } from "../context/MallFilterContext";
// import { PriceRange, useMallFilter } from "./context/MallFilterContext";

const priceRanges: PriceRange[] = [
  {
    id: "all",
    label: "All Prices",
    min: 0.1,
    max: 99999.99,
    currency: "AED",
  },
  { id: "range-1", label: "0.10 - 5", min: 0.1, max: 5, currency: "AED" },
  { id: "range-2", label: "5.01 - 10", min: 5.01, max: 10, currency: "AED" },
  { id: "range-3", label: "10.01 - 25", min: 10.01, max: 25, currency: "AED" },
  { id: "range-4", label: "25.01 - 50", min: 25.01, max: 50, currency: "AED" },
  {
    id: "range-5",
    label: "50.01 - 100",
    min: 50.01,
    max: 100,
    currency: "AED",
  },
  {
    id: "range-6",
    label: "100.01 - 250",
    min: 100.01,
    max: 250,
    currency: "AED",
  },
  {
    id: "range-7",
    label: "250.01 - 500",
    min: 250.01,
    max: 500,
    currency: "AED",
  },
  {
    id: "range-8",
    label: "500.01 - 1,000",
    min: 500.01,
    max: 1000,
    currency: "AED",
  },
  {
    id: "range-9",
    label: "1,000.01 - 5,000",
    min: 1000.01,
    max: 5000,
    currency: "AED",
  },
  {
    id: "range-10",
    label: "5,000+",
    min: 5000.01,
    max: 99999.99,
    currency: "AED",
  },
];

export default function CurrencyCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { selectedPriceRange, setSelectedPriceRange } = useMallFilter();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  // Set initial "All Prices" range on mount
  useEffect(() => {
    if (!selectedPriceRange) {
      setSelectedPriceRange(priceRanges[0]); // "All Prices"
    }
  }, [selectedPriceRange, setSelectedPriceRange]);

  // Update selected index when price range changes
  useEffect(() => {
    if (selectedPriceRange) {
      const idx = priceRanges.findIndex((r) => r.id === selectedPriceRange.id);
      if (idx !== -1) setSelectedIndex(idx);
    }
  }, [selectedPriceRange]);

  const activeItem = priceRanges[selectedIndex];
  const restItems = priceRanges.filter((_, i) => i !== selectedIndex);

  const updateArrows = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 5);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 5);
  };

  useEffect(() => {
    updateArrows();
    const timer = setTimeout(updateArrows, 100);
    return () => clearTimeout(timer);
  }, [selectedIndex]);

  const handleItemClick = (item: PriceRange) => {
    const realIndex = priceRanges.findIndex((r) => r.id === item.id);
    setSelectedIndex(realIndex);
    setSelectedPriceRange(item);
  };

  return (
    <div className="w-full bg-white border-y border-gray-200">
      <div className="max-w-[1920px] mx-auto px-4 py-4">
        {/* Section Header */}
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-800">
            Filter by Price Range
          </h3>
          <p className="text-xs text-gray-500">
            Select your budget (AED) • {priceRanges.length} ranges available
          </p>
        </div>

        <div className="flex gap-6 items-center">
          {/* ACTIVE ITEM (Fixed on Left) */}
          {activeItem && (
            <div className="relative w-[200px] shrink-0">
              {/* Red Strip */}
              <div className="absolute -right-5 top-2 h-[60px] w-[6px] bg-red-500 rounded-full" />

              <button className="w-full px-4 py-3 rounded-full border-2 border-red-500 bg-red-50 shadow-lg scale-105 transition-all hover:shadow-xl">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xs font-bold text-red-600">
                    {activeItem.currency}
                  </span>
                  <span className="text-sm font-bold text-gray-800">
                    {activeItem.label}
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* SCROLLABLE ITEMS */}
          <div className="relative flex-1">
            {/* Left Arrow */}
            {showLeft && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({
                    left: -260,
                    behavior: "smooth",
                  })
                }
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4 text-gray-700" />
              </button>
            )}

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              onScroll={updateArrows}
              className="flex gap-3 overflow-x-auto scrollbar-hide px-2"
            >
              {restItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item)}
                  className="shrink-0 w-[200px] px-4 py-3 rounded-full border-2 border-cyan-300 bg-white hover:bg-cyan-50 hover:border-cyan-400 hover:shadow-md transition-all"
                >
                  <div className="flex flex-col items-center gap-0.5">
                    <span className="text-xs font-semibold text-cyan-600">
                      {item.currency}
                    </span>
                    <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
                      {item.label}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Right Arrow */}
            {showRight && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({ left: 260, behavior: "smooth" })
                }
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
