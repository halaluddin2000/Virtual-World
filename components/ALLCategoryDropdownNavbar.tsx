"use client";

import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";

type Category = {
  name: string;
  slug: string;
};

const categories: Category[] = [
  { name: "ALL CATEGORIES", slug: "all" },
  { name: "Fruits & Vegetables", slug: "fruits" },
  { name: "Grocery", slug: "grocery" },
  { name: "Meat & Fish", slug: "meat-fish" },
  { name: "Beverages", slug: "beverages" },
];

export default function ALLCategoryDropdownNavbar() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Category>(categories[0]);

  return (
    <div className="relative ">
      {/* Search bar */}
      <div className="flex h-10 rounded-lg overflow-hidden bg-white border-l">
        {/* Category button */}
        <div className="relative">
          <Button
            type="button"
            onClick={() => setOpen(!open)}
            className="
              h-10 bg-white text-black px-2
              hover:bg-white hover:text-black
              focus-visible:ring-0 text-sm
            "
          >
            {selected.name}
            <ChevronDown size={14} />
          </Button>
        </div>

        {/* Search icon */}
        <div className="h-10 w-12 border-l-2 border-black bg-[#FFA800] flex items-center justify-center">
          <Search size={20} />
        </div>
      </div>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-full mt-1 w-56 bg-white border rounded shadow-lg z-50">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => {
                setSelected(cat);
                setOpen(false);
              }}
              className="block w-full text-left  px-3 py-2 text-sm hover:bg-gray-100"
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
