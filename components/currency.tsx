import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState } from "react"

const currencies = [
    { label: "0.10 - 99999.99", currency: "AED" },
    { label: "0.10 - 5", currency: "AED" },
    { label: "5.01 - 10", currency: "AED" },
    { label: "10.01 - 25", currency: "AED" },
    { label: "25.01 - 50", currency: "AED" },
    { label: "50.01 - 100", currency: "AED" },
    { label: "100.01 - 250", currency: "AED" },
    { label: "250.01 - 500", currency: "AED" },
    { label: "500.01 - 1,000", currency: "AED" }
]

export default function CurrencyCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [selectedIndex, setSelectedIndex] = useState(0)
    const itemsPerView = 6
    const maxIndex = Math.max(0, currencies.length - itemsPerView)

    const handlePrev = () => {
        setCurrentIndex(prev => Math.max(0, prev - 1))
    }

    const handleNext = () => {
        setCurrentIndex(prev => Math.min(maxIndex, prev + 1))
    }

    return (
        <div className="w-full  ">
            <div className="relative max-w-[1920px]  mx-auto px-4 py-2">
                {/* Previous Button */}
                <button
                    onClick={handlePrev}
                    disabled={currentIndex === 0}
                    className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
                    aria-label="Previous"
                >
                    <ChevronLeft className="w-4 h-4 text-gray-600" />
                </button>

                {/* Carousel Container */}
                <div className="overflow-hidden px-4">
                    <div
                        className="flex gap-3 transition-transform duration-300 ease-out"
                        style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
                    >
                        {currencies.map((item, idx) => (
                            <div
                                key={idx}
                                className="flex-shrink-0"
                                style={{ width: `calc(${100 / itemsPerView}% - 12px)` }}
                            >
                                <button
                                    onClick={() => setSelectedIndex(idx)}
                                    className={`w-full px-4 py-3 rounded-full border-2 transition-all ${
                                        selectedIndex === idx
                                            ? 'bg-cyan-50 border-cyan-400 shadow-sm'
                                            : 'bg-white border-cyan-300 hover:border-cyan-400 hover:bg-cyan-50'
                                    }`}
                                >
                                    <div className="flex flex-col items-center gap-0.5">
                                        <span className={`text-xs font-semibold ${
                                            selectedIndex === idx ? 'text-cyan-600' : 'text-cyan-600'
                                        }`}>
                                            {item.currency}
                                        </span>
                                        <span className={`text-xs font-medium whitespace-nowrap ${
                                            selectedIndex === idx ? 'text-gray-700' : 'text-gray-600'
                                        }`}>
                                            {item.label}
                                        </span>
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
                    className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-10 w-8 h-8 rounded-full bg-white shadow-md border border-gray-200 flex items-center justify-center hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
                    aria-label="Next"
                >
                    <ChevronRight className="w-4 h-4 text-gray-600" />
                </button>
            </div>
        </div>
    )
}