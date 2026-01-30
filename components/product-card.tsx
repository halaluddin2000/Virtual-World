"use client";

import { Button } from "@/components/ui/button";
import { Heart, Star } from "lucide-react";
import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  colors?: string[];
  rating?: number;
  reviews?: number;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100,
  );

  return (
    <div className="group">
      <div className="relative rounded-xl overflow-hidden bg-muted mb-4">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
        />

        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
            -{discount}%
          </div>
        )}

        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition"
        >
          <Heart
            className={`w-4 h-4 ${liked ? "fill-destructive text-destructive" : "text-foreground"}`}
          />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-sm text-foreground line-clamp-2 group-hover:text-primary transition">
            {product.name}
          </h3>

          <div className="flex items-center gap-2 mt-1">
            <span className="text-lg font-bold text-primary">
              AED {product.price}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-sm text-foreground/50 line-through">
                AED {product.originalPrice}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}`}
              />
            ))}
          </div>
          <span className="text-xs text-foreground/60">
            ({product.reviews})
          </span>
        </div>

        <div className="flex gap-1">
          {product.colors.map((color, idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-full border-2 border-border cursor-pointer hover:border-primary transition"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-sm h-9 rounded-lg">
          Add to Cart
        </Button>
      </div>
    </div>
  );
}
