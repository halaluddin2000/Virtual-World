"use client";

import { Product } from "@/src/data/types";
import { Star } from "lucide-react";

export default function ProductCard({
  product,
  children,
}: {
  product: Product;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {children}

      <div className="p-4">
        {/* Colors */}
        {/* Colors */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1 mb-2">
            {product.colors.map((color, i) => (
              <span
                key={i}
                className="w-5 h-5 rounded-full border"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

        {/* Discount + Rating */}
        <div className="flex items-center gap-2 mb-3">
          {product.discount && (
            <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded">
              {product.discount}
            </span>
          )}

          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.round((product.reviews ?? 0) / 20)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
            {product.reviews && (
              <span className="text-xs text-gray-600">
                ({product?.reviews})
              </span>
            )}
          </div>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-2">
          <span className="text-lg font-semibold">
            {product.currency} {product?.price}
          </span>
          <span className="text-sm line-through text-gray-400 ml-auto">
            {product.currency} {product.originalPrice}
          </span>
        </div>

        {/* Name */}
        <h3 className="text-sm font-medium line-clamp-2 mb-3">
          {product.name}
        </h3>

        {/* Seller */}
        {product.seller && (
          <div className="text-xs text-gray-500 mb-3">
            Sold by <b>{product.seller}</b>
          </div>
        )}

        {/* Button */}
        <button className="w-full bg-[#E7F9EF] text-[#3CAE99] py-2 rounded-full text-sm hover:bg-[#d5f3eb]">
          Add To Cart
        </button>
      </div>
    </div>
  );
}
