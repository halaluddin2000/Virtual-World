"use client";

import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import { useMallFilter } from "./context/MallFilterContext";

// Product Interface
interface Product {
  id: string;
  title: string;
  image: string;
  images?: string[];
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviews: number;
  colors: string[];
  isNewArrival?: boolean;
  discount?: number;
  brand?: string;
  subcategoryId?: string;
  seller?: string;
  location?: string;
}

// Product Card Component with FashionCarousel Design
function ProductCard({ product }: { product: Product }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = product.images || [
    product.image,
    product.image,
    product.image,
  ];

  const discount =
    product.discount ||
    (product.originalPrice && product.originalPrice > product.price
      ? Math.round(
          ((product.originalPrice - product.price) / product.originalPrice) *
            100,
        )
      : 0);

  const handleImageScroll = (direction: "prev" | "next") => {
    if (direction === "next") {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    } else {
      setCurrentImageIndex((prev) =>
        prev === 0 ? images.length - 1 : prev - 1,
      );
    }
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="relative group">
        <img
          src={images[currentImageIndex] || "/api/placeholder/400/500"}
          alt={product.title}
          className="w-full h-64 md:h-80 object-cover"
        />

        {/* Image Navigation Arrows */}
        <button
          onClick={() => handleImageScroll("prev")}
          className="absolute left-2 top-[90%] -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
        >
          <ChevronLeft className="w-4 h-4 text-gray-700" />
        </button>
        <button
          onClick={() => handleImageScroll("next")}
          className="absolute right-2 top-[90%] -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
        >
          <ChevronRight className="w-4 h-4 text-gray-700" />
        </button>

        {/* Image Indicators */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === currentImageIndex
                  ? "bg-white w-6"
                  : "bg-white/60 hover:bg-white/80"
              }`}
            />
          ))}
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-2 flex gap-2">
          {product.isNewArrival && (
            <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
              -{discount}% OFF
            </span>
          )}
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        {/* Colors */}
        <div className="flex items-center gap-1 mb-2">
          {product.colors.slice(0, 3).map((color, idx) => (
            <div
              key={idx}
              className="w-5 h-5 rounded-full border border-gray-300"
              style={{ backgroundColor: color }}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-xs text-gray-600 ml-1">
              +{product.colors.length - 3}
            </span>
          )}
        </div>

        {/* Discount Badge & Rating */}
        <div className="flex items-center gap-2 mb-3">
          {discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
              {discount}% OFF
            </span>
          )}
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className={`w-2.5 h-2.5 ${
                    idx < Math.floor(product.rating)
                      ? "fill-yellow-400 text-yellow-400"
                      : "fill-gray-200 text-gray-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-700 font-medium">
              {product.rating.toFixed(1)} ({product.reviews} reviews)
            </span>
          </div>
        </div>

        {/* Price Section */}
        <div className="mb-3">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-semibold text-gray-900">
              {product.currency} {product.price}
            </span>
            <span className="text-sm text-gray-400">/pcs</span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-base text-gray-400 line-through ml-auto">
                {product.currency} {product.originalPrice}
              </span>
            )}
          </div>
        </div>

        {/* Product Name */}
        <h3 className="text-lg font-normal text-gray-900 mb-3 line-clamp-2 min-h-[3.5rem]">
          {product.title}
        </h3>

        {/* Store Info */}
        <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex items-center justify-center flex-shrink-0">
              <svg
                className="w-3.5 h-3.5 text-white"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-900 uppercase">
                {product.seller || product.brand || "Fashion Store"}
              </span>
              <span className="text-xs text-gray-500">
                {product.location || "United Arab Emirates | Ajman"}
              </span>
            </div>
          </div>
          <button className="text-xs text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap">
            Visit Store &gt;
          </button>
        </div>

        {/* Add to Cart Button */}
        <button className="w-full bg-[#E7F9EF] text-[#3CAE99] text-sm py-2 rounded-full hover:bg-[#d5f3eb] transition-colors flex items-center justify-center gap-2 font-medium">
          Add To Cart
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

// Main ProductGrid Component
export default function ProductGrid() {
  const {
    selectedMall,
    selectedCategory,
    selectedSubcategory,
    selectedPriceRange,
  } = useMallFilter();

  // Get all products
  const getAllProducts = (): Product[] => {
    let products: Product[] = [];

    if (selectedCategory && selectedCategory.subcategories) {
      products = selectedCategory.subcategories.flatMap((sub) =>
        sub.products.map((p) => ({ ...p, subcategoryId: sub.id })),
      );
    } else if (selectedMall) {
      products = selectedMall.categories.flatMap((cat) =>
        cat.subcategories.flatMap((sub) =>
          sub.products.map((p) => ({ ...p, subcategoryId: sub.id })),
        ),
      );
    } else {
      // Sample products with various prices
      products = [
        {
          id: "p1",
          title: "Premium Cotton T-Shirt with Comfortable Fit",
          image:
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
          images: [
            "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
            "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400",
            "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
          ],
          price: 25,
          originalPrice: 50,
          currency: "AED",
          rating: 4.5,
          reviews: 234,
          colors: ["#000000", "#FFFFFF", "#FF0000"],
          isNewArrival: true,
          brand: "Fashion Hub",
          seller: "Fashion Hub",
          location: "United Arab Emirates | Dubai",
          subcategoryId: "mens",
        },
        {
          id: "p2",
          title: "Stylish Denim Jacket for All Seasons",
          image:
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
          images: [
            "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
            "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400",
          ],
          price: 89,
          originalPrice: 150,
          currency: "AED",
          rating: 4.7,
          reviews: 456,
          colors: ["#1E3A8A", "#000000", "#6B7280"],
          isNewArrival: false,
          brand: "Denim World",
          seller: "Denim World",
          subcategoryId: "mens",
        },
        {
          id: "p3",
          title: "Elegant Summer Dress with Floral Pattern",
          image:
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
          images: [
            "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
            "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
          ],
          price: 189,
          originalPrice: 350,
          currency: "AED",
          rating: 4.8,
          reviews: 189,
          colors: ["#FFC0CB", "#E0E0E0", "#FFD700"],
          isNewArrival: true,
          brand: "Style Boutique",
          seller: "Style Boutique",
          subcategoryId: "womens",
        },
        {
          id: "p4",
          title: "Classic Leather Sneakers for Everyday Wear",
          image:
            "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
          price: 399,
          originalPrice: 699,
          currency: "AED",
          rating: 4.9,
          reviews: 678,
          colors: ["#FFFFFF", "#000000", "#8B4513"],
          isNewArrival: false,
          brand: "Shoe Paradise",
          seller: "Shoe Paradise",
          subcategoryId: "shoes",
        },
        {
          id: "p5",
          title: "Sports Running Shoes Pro Edition",
          image:
            "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
          price: 159,
          originalPrice: 299,
          currency: "AED",
          rating: 4.6,
          reviews: 1234,
          colors: ["#FF4500", "#000000", "#FFFFFF"],
          isNewArrival: true,
          brand: "Sports Gear",
          seller: "Sports Gear",
          subcategoryId: "sportswear",
        },
        {
          id: "p6",
          title: "Luxury Designer Handbag Collection",
          image:
            "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
          price: 2999,
          originalPrice: 4999,
          currency: "AED",
          rating: 4.9,
          reviews: 892,
          colors: ["#8B4513", "#000000", "#C19A6B"],
          isNewArrival: false,
          brand: "Luxury Bags",
          seller: "Luxury Bags",
          subcategoryId: "accessories",
        },
        {
          id: "p7",
          title: "Casual Chino Pants with Perfect Fit",
          image:
            "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
          price: 79,
          originalPrice: 150,
          currency: "AED",
          rating: 4.4,
          reviews: 312,
          colors: ["#D2B48C", "#000000", "#2F4F4F"],
          isNewArrival: true,
          brand: "Casual Wear",
          seller: "Casual Wear",
          subcategoryId: "kids",
        },
        {
          id: "p8",
          title: "Premium Hooded Sweatshirt Winter Collection",
          image:
            "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
          price: 1200,
          originalPrice: 2199,
          currency: "AED",
          rating: 4.7,
          reviews: 523,
          colors: ["#808080", "#000000", "#1E3A8A"],
          isNewArrival: false,
          brand: "Winter Wear",
          seller: "Winter Wear",
          subcategoryId: "accessories",
        },
      ];
    }

    return products;
  };

  // Filter products
  const getFilteredProducts = (): Product[] => {
    let products = getAllProducts();

    console.log("=== PRODUCT FILTERING START ===");
    console.log("Total products:", products.length);
    console.log("Selected subcategory:", selectedSubcategory);
    console.log("Selected price range:", selectedPriceRange);

    // Filter by subcategory
    if (selectedSubcategory && selectedSubcategory !== "all") {
      products = products.filter(
        (p) => p.subcategoryId === selectedSubcategory,
      );
      console.log(`After subcategory filter: ${products.length} products`);
    }

    // Filter by price range
    if (selectedPriceRange && selectedPriceRange.id !== "all") {
      console.log(
        `Filtering by price: ${selectedPriceRange.min} - ${selectedPriceRange.max} AED`,
      );

      products = products.filter((p) => {
        const inRange =
          p.price >= selectedPriceRange.min &&
          p.price <= selectedPriceRange.max;
        if (inRange) {
          console.log(`✓ ${p.title}: ${p.price} AED is in range`);
        }
        return inRange;
      });

      console.log(`After price filter: ${products.length} products`);
    }

    console.log("=== PRODUCT FILTERING END ===");
    return products;
  };

  const filteredProducts = getFilteredProducts();

  return (
    <div className="w-full bg-white">
      <div className="max-w-[1920px] mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
            <svg
              className="w-6 h-6 text-white"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
            </svg>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {selectedSubcategory && selectedSubcategory !== "all"
                ? `${selectedSubcategory} Products`
                : "New Arrivals in Fashion & Apparels"}
            </h2>
            <div className="flex items-center gap-3 mt-1">
              <p className="text-sm text-gray-500">
                Showing {filteredProducts.length} products
              </p>
              {selectedPriceRange && selectedPriceRange.id !== "all" && (
                <span className="text-xs bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full font-medium">
                  💰 {selectedPriceRange.currency} {selectedPriceRange.label}
                </span>
              )}
              {selectedSubcategory && selectedSubcategory !== "all" && (
                <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full font-medium">
                  📦 {selectedSubcategory}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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
            <p className="text-gray-600 mb-4">
              Try adjusting your filters to see more products
            </p>
            {selectedPriceRange && selectedPriceRange.id !== "all" && (
              <p className="text-sm text-gray-500">
                No products in range: {selectedPriceRange.currency}{" "}
                {selectedPriceRange.label}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
