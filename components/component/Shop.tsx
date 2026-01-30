"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Mall, useMallFilter } from "../context/MallFilterContext";

interface ShopCategory {
  id: string;
  name: string;
  image: string;
  color: string;
  mall?: Mall;
}

const defaultCategories: ShopCategory[] = [
  { id: "default-1", name: "MALLS", image: "🏬", color: "bg-orange-100" },
  {
    id: "default-2",
    name: "DISCOUNT STORES",
    image: "🏪",
    color: "bg-blue-100",
  },
  {
    id: "default-3",
    name: "GROCERY STORES",
    image: "🛒",
    color: "bg-green-100",
  },
  { id: "default-4", name: "PHARMACY", image: "💊", color: "bg-cyan-100" },
  {
    id: "default-5",
    name: "MASSAGE & SPA",
    image: "💆",
    color: "bg-amber-100",
  },
  { id: "default-6", name: "BEAUTY SALON", image: "💇", color: "bg-pink-100" },
  { id: "default-7", name: "MEN'S SALON", image: "✂️", color: "bg-indigo-100" },
  { id: "default-8", name: "FITNESS", image: "🏋️", color: "bg-purple-100" },
];

const colorPalette = [
  "bg-orange-100",
  "bg-blue-100",
  "bg-green-100",
  "bg-cyan-100",
  "bg-amber-100",
  "bg-pink-100",
  "bg-indigo-100",
  "bg-purple-100",
];

export default function Shop() {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const { selectedCity, selectedMall, setSelectedMall } = useMallFilter();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  const getCategories = (): ShopCategory[] => {
    if (selectedCity && selectedCity.malls.length > 0) {
      return selectedCity.malls.map((mall, index) => ({
        id: `mall-${index}`,
        name: mall.name.toUpperCase(),
        image: "🏬",
        color: colorPalette[index % colorPalette.length],
        mall,
      }));
    }
    return defaultCategories;
  };

  const categories = getCategories();

  // Reset active index when city changes
  useEffect(() => {
    setSelectedIndex(0);
    if (selectedCity?.malls?.[0]) {
      setSelectedMall(selectedCity.malls[0]);
    }
  }, [selectedCity, setSelectedMall]);

  const updateArrows = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setShowLeft(scrollLeft > 0);
    setShowRight(scrollLeft + clientWidth < scrollWidth - 2);
  };

  useEffect(() => {
    updateArrows();
  }, [categories]);

  const activeCategory = categories[selectedIndex];
  const restCategories = categories.filter((_, i) => i !== selectedIndex);

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-6 items-start">
          {/* ACTIVE SHOP */}
          {activeCategory && (
            <div className="relative w-[240px] shrink-0">
              <div
                className={`${activeCategory.color}
                w-[240px] h-[160px]
                border-[6px] border-[#FF6B00]
                rounded-[50px]
                flex items-center justify-center
                shadow-xl`}
              >
                <span className="text-6xl">{activeCategory.image}</span>
              </div>

              <h3 className="text-center mt-3 font-semibold text-sm text-[#FF6B00]">
                {activeCategory.name}
              </h3>

              <div className="absolute -right-4 top-6 h-[120px] w-[6px] bg-[#FF6B00] rounded-full" />
            </div>
          )}

          {/* SCROLLER */}
          <div className="relative flex-1">
            {showLeft && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({
                    left: -300,
                    behavior: "smooth",
                  })
                }
                className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2"
              >
                <ChevronLeft className="w-4 h-4 text-gray-600" />
              </button>
            )}

            <div
              ref={scrollRef}
              onScroll={updateArrows}
              className="flex gap-6 overflow-x-auto scrollbar-hide px-2"
            >
              {restCategories.map((category) => (
                <div
                  key={category.id}
                  onClick={() => {
                    const realIndex = categories.findIndex(
                      (c) => c.id === category.id,
                    );
                    setSelectedIndex(realIndex);
                    category.mall && setSelectedMall(category.mall);
                  }}
                  className="w-[240px] shrink-0 cursor-pointer group"
                >
                  <div
                    className={`${category.color}
                    w-[240px] h-[160px]
                    border-[3px] border-[#FF6B00]
                    rounded-[50px]
                    flex items-center justify-center
                    shadow-md`}
                  >
                    <span className="text-6xl group-hover:scale-110 transition">
                      {category.image}
                    </span>
                  </div>

                  <h3 className="text-center mt-3 font-semibold text-sm">
                    {category.name}
                  </h3>
                </div>
              ))}
            </div>

            {showRight && (
              <button
                onClick={() =>
                  scrollRef.current?.scrollBy({ left: 300, behavior: "smooth" })
                }
                className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-2"
              >
                <ChevronRight className="w-4 h-4 text-gray-600" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
