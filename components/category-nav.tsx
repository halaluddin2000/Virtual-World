import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const categories = [
    {
        name: "All",
        products: "618 Products",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=200&h=200&fit=crop"
    },
    {
        name: "Women's Apparel",
        products: "125 Products",
        image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop"
    },
    {
        name: "Men's Apparel",
        products: "98 Products",
        image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=200&h=200&fit=crop"
    },
    {
        name: "Children's Apparel",
        products: "88 Products",
        image: "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=200&h=200&fit=crop"
    },
    {
        name: "Kid's Apparel",
        products: "76 Products",
        image: "https://images.unsplash.com/photo-1514090458221-6e4fd9b3a3fa?w=200&h=200&fit=crop"
    },
    {
        name: "Maternity Apparel",
        products: "31 Products",
        image: "https://images.unsplash.com/photo-1578932750294-f5075e85f44a?w=200&h=200&fit=crop"
    },
    {
        name: "Uniforms",
        products: "80 Products",
        image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=200&h=200&fit=crop"
    },
    {
        name: "Aprons",
        products: "23 Products",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop"
    },
    {
        name: "Sportswear",
        products: "67 Products",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=200&h=200&fit=crop"
    }
]

export default function CategoryCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const itemsPerView = 8
    const maxIndex = Math.max(0, categories.length - itemsPerView)

    const handlePrev = () => {
        setCurrentIndex(prev => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        setCurrentIndex(prev => Math.min(maxIndex, prev + 1))
    }

    return (
        <div className="w-full">
            <div className="relative max-w-[1920px] mx-auto px-4 py-1">
                {/* Previous Button */}
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Previous"
                >
                    <ChevronLeft className="w-5 h-5 text-gray-700" />
                </button>

                {/* Carousel Container */}
                <div className="overflow-hidden">
                    <div
                        className="flex transition-transform duration-300 ease-out"
                        style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
                    >
                        {categories.map((category, idx) => (
                            <div
                                key={idx}
                                className="flex-shrink-0 px-2"
                                style={{ width: `${100 / itemsPerView}%` }}
                            >
                                <button className="w-full flex flex-col items-center gap-2 group cursor-pointer">
                                    <div className="relative w-24 h-24 rounded-full overflow-hidden bg-gray-100 border-2 border-transparent group-hover:border-orange-500 transition-all">
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>
                                    <div className="text-center">
                                        <h3 className="text-sm font-medium text-gray-900 group-hover:text-orange-500 transition-colors">
                                            {category.name}
                                        </h3>
                                        <p className="text-xs text-gray-500 mt-0.5">{category.products}</p>
                                    </div>
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Next Button */}
                <button
                    onClick={handleNext}
                    disabled={currentIndex >= maxIndex}
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                    aria-label="Next"
                >
                    <ChevronRight className="w-5 h-5 text-gray-700" />
                </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-1.5 mt-6">
                {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrentIndex(idx)}
                        className={`h-2 rounded-full transition-all ${
                            idx === currentIndex
                                ? 'w-8 bg-orange-500'
                                : 'w-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    )
}