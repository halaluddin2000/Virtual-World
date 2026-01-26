"use client"

import {
    Truck,
    CheckCircle2,
    Lock,
    Headphones,
    ChevronLeft,
    ChevronRight,
} from "lucide-react"
import { useState, useRef } from "react"

type Category = {
    id: number
    name: string
    image: string
    color: string
}

type Badge = {
    icon: React.ElementType
    title: string
    desc: string
}

const categories: Category[] = [
    { id: 1, name: "MALLS", image: "🏬", color: "bg-orange-100" },
    { id: 2, name: "DISCOUNT STORES", image: "🏪", color: "bg-blue-100" },
    { id: 3, name: "GROCERY STORES", image: "🛒", color: "bg-green-100" },
    { id: 4, name: "PHARMACY", image: "💊", color: "bg-cyan-100" },
    { id: 5, name: "MASSAGE & SPA", image: "💆", color: "bg-amber-100" },
    { id: 6, name: "BEAUTY SALON", image: "💇", color: "bg-pink-100" },
    { id: 7, name: "MEN'S SALON", image: "✂️", color: "bg-indigo-100" },
    { id: 8, name: "FITNESS", image: "🏋️", color: "bg-purple-100" },
]

const badges: Badge[] = [
    { icon: Truck, title: "Free Shipping", desc: "On all orders over AED 99" },
    { icon: CheckCircle2, title: "100% Satisfaction", desc: "Guaranteed quality products" },
    { icon: Lock, title: "Secure Payments", desc: "Safe checkout experience" },
    { icon: Headphones, title: "24/7 Support", desc: "Expert customer service" },
]

export default function Category() {
    const scrollRef = useRef<HTMLDivElement | null>(null)
    const [showLeftArrow, setShowLeftArrow] = useState<boolean>(false)
    const [showRightArrow, setShowRightArrow] = useState<boolean>(true)

    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return

        const scrollAmount = 300
        scrollRef.current.scrollTo({
            left:
                scrollRef.current.scrollLeft +
                (direction === "left" ? -scrollAmount : scrollAmount),
            behavior: "smooth",
        })
    }

    const handleScroll = () => {
        if (!scrollRef.current) return

        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current
        setShowLeftArrow(scrollLeft > 0)
        setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10)
    }

    return (
        <div className=" bg-gradient-to-br from-slate-50 to-blue-50">
            {/* Categories Slider */}
            <div className="max-w-[1920px] mx-auto">
                <div className="relative bg-white p-8">
                    <div className="relative">
                        {/* Left Arrow */}
                        {showLeftArrow && (
                            <button
                                onClick={() => scroll("left")}
                                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:scale-110 transition"
                            >
                                <ChevronLeft className="w-6 h-6 text-gray-700" />
                            </button>
                        )}

                        {/* Slider */}
                        <div
                            ref={scrollRef}
                            onScroll={handleScroll}
                            className="flex gap-6 overflow-x-auto scrollbar-hide px-4 py-6 scroll-smooth"
                        >
                            {categories.map((category) => (
                                <div
                                    key={category.id}
                                    className="flex-shrink-0 w-[240px] cursor-pointer group"
                                >
                                    <div className="relative">
                                        {/* CART BOX */}
                                        <div
                                            className={`${category.color}
                        w-[240px]
                        h-[160px]
                        border-[2px]
                        border-[#FF6B00]
                        rounded-[50px]
                        flex items-center justify-center
                        transition-all duration-300
                        hover:scale-105
                      `}
                                        >
                                            <span className="text-6xl">{category.image}</span>
                                        </div>

                                        {/* Overlay */}
                                        <div className="absolute inset-0 rounded-[50px] bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                                    </div>

                                    <h3 className="text-center mt-3 font-semibold text-sm text-gray-800 group-hover:text-blue-600 transition">
                                        {category.name}
                                    </h3>
                                </div>
                            ))}
                        </div>

                        {/* Right Arrow */}
                        {showRightArrow && (
                            <button
                                onClick={() => scroll("right")}
                                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:scale-110 transition"
                            >
                                <ChevronRight className="w-6 h-6 text-gray-700" />
                            </button>
                        )}
                    </div>
                </div>
            </div>



            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    )
}
