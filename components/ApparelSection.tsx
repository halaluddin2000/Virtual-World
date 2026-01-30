"use client";

import { useState } from "react";
import { useMallFilter } from "./context/MallFilterContext";

interface Category {
  id: string;
  name: string;
  mallName?: string;
}

interface Props {
  categories?: Category[];
}

export default function ApparelSection({ categories = [] }: Props) {
  const { selectedMall, selectedCategory, setSelectedCategory } =
    useMallFilter();

  const defaultCategories: Category[] = [
    { id: "all", name: "All" },
    { id: "mens-fashion", name: "Men's Apparel" },
    { id: "womens-fashion", name: "Women's Apparel" },
    { id: "kids-fashion", name: "Kid's Apparel" },
    { id: "maternity", name: "Maternity Apparel" },
    { id: "uniform", name: "Uniforms" },
    { id: "aprons", name: "Aprons" },
  ];

  const getCategories = (): Category[] => {
    if (categories.length > 0) return categories;

    if (selectedMall?.categories) {
      return [
        { id: "all", name: "All", mallName: selectedMall.name },
        ...selectedMall.categories.map((c) => ({
          id: c.id,
          name: c.name,
          mallName: selectedMall.name,
        })),
      ];
    }

    return defaultCategories;
  };

  const displayCategories = getCategories();

  const filteredCategories = selectedMall
    ? displayCategories.filter(
        (c) => !c.mallName || c.mallName === selectedMall.name,
      )
    : displayCategories;

  const initialIndex = filteredCategories.findIndex(
    (c) => c.id === selectedCategory?.id,
  );

  const [selectedIndex, setSelectedIndex] = useState(
    initialIndex >= 0 ? initialIndex : 0,
  );

  const activeCategory = filteredCategories[selectedIndex];
  const restCategories = filteredCategories.filter(
    (_, i) => i !== selectedIndex,
  );

  return (
    <div className="w-full bg-white border-y py-6">
      <div className="max-w-[1920px] mx-auto px-4">
        {/* HEADER */}
        <div className="mb-4">
          <h3 className="text-xl font-bold">Fashion & Apparel</h3>
        </div>

        {/* MAIN ROW */}
        <div className="flex gap-6 items-start">
          {/* ACTIVE CATEGORY */}
          {activeCategory && (
            <div className="relative shrink-0">
              {/* RED STRIP */}
              <div className="absolute -right-4 top-3 gap-2  h-[100px] w-[6px] bg-orange-500 rounded-full" />

              <button
                onClick={() => {
                  if (selectedMall) {
                    const full = selectedMall.categories.find(
                      (c) => c.id === activeCategory.id,
                    );
                    setSelectedCategory(full || null);
                  }
                }}
                className="
                  w-[200px] h-[120px]
                  rounded-[30px]
                  border-2 border-orange-500
                  bg-orange-50
                  shadow-md
                  flex flex-col justify-center items-center
                  scale-105
                "
              >
                <span className="font-semibold text-orange-600">
                  {activeCategory.name}
                </span>
              </button>
            </div>
          )}

          {/* SCROLLING CATEGORIES */}
          <div className="flex-1 overflow-x-auto scrollbar-hide">
            <div className="flex gap-5 min-w-max">
              {restCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    const realIndex = filteredCategories.findIndex(
                      (c) => c.id === cat.id,
                    );
                    setSelectedIndex(realIndex);

                    if (selectedMall) {
                      const full = selectedMall.categories.find(
                        (c) => c.id === cat.id,
                      );
                      setSelectedCategory(full || null);
                    }
                  }}
                  className="
                    w-[200px] h-[120px]
                    rounded-[30px]
                    border-2 border-orange-400
                    bg-white
                    flex flex-col justify-center items-center
                    hover:bg-orange-50
                    transition
                  "
                >
                  <span className="font-medium">{cat.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
