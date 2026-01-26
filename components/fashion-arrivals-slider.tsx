"use client";

import React, {useState, useRef} from "react";
import {ChevronLeft, ChevronRight, Star} from "lucide-react";

type Product = {
    id: number;
    name: string;
    price: string;
    originalPrice: string;
    currency: string;
    discount: string;
    badge: "NEW" | "TRENDING";
    badgeColor: "blue" | "orange";
    seller: string;
    reviews: number;
    colors: string[];
    images: string[];
};

const FashionCarousel: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<string>("All");
    const [imageIndices, setImageIndices] = useState<Record<number, number>>({});
    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const scrollRef = useRef<HTMLDivElement>(null);
    const categoryScrollRef = useRef<HTMLDivElement>(null);

    const categories: string[] = [
        "All",
        "Men",
        "Women",
        "Kids",
        "Accessories",
        "Shoes",
        "Bags",
        "Watches",
        "Jewelry",
        "Sports",
    ];

    const products: Product[] = [
        {
            id: 1,
            name: "Premium Cotton T-Shirt with Comfortable Fit",
            price: "1,299",
            originalPrice: "2,599",
            currency: "AED",
            discount: "50% OFF",
            badge: "NEW",
            badgeColor: "blue",
            seller: "Fashion Hub",
            reviews: 234,
            colors: ["#000000", "#FFFFFF", "#FF0000"],
            images: [
                "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
                "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400",
                "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
            ],
        },
        {
            id: 2,
            name: "Stylish Denim Jacket for All Seasons",
            price: "2,499",
            originalPrice: "4,999",
            currency: "AED",
            discount: "50% OFF",
            badge: "TRENDING",
            badgeColor: "orange",
            seller: "Denim World",
            reviews: 456,
            colors: ["#1E3A8A", "#000000", "#6B7280"],
            images: [
                "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
                "https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=400",
                "https://images.unsplash.com/photo-1601762603339-fd61e28b698a?w=400",
            ],
        },
        {
            id: 3,
            name: "Elegant Summer Dress with Floral Pattern",
            price: "1,899",
            originalPrice: "3,799",
            currency: "AED",
            discount: "50% OFF",
            badge: "NEW",
            badgeColor: "blue",
            seller: "Style Boutique",
            reviews: 189,
            colors: ["#FFC0CB", "#E0E0E0", "#FFD700"],
            images: [
                "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
                "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
                "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
            ],
        },
        {
            id: 4,
            name: "Classic Leather Sneakers for Everyday Wear",
            price: "3,499",
            originalPrice: "6,999",
            currency: "AED",
            discount: "50% OFF",
            badge: "TRENDING",
            badgeColor: "orange",
            seller: "Shoe Paradise",
            reviews: 678,
            colors: ["#FFFFFF", "#000000", "#8B4513"],
            images: [
                "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400",
                "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400",
                "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400",
            ],
        },
        {
            id: 5,
            name: "Casual Chino Pants with Perfect Fit",
            price: "1,599",
            originalPrice: "3,199",
            currency: "AED",
            discount: "50% OFF",
            badge: "NEW",
            badgeColor: "blue",
            seller: "Casual Wear",
            reviews: 312,
            colors: ["#D2B48C", "#000000", "#2F4F4F"],
            images: [
                "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400",
                "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400",
                "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400",
            ],
        },
        {
            id: 6,
            name: "Premium Hooded Sweatshirt Winter Collection",
            price: "2,199",
            originalPrice: "4,399",
            currency: "AED",
            discount: "50% OFF",
            badge: "TRENDING",
            badgeColor: "orange",
            seller: "Winter Wear",
            reviews: 523,
            colors: ["#808080", "#000000", "#1E3A8A"],
            images: [
                "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400",
                "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=400",
                "https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?w=400",
            ],
        },
        {
            id: 7,
            name: "Luxury Designer Handbag Collection",
            price: "4,999",
            originalPrice: "9,999",
            currency: "AED",
            discount: "50% OFF",
            badge: "NEW",
            badgeColor: "blue",
            seller: "Luxury Bags",
            reviews: 892,
            colors: ["#8B4513", "#000000", "#C19A6B"],
            images: [
                "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400",
                "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=400",
                "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400",
            ],
        },
        {
            id: 8,
            name: "Sports Running Shoes Pro Edition",
            price: "2,999",
            originalPrice: "5,999",
            currency: "AED",
            discount: "50% OFF",
            badge: "TRENDING",
            badgeColor: "orange",
            seller: "Sports Gear",
            reviews: 1234,
            colors: ["#FF4500", "#000000", "#FFFFFF"],
            images: [
                "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
                "https://images.unsplash.com/photo-1605348532760-6753d2c43329?w=400",
                "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400",
            ],
        },
    ];

    const itemsPerView = 4; // Number of items visible at once
    const maxIndex = Math.max(0, products.length - itemsPerView);

    // Navigate carousel with index control
    const navigateCarousel = (direction: "prev" | "next") => {
        setCurrentIndex((prev) => {
            if (direction === "next") {
                return prev >= maxIndex ? 0 : prev + 1;
            } else {
                return prev <= 0 ? maxIndex : prev - 1;
            }
        });
    };

    // Scroll product images
    const handleProductImageScroll = (productId: number, direction: "prev" | "next") => {
        const product = products.find((p) => p.id === productId);
        if (!product) return;

        const currentImageIndex = imageIndices[productId] || 0;
        const totalImages = product.images.length;

        let newIndex: number;
        if (direction === "next") {
            newIndex = (currentImageIndex + 1) % totalImages;
        } else {
            newIndex = currentImageIndex === 0 ? totalImages - 1 : currentImageIndex - 1;
        }

        setImageIndices((prev) => ({...prev, [productId]: newIndex}));
    };

    return (
        <div className="w-full">
            <div className="relative max-w-[1920px] mx-auto px-4 py-1">
            <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 md:mb-6">
                <div className="flex items-center gap-2 md:gap-3">
                    <div
                        className="w-8 h-8 md:w-10 md:h-10 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-5 h-5 md:w-6 md:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path
                                d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-lg md:text-xl font-bold text-gray-900">New Arrivals in Fashion &
                            Apparels</h2>
                        <p className="text-xs md:text-sm text-gray-500">HLife / New Arrivals based on Latest Trends</p>
                    </div>
                </div>

                {/* Categories */}
                <div className="flex items-center gap-2 md:gap-4 flex-1 mx-4 md:mx-8" style={{maxWidth: "500px"}}>
                    <button
                        onClick={() => categoryScrollRef.current?.scrollBy({left: -200, behavior: "smooth"})}
                        className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full flex-shrink-0"
                    >
                        <ChevronLeft className="w-4 h-4 md:w-5 md:h-5"/>
                    </button>

                    <div ref={categoryScrollRef}
                         className="flex gap-3 md:gap-6 overflow-x-auto scrollbar-hide scroll-smooth flex-1">
                        {categories.map((category, index) => (
                            <button
                                key={`${category}-${index}`}
                                onClick={() => setActiveCategory(category)}
                                className={`pb-1 px-1.5 md:px-2 whitespace-nowrap text-sm md:text-base font-medium transition-colors ${
                                    activeCategory === category
                                        ? "text-teal-600 border-b-2 border-teal-600"
                                        : "text-gray-600 hover:text-gray-900"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => categoryScrollRef.current?.scrollBy({left: 200, behavior: "smooth"})}
                        className="p-1.5 md:p-2 hover:bg-gray-100 rounded-full flex-shrink-0"
                    >
                        <ChevronRight className="w-4 h-4 md:w-5 md:h-5"/>
                    </button>
                </div>

                <button
                    className="hidden md:flex text-teal-600 hover:text-teal-700 font-medium items-center gap-1 flex-shrink-0">
                    View All <ChevronLeft className="w-4 h-4 md:w-5 md:h-5" onClick={() => navigateCarousel("prev")}/>
                    <ChevronRight className="w-4 h-4" onClick={() => navigateCarousel("next")}/>
                </button>
            </div>

            {/* Product Carousel */}
            <div className="relative">
                <div className="overflow-hidden px-6 md:px-12">
                    <div
                        className="flex gap-3 md:gap-4 transition-transform duration-500 ease-in-out"
                        style={{
                            transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
                        }}
                    >
                        {products.map((product) => {
                            const currentImageIndex = imageIndices[product.id] || 0;
                            return (
                                <div
                                    key={product.id}
                                    className="flex-none bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
                                    style={{width: `calc(${100 / itemsPerView}% - ${(3 * (itemsPerView - 1)) / itemsPerView}px)`}}
                                >
                                    {/* Product Image */}
                                    <div className="relative group">
                                        <img
                                            src={product.images[currentImageIndex]}
                                            alt={product.name}
                                            className="w-full h-64 md:h-80 object-cover"
                                        />
                                        {/* Image Arrows */}
                                        <button
                                            onClick={() => handleProductImageScroll(product.id, "prev")}
                                            className="absolute left-2 top-[90%] -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                                        >
                                            <ChevronLeft className="w-4 h-4 text-gray-700"/>
                                        </button>
                                        <button
                                            onClick={() => handleProductImageScroll(product.id, "next")}
                                            className="absolute right-2 top-[90%] -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                                        >
                                            <ChevronRight className="w-4 h-4 text-gray-700"/>
                                        </button>

                                        {/* Image Indicators */}
                                        <div
                                            className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {product.images.map((_, idx) => (
                                                <button
                                                    key={idx}
                                                    onClick={() => setImageIndices((prev) => ({
                                                        ...prev,
                                                        [product.id]: idx
                                                    }))}
                                                    className={`w-2 h-2 rounded-full transition-all ${
                                                        idx === currentImageIndex ? "bg-white w-6" : "bg-white/60 hover:bg-white/80"
                                                    }`}
                                                />
                                            ))}
                                        </div>

                                        {/* Badges */}
                                        <div className="absolute top-2 left-2 flex gap-2">
                                            <span
                                                className={`${
                                                    product.badgeColor === "blue" ? "bg-blue-600" : "bg-orange-500"
                                                } text-white text-xs font-bold px-2 py-1 rounded`}
                                            >
                                                {product.badge}
                                            </span>
                                            {/*<span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">*/}
                                            {/*    {product.discount}*/}
                                            {/*</span>*/}
                                        </div>
                                    </div>

                                    {/* Product Info */}
                                    <div className="p-4">
                                        {/* Colors */}
                                        <div className="flex items-center gap-1 mb-2">
                                            {product.colors.map((color, idx) => (
                                                <div
                                                    key={idx}
                                                    className="w-5 h-5 rounded-full border border-gray-300"
                                                    style={{backgroundColor: color}}
                                                />
                                            ))}
                                            <span className="text-xs text-gray-600 ml-1">+3</span>
                                        </div>

                                        {/* Discount Badge & Rating */}
                                        <div className="flex items-center gap-2 mb-3">
                                            <span
                                                className="bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded">
                                                {product.discount}
                                            </span>
                                            <div className="flex items-center gap-1">
                                                <div className="flex">
                                                    {[...Array(5)].map((_, idx) => (
                                                        <Star key={idx}
                                                              className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400"/>
                                                    ))}
                                                </div>
                                                <span
                                                    className="text-xs text-gray-700 font-medium">5.0 ({product.reviews} reviews)</span>
                                            </div>
                                        </div>

                                        {/* Price Section */}
                                        <div className="mb-3">
                                            <div className="flex items-baseline gap-2">
                                               <span className="font-alatsi-price text-gray-900">
  {product.currency} {product.price}
</span>

                                                <span className="text-sm text-gray-400">/pcs</span>
                                                <span
                                                    className="
    text-[16px]
    font-normal
    tracking-[0.1em]
    leading-[1]
    align-middle
    text-gray-400
    line-through
    ml-auto
    font-alatsi
  "

                                                >
  {product.currency} {product.originalPrice}
</span>

                                            </div>
                                        </div>

                                        {/* Product Name */}
                                        <h3
                                            className="
    text-[18px]
    font-normal
    tracking-[0]
    leading-[1]
    text-gray-900
    mb-3
    font-alatsi
    line-clamp-2
  "

                                        >
                                            {product.name}
                                        </h3>


                                        {/* Store Info */}
                                        <div
                                            className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
                                            <div className="flex items-center gap-2">
                                                <div
                                                    className="w-6 h-6 bg-gradient-to-br from-blue-400 to-purple-500 rounded flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-3.5 h-3.5 text-white" fill="currentColor"
                                                         viewBox="0 0 20 20">
                                                        <path
                                                            d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                                                    </svg>
                                                </div>
                                                <div className="flex flex-col">
                                                    <span
                                                        className="text-xs font-semibold text-gray-900 uppercase">{product.seller}</span>
                                                    <span
                                                        className="text-xs text-gray-500">United Arab Emirates | Ajman</span>
                                                </div>
                                            </div>
                                            <button
                                                className="text-xs text-blue-600 hover:text-blue-700 font-medium whitespace-nowrap">
                                                Visit Store &gt;
                                            </button>
                                        </div>

                                        {/* Add to Cart Button */}
                                        <button
                                            className="w-full bg-[#E7F9EF] text-[#3CAE99] text-sm py-2 rounded-full hover:bg-[#d5f3eb] transition-colors flex items-center justify-center gap-2 font-alatsi"
                                        >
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
                        })}
                    </div>
                </div>
            </div>
        </div>
        </div>
    );
};

export default FashionCarousel;