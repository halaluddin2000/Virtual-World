"use client";

import { useState } from "react";

interface PriceRange {
  id: string;
  label: string;
}

const priceRanges: PriceRange[] = [
  { id: "all", label: "All Prices" },
  { id: "1", label: "0.10 – 5" },
  { id: "2", label: "5.01 – 10" },
  { id: "3", label: "10.01 – 25" },
  { id: "4", label: "25.01 – 50" },
  { id: "5", label: "50.01 – 100" },
  { id: "6", label: "100+" },
];

export default function PriceRangeCarousel() {
  const [active, setActive] = useState("all");

  return (
    <div className="w-full bg-white border-b">
      <div className="max-w-7xl mx-auto px-4 py-4 flex gap-3 overflow-x-auto">
        {priceRanges.map((range) => (
          <button
            key={range.id}
            onClick={() => setActive(range.id)}
            className={`shrink-0 px-5 py-2 rounded-full border text-sm font-medium transition ${
              active === range.id
                ? "bg-green-100 border-green-500 text-green-700"
                : "bg-white border-gray-300 hover:bg-gray-50"
            }`}
          >
            {range.label}
          </button>
        ))}
      </div>
    </div>
  );
}
