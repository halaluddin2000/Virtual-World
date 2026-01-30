"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMallFilter } from "../context/MallFilterContext";

interface CategoryItem {
  id: string;
  label: string;
  itemCount: number;
}

export default function CategoryCarousel() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const { selectedMall, selectedCategory, setSelectedCategory } =
    useMallFilter();

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  // Default categories (so it always shows something)
  const defaultItems: CategoryItem[] = [
    { id: "fashion", label: "Fashion & Apparel", itemCount: 10 },
    { id: "electronics", label: "Electronics", itemCount: 8 },
    { id: "home", label: "Home & Living", itemCount: 5 },
    { id: "beauty", label: "Beauty & Health", itemCount: 6 },
  ];

  // Map mall categories or fallback to default
  const items: CategoryItem[] =
    selectedMall?.categories.map((cat) => ({
      id: cat.id,
      label: cat.name,
      itemCount: cat.subcategories?.reduce(
        (acc, sub) => acc + (sub.products?.length || 0),
        0,
      ),
    })) || defaultItems;

  /* Reset when mall changes */
  useEffect(() => {
    setSelectedIndex(0);
    if (selectedMall?.categories?.[0]) {
      setSelectedCategory(selectedMall.categories[0]);
    }
  }, [selectedMall, setSelectedCategory]);

  /* Sync index when category changes */
  useEffect(() => {
    if (!selectedCategory || !selectedMall) return;
    const idx = selectedMall.categories.findIndex(
      (c) => c.id === selectedCategory.id,
    );
    if (idx !== -1) setSelectedIndex(idx);
  }, [selectedCategory, selectedMall]);

  const updateArrows = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 2);
  };

  const activeItem = items[selectedIndex];
  const restItems = items.filter((_, i) => i !== selectedIndex);

  if (items.length === 0) return null;

  return (
    <div className="w-full bg-white border-y">
      <div className="max-w-[1920px] mx-auto px-4 py-4">
        <div className="flex gap-6 items-start">
          {/* ACTIVE CATEGORY */}
          {activeItem && (
            <div className="relative w-[200px] shrink-0">
              <div className="absolute -right-5 top-1 h-[60px] w-[6px] bg-red-500 rounded-full" />

              <button className="w-full px-3 py-3 rounded-full border-2 border-red-500 bg-red-50 shadow-md scale-105">
                <div className="flex flex-col items-center gap-1">
                  <span className="text-sm font-semibold text-gray-800">
                    {activeItem.label}
                  </span>
                  <span className="text-xs text-red-600 font-semibold">
                    {activeItem.itemCount} items
                  </span>
                </div>
              </button>
            </div>
          )}

          {/* SCROLLER */}
          <div className="relative flex-1">
            {showLeft && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({
                    left: -260,
                    behavior: "smooth",
                  })
                }
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}

            <div
              ref={scrollRef}
              onScroll={updateArrows}
              className="flex gap-3 overflow-x-auto scrollbar-hide px-2"
            >
              {restItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    const realIndex = items.findIndex((i) => i.id === item.id);
                    setSelectedIndex(realIndex);
                    if (selectedMall?.categories?.[realIndex]) {
                      setSelectedCategory(selectedMall.categories[realIndex]);
                    }
                  }}
                  className="shrink-0 w-[200px] px-4 py-3 rounded-full border-2 border-cyan-300 bg-white hover:bg-cyan-50 hover:border-cyan-400 transition"
                >
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-xs font-medium text-gray-700">
                      {item.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      {item.itemCount} items
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {showRight && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({
                    left: 260,
                    behavior: "smooth",
                  })
                }
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-white shadow-md rounded-full p-2"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
