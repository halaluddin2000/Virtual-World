"use client"

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react"
import { useState, useRef, useEffect } from "react"

type Category = {
    id: number
    name: string
    image: string
    color: string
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

export default function Shop() {
    const scrollRef = useRef<HTMLDivElement | null>(null)
    const itemRefs = useRef<Record<number, HTMLDivElement | null>>({})

    const [activeId, setActiveId] = useState<number>(categories[0].id)
    const [showLeftArrow, setShowLeftArrow] = useState(false)
    const [showRightArrow, setShowRightArrow] = useState(true)
    const [isClient, setIsClient] = useState(false)

    // Initialize client-side state
    useEffect(() => {
        setIsClient(true)
    }, [])

    // Function to scroll item to leftmost position
    const scrollItemToLeft = (itemIndex: number) => {
        if (!scrollRef.current) return

        const container = scrollRef.current
        const itemWidth = 240 // Width from w-[240px]
        const gap = 24 // gap-6 is 24px

        // Calculate target scroll position
        let targetScrollLeft = itemIndex * (itemWidth + gap)

        // Get maximum scrollable position
        const maxScrollLeft = container.scrollWidth - container.clientWidth

        // Adjust for the last item
        if (itemIndex === categories.length - 1) {
            // For last item, try to position it as left as possible
            // First check if we can show it fully at the left
            const lastItemWidth = itemWidth
            const availableSpace = container.clientWidth

            if (lastItemWidth <= availableSpace) {
                // Can show fully at left
                targetScrollLeft = maxScrollLeft
            } else {
                // Can't show fully, position to show as much as possible
                targetScrollLeft = maxScrollLeft
            }
        }

        // Ensure within bounds
        targetScrollLeft = Math.min(Math.max(0, targetScrollLeft), maxScrollLeft)

        // Smooth scroll
        container.scrollTo({
            left: targetScrollLeft,
            behavior: 'smooth'
        })
    }

    // Scroll to make clicked item position left first
    const handleItemClick = (id: number) => {
        const clickedIndex = categories.findIndex(c => c.id === id)
        setActiveId(id)
        scrollItemToLeft(clickedIndex)
    }

    // Scroll left/right buttons
    const scroll = (direction: "left" | "right") => {
        if (!scrollRef.current) return

        const currentIndex = categories.findIndex((c) => c.id === activeId)
        let nextIndex = currentIndex

        if (direction === "right") {
            nextIndex = Math.min(currentIndex + 1, categories.length - 1)
        } else {
            nextIndex = Math.max(currentIndex - 1, 0)
        }

        const nextId = categories[nextIndex].id
        setActiveId(nextId)
        scrollItemToLeft(nextIndex)
    }

    // Update arrows visibility on scroll
    const handleScroll = () => {
        if (!scrollRef.current) return
        const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current

        // Small tolerance for floating point errors
        const tolerance = 1

        setShowLeftArrow(scrollLeft > tolerance)

        // Check if we're at the end
        const isAtEnd = Math.abs(scrollLeft - (scrollWidth - clientWidth)) <= tolerance
        setShowRightArrow(!isAtEnd)
    }

    // Set up scroll event listener and initial state
    useEffect(() => {
        if (!scrollRef.current) return

        const container = scrollRef.current

        // Initial scroll position
        container.scrollLeft = 0

        // Add scroll event listener
        const handleContainerScroll = () => {
            handleScroll()
        }

        container.addEventListener('scroll', handleContainerScroll)

        // Initial check
        handleScroll()

        return () => {
            container.removeEventListener('scroll', handleContainerScroll)
        }
    }, [])

    // Handle window resize
    useEffect(() => {
        const handleResize = () => {
            if (scrollRef.current) {
                handleScroll()
            }
        }

        if (isClient) {
            window.addEventListener('resize', handleResize)
            // Trigger initial calculation after mount
            setTimeout(() => handleScroll(), 100)
        }

        return () => {
            if (isClient) {
                window.removeEventListener('resize', handleResize)
            }
        }
    }, [isClient])

    // Find which item is currently at the leftmost visible position
    const findLeftmostVisibleItem = () => {
        if (!scrollRef.current || !isClient) return categories[0].id

        const container = scrollRef.current
        const containerRect = container.getBoundingClientRect()
        const containerLeft = containerRect.left

        let closestItemId = categories[0].id
        let minDistance = Infinity

        categories.forEach(category => {
            const itemElement = itemRefs.current[category.id]
            if (itemElement) {
                const itemRect = itemElement.getBoundingClientRect()
                const distance = Math.abs(itemRect.left - containerLeft)

                if (distance < minDistance) {
                    minDistance = distance
                    closestItemId = category.id
                }
            }
        })

        return closestItemId
    }

    // Update active item based on scroll position
    useEffect(() => {
        if (!isClient) return

        const updateActiveItem = () => {
            const leftmostItemId = findLeftmostVisibleItem()
            setActiveId(leftmostItemId)
        }

        const container = scrollRef.current
        if (container) {
            // Use a debounce to avoid too many updates
            let timeoutId: NodeJS.Timeout
            const handleScrollWithDebounce = () => {
                clearTimeout(timeoutId)
                timeoutId = setTimeout(updateActiveItem, 150)
            }

            container.addEventListener('scroll', handleScrollWithDebounce)

            // Initial update
            updateActiveItem()

            return () => {
                container.removeEventListener('scroll', handleScrollWithDebounce)
                clearTimeout(timeoutId)
            }
        }
    }, [isClient])

    return (
        <div className="w-full">
            <div className="relative max-w-[1920px] mx-auto px-4 py-1">

                
                {/* Left Arrow - Only render on client side */}
                {isClient && showLeftArrow && (
                    <button
                        onClick={() => scroll("left")}
                        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:scale-110 transition"
                        aria-label="Scroll left"
                    >
                        <ChevronLeft className="w-6 h-6 text-gray-700" />
                    </button>
                )}

                {/* Slider */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide px-4 py-6 scroll-smooth"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none'
                    }}
                >
                    {categories.map((category, index) => {
                        const isActive = activeId === category.id

                        return (
                            <div
                                key={category.id}
                                ref={(el) => {
                                    if (el) {
                                        itemRefs.current[category.id] = el
                                    }
                                }}
                                onClick={() => isClient && handleItemClick(category.id)}
                                className={`flex-shrink-0 w-[240px] cursor-pointer group transition-all
                                    ${isActive ? "scale-105" : "scale-100"}
                                `}
                            >
                                <div className="relative">
                                    {/* CARD */}
                                    <div
                                        className={`${category.color}
                                            w-[240px]
                                            h-[160px]
                                            ${
                                            isActive
                                                ? "border-[6px] border-[#FF6B00]"
                                                : "border-[3px] border-[#FF6B00]"
                                        }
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

                                <h3
                                    className={`text-center mt-3 font-semibold text-sm transition
                                        ${
                                        isActive
                                            ? "text-blue-600"
                                            : "text-gray-800 group-hover:text-blue-600"
                                    }
                                    `}
                                >
                                    {category.name}
                                </h3>
                            </div>
                        )
                    })}
                </div>

                {/* Right Arrow - Only render on client side */}
                {isClient && showRightArrow && (
                    <button
                        onClick={() => scroll("right")}
                        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white shadow-lg rounded-full p-3 hover:scale-110 transition"
                        aria-label="Scroll right"
                    >
                        <ChevronRight className="w-6 h-6 text-gray-700" />
                    </button>
                )}
            </div>
        </div>
    )
}