"use client";

import ProductCard from "@/components/product/ProductCard";
import ProductImageSlider from "@/components/product/ProductImageSlider";
import { getNewArrivals } from "@/src/data/mallData";
import { mapMallProductToCarousel } from "@/src/utils/productMapper";

export default function FashionCarousel() {
  const products = getNewArrivals(12).map(mapMallProductToCarousel);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p}>
          <ProductImageSlider images={p.images} />
        </ProductCard>
      ))}
    </div>
  );
}
