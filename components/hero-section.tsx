"use client"
import { Button } from "@/components/ui/button"

export default function HeroSection() {
  return (
    <section className="bg-secondary relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-6">
            <h1 className="text-3xl md:text-5xl font-bold text-balance leading-tight text-foreground">
              Daily Grocery Order and Get Express Delivery
            </h1>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-2 text-base w-fit">
              Explore Shop
            </Button>
          </div>

          <div className="relative h-64 md:h-80 flex items-center justify-end">
            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center overflow-hidden">
              <img
                src="/fresh-vegetables-in-brown-shopping-bag.jpg"
                alt="Fresh vegetables in shopping bag"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
