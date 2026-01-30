"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

export default function ProductImageSlider({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  return (
    <div className="relative group">
      <img src={images[index]} className="w-full h-64 object-cover" alt="" />

      <button
        onClick={() => setIndex((p) => (p === 0 ? images.length - 1 : p - 1))}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white p-1 rounded-full opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <button
        onClick={() => setIndex((p) => (p + 1) % images.length)}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white p-1 rounded-full opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-4 h-4" />
      </button>

      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
        {images.map((_, i) => (
          <span
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full cursor-pointer transition-all ${
              i === index ? "bg-white w-6" : "bg-white/60 w-2"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
