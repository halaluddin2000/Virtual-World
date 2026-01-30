"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMallFilter } from "../context/MallFilterContext";
// import { useMallFilter } from "./context/MallFilterContext";

interface Category {
  id: string;
  name: string;
  subcategories: any[];
}

export default function MallCategorySection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { selectedMall, selectedCategory, setSelectedCategory } =
    useMallFilter();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  // Get categories from selected mall
  const categories: Category[] = selectedMall?.categories || [];

  // If no categories available, show nothing
  if (categories.length === 0) {
    return null;
  }

  const activeCategory = categories[selectedIndex];
  const restCategories = categories.filter((_, i) => i !== selectedIndex);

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
  }, [selectedIndex, categories]);

  const handleCategoryClick = (category: Category, index: number) => {
    setSelectedIndex(index);
    setSelectedCategory(category);
  };

  // Get category image based on category name
  const getCategoryImage = (categoryName: string) => {
    const name = categoryName.toLowerCase();

    // Men's Fashion
    if (name.includes("men") && !name.includes("women")) {
      return "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?w=400&h=300&fit=crop";
    }
    // Women's Fashion
    if (name.includes("women")) {
      return "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop";
    }
    // Fashion (general)
    if (name.includes("fashion")) {
      return "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop";
    }
    // Luxury
    if (name.includes("luxury") || name.includes("haute")) {
      return "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=300&fit=crop";
    }
    // Traditional/Modest
    if (name.includes("traditional") || name.includes("modest")) {
      return "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=300&fit=crop";
    }
    // Default
    return "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop";
  };

  // Count total products in category
  const getProductCount = (category: Category) => {
    return category.subcategories.reduce((total, sub) => {
      return total + (sub.products?.length || 0);
    }, 0);
  };

  return (
    <div className="w-full bg-white border-y border-gray-200 py-6">
      <div className="max-w-[1920px] mx-auto px-4">
        {/* Header */}
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-800">
            {selectedMall?.name} Categories
          </h3>
          <p className="text-sm text-gray-500">
            {categories.length} categories available
          </p>
        </div>

        {/* Main Layout */}
        <div className="flex gap-6 items-start">
          {/* ACTIVE CATEGORY (Fixed Left) */}
          {activeCategory && (
            <div className="relative shrink-0">
              {/* Orange Strip */}
              <div className="absolute -right-4 top-8 h-[140px] w-[6px] bg-orange-500 rounded-full" />

              <button
                onClick={() => setSelectedCategory(activeCategory)}
                className="
                  w-[220px] h-[200px]
                  rounded-3xl
                  border-2 border-orange-500
                  bg-orange-50
                  shadow-lg
                  flex flex-col
                  overflow-hidden
                  scale-105
                  transition-all
                  hover:shadow-xl
                "
              >
                {/* Category Image */}
                <div className="w-full h-[120px] bg-gradient-to-br from-orange-100 to-orange-200 overflow-hidden">
                  <img
                    src={getCategoryImage(activeCategory.name)}
                    alt={activeCategory.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Category Info */}
                <div className="flex-1 flex flex-col justify-center items-center px-3 py-2">
                  <span className="font-bold text-orange-600 text-center text-sm">
                    {activeCategory.name}
                  </span>
                  <span className="text-xs text-orange-500 mt-1">
                    {getProductCount(activeCategory)} Products
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* SCROLLABLE CATEGORIES */}
          <div className="relative flex-1">
            {/* Left Arrow */}
            {showLeft && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({
                    left: -280,
                    behavior: "smooth",
                  })
                }
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
            )}

            {/* Scrollable Container */}
            <div
              ref={scrollRef}
              onScroll={updateArrows}
              className="flex gap-4 overflow-x-auto scrollbar-hide"
            >
              {restCategories.map((category, idx) => {
                const realIndex = categories.findIndex(
                  (c) => c.id === category.id,
                );
                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryClick(category, realIndex)}
                    className="
                      shrink-0
                      w-[220px] h-[200px]
                      rounded-3xl
                      border-2 border-orange-300
                      bg-white
                      flex flex-col
                      overflow-hidden
                      hover:bg-orange-50
                      hover:border-orange-400
                      transition-all
                      hover:shadow-lg
                    "
                  >
                    {/* Category Image */}
                    <div className="w-full h-[120px] bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                      <img
                        src={getCategoryImage(category.name)}
                        alt={category.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Category Info */}
                    <div className="flex-1 flex flex-col justify-center items-center px-3 py-2">
                      <span className="font-semibold text-gray-800 text-center text-sm">
                        {category.name}
                      </span>
                      <span className="text-xs text-gray-500 mt-1">
                        {getProductCount(category)} Products
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Arrow */}
            {showRight && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({ left: 280, behavior: "smooth" })
                }
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2 hover:bg-gray-50 transition"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hide Scrollbar */}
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
