"use client";

import { getTotalMallItems, mallData } from "@/src/data/mallData";
import { Category, City, Country, Mall } from "@/src/data/types";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

/* ------------------ Reusable Dropdown ------------------ */
function Dropdown<T>({
  label,
  items,
  onSelect,
  renderItem,
  disabled = false,
}: {
  label: string;
  items: T[];
  onSelect: (item: T) => void;
  renderItem: (item: T) => string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative ">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className={`flex items-center text-base font-normal gap-2 px-3 py-2 rounded border  text-white whitespace-nowrap
        `}
      >
        {label}
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className="absolute text-lg font-normal left-0 top-full mt-1 bg-white text-black rounded shadow-lg min-w-[220px] z-50">
          {items.map((item, i) => (
            <div
              key={i}
              onClick={() => {
                onSelect(item);
                setOpen(false);
              }}
              className="px-3 py-3 hover:bg-gray-100 cursor-pointer text-base font-normal"
            >
              {renderItem(item)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------ Main Component ------------------ */
export default function MallFilter() {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedMall, setSelectedMall] = useState<Mall | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );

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

  /* ------------------ UI ------------------ */
  return (
    <div className="w-full mt-2 bg-[#3f4044] border-b-2 ">
      <div className="relative max-w-[1920px] mx-auto px-4 py-1">
        {/* Make this container overflow-x-visible so dropdowns are not clipped */}
        <div className="flex mx-auto max-w-[97%] gap-32 items-center justify-between">
          <div className="flex items-center gap-4 px-3 py-2 text-sm overflow-x-visible">
            {/* ALL */}
            <div className="flex items-center  gap-2 p-2 text-lg font-normal border text-white rounded">
              ☰ <h2>All</h2>
            </div>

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
              disabled={!selectedCountry}
              onSelect={handleCitySelect}
              renderItem={(c) => c.name}
            />

            {/* MALL */}
            <Dropdown
              label={selectedMall?.name || "Malls"}
              items={selectedCity?.malls || []}
              disabled={!selectedCity}
              onSelect={handleMallSelect}
              renderItem={(m) => `${m.name} (${getTotalMallItems(m)})`}
            />

            {/* FASHION & APPAREL */}
            <Dropdown
              label={
                selectedSubcategory
                  ? selectedCategory?.subcategories.find(
                      (s) => s.id === selectedSubcategory,
                    )?.name || "Fashion & Apparel"
                  : "Fashion & Apparel"
              }
              items={selectedCategory?.subcategories || []}
              disabled={!selectedMall}
              onSelect={(s) => setSelectedSubcategory(s.id)}
              renderItem={(s) => `${s.name} (${s.itemCount})`}
            />
            <div className="flex items-center gap-2 px-3 py-2 text-base font-normal border text-white rounded">
              All
              <ChevronDown width={20} height={20} color="#ffff" />
            </div>
          </div>
          <div className="flex gap-2 text-white text-base  font-normal">
            <h2 className="border p-1 ">New customer? Start here</h2>
            <h2 className="border flex items-center gap-1 p-1">
              Become A Seller{" "}
              <ChevronDown width={20} height={20} color="#ffff" />
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
}
