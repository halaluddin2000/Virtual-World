"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMallFilter } from "./context/MallFilterContext";

interface Subcategory {
  id: string;
  name: string;
  products: any[];
}

export default function SubcategoryFilter({
  subcategories = [],
}: {
  subcategories: Subcategory[];
}) {
  const { selectedSubcategory, setSelectedSubcategory } = useMallFilter();
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => setIsClient(true), []);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const tolerance = 1;
    setShowLeftArrow(scrollLeft > tolerance);
    setShowRightArrow(
      Math.abs(scrollLeft - (scrollWidth - clientWidth)) > tolerance,
    );
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollTo({
      left:
        direction === "left"
          ? scrollRef.current.scrollLeft - scrollAmount
          : scrollRef.current.scrollLeft + scrollAmount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!scrollRef.current) return;
    const container = scrollRef.current;
    container.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => container.removeEventListener("scroll", handleScroll);
  }, [subcategories]);

  return (
    <div className="w-full border-y border-gray-200 py-4 bg-gray-50">
      <div className="max-w-[1920px] mx-auto px-4 flex items-center gap-3">
        {/* All Button */}
        <button
          onClick={() => setSelectedSubcategory("all")}
          className={`flex-shrink-0 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
            !selectedSubcategory || selectedSubcategory === "all"
              ? "bg-gradient-to-br from-orange-500 to-orange-600 border-orange-600 text-white shadow-lg scale-105"
              : "bg-white border-gray-200 text-gray-700 hover:border-orange-300 hover:bg-orange-50"
          }`}
        >
          All
        </button>

        {/* Scrollable Subcategories */}
        <div className="relative flex-1">
          {isClient && showLeftArrow && (
            <button
              onClick={() => scroll("left")}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
            >
              <ChevronLeft className="w-5 h-5 text-gray-700" />
            </button>
          )}

          <div
            ref={scrollRef}
            className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
          >
            {subcategories ||
              [].map((item) => {
                const isActive = selectedSubcategory === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setSelectedSubcategory(item.id)}
                    className={`flex-shrink-0 min-w-[160px] px-4 py-3 rounded-xl border-2 transition-all ${
                      isActive
                        ? "bg-gradient-to-br from-orange-50 to-orange-100 border-orange-500 shadow-md scale-105"
                        : "bg-white border-gray-200 hover:border-orange-300 hover:bg-orange-50"
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className={`text-sm font-semibold ${isActive ? "text-orange-600" : "text-gray-800"}`}
                      >
                        {item.name}
                      </span>
                      <span
                        className={`text-xs ${isActive ? "text-orange-600" : "text-gray-500"}`}
                      >
                        {item.products.length} items
                      </span>
                    </div>
                  </button>
                );
              })}
          </div>

          {isClient && showRightArrow && (
            <button
              onClick={() => scroll("right")}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
            >
              <ChevronRight className="w-5 h-5 text-gray-700" />
            </button>
          )}
        </div>
      </div>
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
