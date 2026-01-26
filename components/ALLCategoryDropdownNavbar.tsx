"use client";

import { ChevronDown, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type Category = {
  name: string;
  slug: string;
};

const categories: Category[] = [
  { name: "Fruits & Vegetables", slug: "fruits" },
  { name: "Grocery", slug: "grocery" },
  { name: "Meat & Fish", slug: "meat-fish" },
  { name: "Beverages", slug: "beverages" },
  { name: "Personal Care", slug: "personal-care" },
];

export default function ALLCategoryDropdownNavbar() {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Button */}
      <button
        type="button"
        className="flex items-center gap-2 px-4 py-2 bg-white text-white rounded"
      >
        <LayoutGrid size={18} />
        <span>All Category</span>
        <ChevronDown size={16} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute left-0 top-full mt-2 w-56 bg-white border rounded shadow-lg z-50">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="block px-4 py-2 text-sm hover:bg-green-50 hover:text-green-600 transition"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
