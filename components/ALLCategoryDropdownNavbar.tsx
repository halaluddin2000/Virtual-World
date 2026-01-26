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

export default function SearchWithCategory() {
  const [open, setOpen] = useState<boolean>(false);
  const [selected, setSelected] = useState<Category>(categories[0]);

  return (
    <div className="relative max-w-xl rounded-r-lg">
      {/* Search Container */}
      <div className="flex items-end  h-12 border overflow-hidden bg-white">
        {/* Category Dropdown */}
        <div className="relative border">
          <Button
            type="button"
            onClick={() => setOpen(!open)}
            className="flex items-center gap-2 h-12 bg-white px-2 text-lg text-black
             hover:bg-white hover:text-black focus-visible:ring-0"
          >
            <span className="whitespace-nowrap">{selected.name}</span>
            <ChevronDown size={14} />
          </Button>

          {open && (
            <div className="absolute left-0 top-full mt-1 w-48 bg-white border rounded shadow-lg z-50">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => {
                    setSelected(cat);
                    setOpen(false);
                  }}
                  className="block w-full text-left px-3 py-2 text-sm"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          )}
        </div>
        <Button
          className="h-12  w-20 bg-[#FFA800] text-black
             border-l-2 border-black
             rounded-r-lg rounded-l-none"
        >
          <Search size={22} />
        </Button>
      </div>
    </div>
  );
}
