"use client";

import { ChevronLeft, ChevronRight, Heart, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMallFilter } from "./context/MallFilterContext";

// Types
interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviews: number;
  colors: string[];
  isNewArrival?: boolean;
  discount?: number;
  brand?: string;
}

interface Subcategory {
  id: string;
  name: string;
  products: Product[];
}

// Product Card Component
function ProductCard({ product }: { product: Product }) {
  const [liked, setLiked] = useState(false);
  const discount =
    product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0;

  return (
    <div className="group">
      {/* Image Container */}
      <div className="relative rounded-xl overflow-hidden bg-gray-100 mb-4">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.title}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
        />

        {/* Discount Badge */}
        {discount > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            -{discount}%
          </div>
        )}

        {/* New Arrival Badge */}
        {product.isNewArrival && (
          <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full">
            NEW
          </div>
        )}

        {/* Like Button */}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center transition shadow-md"
        >
          <Heart
            className={`w-4 h-4 ${
              liked ? "fill-red-500 text-red-500" : "text-gray-600"
            }`}
          />
        </button>
      </div>
      {/* Product Info */}
      <div className="space-y-3">
        {/* Title */}
        <div>
          <h3 className="font-semibold text-sm text-gray-800 line-clamp-2 group-hover:text-orange-600 transition">
            {product.title}
          </h3>

          {/* Brand */}
          {product.brand && (
            <p className="text-xs text-gray-500 mt-1">{product.brand}</p>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-bold text-orange-600">
              {product.currency} {product.price}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-sm text-gray-400 line-through">
                {product.currency} {product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600">({product.reviews})</span>
        </div>

        {/* Colors */}
        <div className="flex gap-1">
          {product.colors.slice(0, 5).map((color, idx) => (
            <div
              key={idx}
              className="w-6 h-6 rounded-full border-2 border-gray-200 cursor-pointer hover:border-orange-500 transition"
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
          {product.colors.length > 5 && (
            <div className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs text-gray-500">
              +{product.colors.length - 5}
            </div>
          )}
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold h-10 rounded-lg transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}
// Main Component
export default function SubcategoryWithProducts() {
  const {
    selectedMall,
    selectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
  } = useMallFilter();

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Get subcategories
  const getSubcategories = (): Subcategory[] => {
    if (selectedCategory && selectedCategory.subcategories) {
      return selectedCategory.subcategories;
    }

    if (selectedMall) {
      const fashionCategory = selectedMall.categories.find(
        (cat) =>
          cat.name === "Fashion & Apparel" || cat.name.includes("Fashion"),
      );

      if (fashionCategory && fashionCategory.subcategories) {
        return fashionCategory.subcategories;
      }
    }

    // Default subcategories with sample products
    return [
      {
        id: "womens",
        name: "Women's Apparel",
        products: [
          {
            id: "w1",
            title: "Summer Maxi Dress",
            image: "/api/placeholder/400/500",
            price: 189,
            originalPrice: 249,
            currency: "AED",
            rating: 4.5,
            reviews: 234,
            colors: ["#FF69B4", "#87CEEB", "#FFD700"],
            isNewArrival: true,
            brand: "Zara",
          },
          {
            id: "w2",
            title: "Elegant Evening Gown",
            image: "/api/placeholder/400/500",
            price: 399,
            originalPrice: 599,
            currency: "AED",
            rating: 4.8,
            reviews: 567,
            colors: ["#000000", "#8B4513", "#4B0082"],
            brand: "H&M",
          },
        ],
      },
      {
        id: "mens",
        name: "Men's Apparel",
        products: [
          {
            id: "m1",
            title: "Casual Cotton Shirt",
            image: "/api/placeholder/400/500",
            price: 89,
            originalPrice: 129,
            currency: "AED",
            rating: 4.3,
            reviews: 189,
            colors: ["#0000FF", "#FFFFFF", "#FF0000"],
            isNewArrival: true,
            brand: "Nike",
          },
        ],
      },
    ];
  };

  const subcategories = getSubcategories();

  // Get all products
  const getAllProducts = (): Product[] => {
    return subcategories.flatMap((sub) => sub.products);
  };

  // Get filtered products
  const getFilteredProducts = (): Product[] => {
    if (!selectedSubcategory || selectedSubcategory === "all") {
      return getAllProducts();
    }

    const subcategory = subcategories.find(
      (sub) => sub.id === selectedSubcategory,
    );
    return subcategory?.products || [];
  };

  const filteredProducts = getFilteredProducts();

  // Handle scroll
  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

    const tolerance = 1;
    setShowLeftArrow(scrollLeft > tolerance);

    const isAtEnd =
      Math.abs(scrollLeft - (scrollWidth - clientWidth)) <= tolerance;
    setShowRightArrow(!isAtEnd);
  };

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;

    const scrollAmount = 300;
    const newScrollLeft =
      direction === "left"
        ? scrollRef.current.scrollLeft - scrollAmount
        : scrollRef.current.scrollLeft + scrollAmount;

    scrollRef.current.scrollTo({
      left: newScrollLeft,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!scrollRef.current) return;

    const container = scrollRef.current;
    const handleContainerScroll = () => {
      handleScroll();
    };

    container.addEventListener("scroll", handleContainerScroll);
    handleScroll();

    return () => {
      container.removeEventListener("scroll", handleContainerScroll);
    };
  }, [subcategories]);

  return (
    <div className="w-full bg-white">
      {/* Subcategory Filter Section */}
      <div className="w-full border-y border-gray-200 py-4 bg-gray-50">
        <div className="max-w-[1920px] mx-auto px-4">
          {/* Section Header */}
          <div className="mb-4">
            <h3 className="text-xl font-bold text-gray-800">
              Fashion & Apparel Categories
            </h3>
            <p className="text-sm text-gray-600">
              {filteredProducts.length} products available
            </p>
          </div>

          {/* Subcategories with Fixed "All" */}
          <div className="flex items-center gap-3">
            {/* All Button (Fixed) */}
            <button
              onClick={() => setSelectedSubcategory("all")}
              className={`flex-shrink-0 px-6 py-3 rounded-xl border-2 font-semibold transition-all ${
                !selectedSubcategory || selectedSubcategory === "all"
                  ? "bg-gradient-to-br from-orange-500 to-orange-600 border-orange-600 text-white shadow-lg scale-105"
                  : "bg-white border-gray-200 text-gray-700 hover:border-orange-300 hover:bg-orange-50"
              }`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-sm">All</span>
                <span className="text-xs opacity-90">
                  {getAllProducts().length} items
                </span>
              </div>
            </button>

            {/* Scrollable Categories Container */}
            <div className="relative flex-1">
              {/* Left Arrow */}
              {isClient && showLeftArrow && (
                <button
                  onClick={() => scroll("left")}
                  className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all"
                  aria-label="Scroll left"
                >
                  <ChevronLeft className="w-5 h-5 text-gray-700" />
                </button>
              )}

              {/* Scrollable Container */}
              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide scroll-smooth"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {subcategories.map((item) => {
                  const isActive = selectedSubcategory === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedSubcategory(item.id)}
                      className={`flex-shrink-0 min-w-[160px] px-4 py-3 rounded-xl border-2 transition-all ${
                        isActive
                          ? "bg-gradient-to-br from-orange-50 to-orange-100 border-orange-500 shadow-md scale-105"
                          : "bg-white border-gray-200 hover:border-orange-300 hover:bg-orange-50"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span
                          className={`text-sm font-semibold ${
                            isActive ? "text-orange-600" : "text-gray-800"
                          }`}
                        >
                          {item.name}
                        </span>
                        <span
                          className={`text-xs ${
                            isActive ? "text-orange-600" : "text-gray-500"
                          }`}
                        >
                          {item.products.length} items
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Arrow */}
              {isClient && showRightArrow && (
                <button
                  onClick={() => scroll("right")}
                  className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-all"
                  aria-label="Scroll right"
                >
                  <ChevronRight className="w-5 h-5 text-gray-700" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Products Grid Section */}
      <div className="max-w-[1920px] mx-auto px-4 py-8">
        {/* Selected Category Info */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {selectedSubcategory === "all" || !selectedSubcategory
              ? "All Products"
              : subcategories.find((s) => s.id === selectedSubcategory)?.name ||
                "Products"}
          </h2>
          <p className="text-sm text-gray-600 mt-1">
            Showing {filteredProducts.length} products
          </p>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-block p-6 bg-gray-100 rounded-full mb-4">
              <svg
                className="w-16 h-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No Products Found
            </h3>
            <p className="text-gray-600">Try selecting a different category</p>
          </div>
        )}
      </div>

      {/* Hide scrollbar CSS */}
      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
