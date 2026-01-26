"use client";

import { City, Country, locationData, Mall } from "@/src/data/locationData";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function CategoryNavbar() {
  const [country, setCountry] = useState<Country | null>(null);
  const [city, setCity] = useState<City | null>(null);
  const [mall, setMall] = useState<Mall | null>(null);
  return (
    <div className="flex items-center gap-2 bg-[#3f4044] px-2 py-1 text-white text-sm overflow-x-auto">
      {/* ALL */}
      <button className="flex items-center gap-1 bg-[#4d4f54] px-3 py-1 rounded">
        ☰ All
      </button>

      {/* COUNTRY */}
      <Dropdown
        label={country?.name || "Country"}
        items={locationData.map((c) => c.name)}
        onSelect={(name) => {
          const selected = locationData.find((c) => c.name === name)!;
          setCountry(selected);
          setCity(null);
          setMall(null);
        }}
      />

      {/* CITY */}
      {country && (
        <Dropdown
          label={city?.name || "City"}
          items={country.cities.map((c) => c.name)}
          onSelect={(name) => {
            const selected = country.cities.find((c) => c.name === name)!;
            setCity(selected);
            setMall(null);
          }}
        />
      )}

      {/* MALL */}
      {city && (
        <Dropdown
          label={mall?.name || "Malls"}
          items={city.malls.map((m) => m.name)}
          onSelect={(name) => {
            const selected = city.malls.find((m) => m.name === name)!;
            setMall(selected);
          }}
        />
      )}

      {/* CATEGORY */}
      {mall && (
        <Dropdown
          label="Fashion & Apparel"
          items={mall.categories["Fashion & Apparel"]}
          onSelect={() => {}}
        />
      )}
    </div>
  );
}

/* 🔽 Reusable Dropdown */
function Dropdown({
  label,
  items,
  onSelect,
}: {
  label: string;
  items: string[];
  onSelect: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 bg-[#4d4f54] px-3 py-1 rounded whitespace-nowrap"
      >
        {label}
        <ChevronDown size={14} />
      </button>

      {open && (
        <div className="absolute top-full left-0 mt-1 bg-white text-black rounded shadow-lg min-w-[180px] z-50">
          {items.map((item) => (
            <div
              key={item}
              onClick={() => {
                onSelect(item);
                setOpen(false);
              }}
              className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
