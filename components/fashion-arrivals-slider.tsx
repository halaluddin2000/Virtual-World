"use client"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"
import ProductCard from "@/components/product-card"

const fashionProducts = [
  {
    id: 1,
    name: "Classic Camel Coat",
    price: 8.99,
    originalPrice: 12.99,
    image: "/camel-wool-coat.jpg",
    colors: ["#C19A6B", "#8B7355", "#000000"],
    rating: 5,
    reviews: 124,
  },
  {
    id: 2,
    name: "Burgundy Velvet Dress",
    price: 8.99,
    originalPrice: 12.99,
    image: "/burgundy-velvet-dress.jpg",
    colors: ["#800020", "#C41E3A", "#FFD700"],
    rating: 5,
    reviews: 98,
  },
  {
    id: 3,
    name: "White Printed Tee",
    price: 8.99,
    originalPrice: 12.99,
    image: "/white-printed-graphic-tshirt.jpg",
    colors: ["#FFFFFF", "#000000", "#FF69B4"],
    rating: 5,
    reviews: 156,
  },
  {
    id: 4,
    name: "Yellow Summer Shirt",
    price: 8.99,
    originalPrice: 12.99,
    image: "/yellow-linen-shirt.jpg",
    colors: ["#FFD700", "#FFA500", "#FF6347"],
    rating: 5,
    reviews: 87,
  },
  {
    id: 5,
    name: "Khaki Casual Pants",
    price: 8.99,
    originalPrice: 12.99,
    image: "/khaki-cotton-pants.jpg",
    colors: ["#F0E68C", "#D3B88C", "#8B7355"],
    rating: 5,
    reviews: 142,
  },
  {
    id: 6,
    name: "Navy Blue T-Shirt",
    price: 8.99,
    originalPrice: 12.99,
    image: "/navy-blue-basic-tshirt.jpg",
    colors: ["#000080", "#1E90FF", "#4169E1"],
    rating: 5,
    reviews: 201,
  },
  {
    id: 7,
    name: "Green Oversized Hoodie",
    price: 8.99,
    originalPrice: 12.99,
    image: "/green-oversized-hoodie.jpg",
    colors: ["#228B22", "#32CD32", "#90EE90"],
    rating: 4,
    reviews: 112,
  },
  {
    id: 8,
    name: "Teal Casual Shirt",
    price: 8.99,
    originalPrice: 12.99,
    image: "/teal-cotton-shirt.jpg",
    colors: ["#008080", "#20B2AA", "#48D1CC"],
    rating: 5,
    reviews: 176,
  },
]

export default function FashionArrivalsSlider() {
  return (
    <section className="py-8 border-t border-border">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-foreground">New Arrivals in Fashion & Apparel</h2>
            <p className="text-sm text-foreground/60 mt-1">Latest styles and trends just added</p>
          </div>
          <a href="#" className="text-primary text-sm font-medium hover:underline">
            View All
          </a>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {fashionProducts.map((product) => (
              <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <ProductCard product={product} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="bg-white hover:bg-white/80 text-foreground" />
          <CarouselNext className="bg-white hover:bg-white/80 text-foreground" />
        </Carousel>
      </div>
    </section>
  )
}
