"use client";

import { getTotalMallItems, mallData } from "@/src/data/mallData";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import {
  City,
  Country,
  Mall,
  Subcategory,
  useMallFilter,
} from "../context/MallFilterContext";

/* ------------------ Reusable Dropdown Component ------------------ */
interface DropdownProps<T> {
  label: string;
  items: T[];
  onSelect: (item: T) => void;
  renderItem: (item: T) => string;
}

function Dropdown<T>({ label, items, onSelect, renderItem }: DropdownProps<T>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="flex items-center text-sm font-normal gap-2 px-3 py-2 rounded border text-white whitespace-nowrap transition-colors hover:bg-gray-700 cursor-pointer"
      >
        {label}
        <ChevronDown size={14} />
      </button>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[9998]"
            onClick={() => setOpen(false)}
          />

          {/* Dropdown menu */}
          <div
            className="
              absolute left-0 top-full mt-1
              bg-white text-black rounded shadow-xl
              min-w-[220px]
              z-[9999]
              max-h-[400px] overflow-y-auto
            "
          >
            {items.length === 0 ? (
              <div className="px-3 py-3 text-gray-500 text-sm">
                No items available
              </div>
            ) : (
              items.map((item, i) => (
                <div
                  key={i}
                  onClick={() => {
                    onSelect(item);
                    setOpen(false);
                  }}
                  className="px-3 py-3 hover:bg-gray-100 cursor-pointer text-sm font-normal transition-colors"
                >
                  {renderItem(item)}
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}

/* ------------------ Main MallFilter Component ------------------ */
export default function MallFilter() {
  const {
    selectedCountry,
    selectedCity,
    selectedMall,
    selectedCategory,
    selectedSubcategory,
    setSelectedCountry,
    setSelectedCity,
    setSelectedMall,
    setSelectedCategory,
    setSelectedSubcategory,
    resetFilters,
  } = useMallFilter();

  const handleCountrySelect = (country: Country) => {
    setSelectedCountry(country);
    setSelectedCity(null);
    setSelectedMall(null);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  const handleCitySelect = (city: City) => {
    setSelectedCity(city);
    setSelectedMall(null);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
  };

  const handleMallSelect = (mall: Mall) => {
    setSelectedMall(mall);
    setSelectedCategory(mall.categories[0] || null);
    setSelectedSubcategory(null);
  };

  const handleCategorySelect = (subcategory: Subcategory) => {
    setSelectedSubcategory(subcategory.id);
  };

  return (
    <div className="w-full mt-2 bg-[#3f4044] border-b-2">
      <div className="relative max-w-7xl mx-auto px-4 py-1 z-[9999] overflow-visible">
        <div className="flex mx-auto max-w-[97%] gap-4 lg:gap-32 items-center justify-between flex-wrap lg:flex-nowrap">
          {/* Left side - Filters */}
          <div className="flex items-center gap-3 lg:gap-4 px-3 py-2 text-sm flex-wrap lg:flex-nowrap">
            {/* ALL Button */}
            <button
              onClick={resetFilters}
              className="flex items-center gap-2 p-2 text-sm lg:text-base font-normal border text-white rounded hover:bg-gray-700 transition-colors whitespace-nowrap"
            >
              ☰ <span>All</span>
            </button>

            {/* COUNTRY */}
            <Dropdown
              label={selectedCountry?.name || "Country"}
              items={mallData.countries}
              onSelect={handleCountrySelect}
              renderItem={(c) => c.name}
            />

            {/* CITY */}
            <Dropdown
              label={selectedCity?.name || "City"}
              items={selectedCountry?.cities || []}
              onSelect={handleCitySelect}
              renderItem={(c) => c.name}
            />

            {/* MALL */}
            <Dropdown
              label={selectedMall?.name || "Malls"}
              items={selectedCity?.malls || []}
              onSelect={handleMallSelect}
              renderItem={(m) => `${m.name} (${getTotalMallItems(m)})`}
            />

            {/* CATEGORY */}
            <Dropdown
              label={
                selectedSubcategory && selectedCategory
                  ? selectedCategory.subcategories.find(
                      (s) => s.id === selectedSubcategory,
                    )?.name || "Category"
                  : "Category"
              }
              items={selectedCategory?.subcategories || []}
              onSelect={handleCategorySelect}
              renderItem={(s) => `${s.name} (${s.products.length})`}
            />

            {/* Extra Placeholder */}
            <div className="flex items-center gap-2 px-3 py-2 text-base font-normal border text-white rounded cursor-pointer hover:bg-gray-700 transition-colors whitespace-nowrap">
              All
              <ChevronDown width={20} height={20} color="#fff" />
            </div>
          </div>

          {/* Right side */}
          <div className="flex gap-2 text-white text-sm lg:text-base font-normal">
            <button className="border p-2 hover:bg-gray-700 transition-colors rounded whitespace-nowrap">
              New customer? Start here
            </button>
            <button className="border flex items-center gap-1 p-2 hover:bg-gray-700 transition-colors rounded whitespace-nowrap">
              Become A Seller
              <ChevronDown width={20} height={20} color="#fff" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
