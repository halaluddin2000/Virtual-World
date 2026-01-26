"use client"
import { ChevronRight } from "lucide-react"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

const categories = [
  { icon: "👗", name: "Women's Apparel" },
  { icon: "👔", name: "Men's Apparel" },
  { icon: "👧", name: "Kids Collection" },
  { icon: "👜", name: "Accessories" },
  { icon: "👞", name: "Footwear" },
  { icon: "⌚", name: "Watches" },
  { icon: "💄", name: "Beauty" },
  { icon: "🎒", name: "Bags" },
]

export default function CategoryNav() {
  return (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Shop by Category</h2>
        <button className="text-primary hover:underline flex items-center gap-1">
          View All <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="relative"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {categories.map((cat, idx) => (
            <CarouselItem key={idx} className="pl-2 md:pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4">
              <button className="w-full p-6 rounded-xl border border-border hover:border-primary hover:bg-secondary transition group flex flex-col items-center gap-3">
                <span className="text-3xl">{cat.icon}</span>
                <span className="text-sm font-medium group-hover:text-primary transition">{cat.name}</span>
              </button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 h-10 w-10" />
        <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 h-10 w-10" />
      </Carousel>
    </div>
  )
}
