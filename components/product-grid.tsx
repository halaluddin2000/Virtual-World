"use client"
import ProductCard from "@/components/product-card"
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from "@/components/ui/carousel"

const products = [
  {
    id: 1,
    name: "Premium Wool Coat",
    price: 299.99,
    originalPrice: 399.99,
    image: "/brown-wool-coat.jpg",
    colors: ["#8B6F47", "#2C2C2C", "#D4A574"],
    rating: 4.8,
    reviews: 234,
  },
  {
    id: 2,
    name: "Elegant Evening Dress",
    price: 199.99,
    originalPrice: 299.99,
    image: "/burgundy-evening-dress.jpg",
    colors: ["#800020", "#FFD700", "#000000"],
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 3,
    name: "Casual White Tee",
    price: 49.99,
    originalPrice: 79.99,
    image: "/white-casual-t-shirt.jpg",
    colors: ["#FFFFFF", "#000000", "#E8E8E8"],
    rating: 4.7,
    reviews: 428,
  },
  {
    id: 4,
    name: "Bright Yellow Blouse",
    price: 89.99,
    originalPrice: 129.99,
    image: "/yellow-blouse.jpg",
    colors: ["#FFD700", "#FFFFFF", "#87CEEB"],
    rating: 4.6,
    reviews: 92,
  },
  {
    id: 5,
    name: "Slim Fit Trousers",
    price: 129.99,
    originalPrice: 179.99,
    image: "/beige-neutral-trousers.jpg",
    colors: ["#D3D3D3", "#8B7355", "#696969"],
    rating: 4.8,
    reviews: 267,
  },
  {
    id: 6,
    name: "Turquoise Summer Tee",
    price: 44.99,
    originalPrice: 69.99,
    image: "/turquoise-summer-t-shirt.jpg",
    colors: ["#40E0D0", "#FFFFFF", "#000000"],
    rating: 4.9,
    reviews: 512,
  },
  {
    id: 7,
    name: "Classic Denim Jeans",
    price: 119.99,
    originalPrice: 169.99,
    image: "/blue-denim-jeans.png",
    colors: ["#1F4788", "#000080", "#4A90E2"],
    rating: 4.7,
    reviews: 334,
  },
  {
    id: 8,
    name: "Forest Green Jacket",
    price: 159.99,
    originalPrice: 219.99,
    image: "/forest-green-jacket.jpg",
    colors: ["#228B22", "#000000", "#8FBC8F"],
    rating: 4.8,
    reviews: 189,
  },
]

export default function ProductGrid() {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold">New Arrivals in Fashion</h2>
        <div className="flex gap-2">
          <button className="px-4 py-2 rounded-full text-sm bg-primary text-primary-foreground">All</button>
          <button className="px-4 py-2 rounded-full text-sm border border-border hover:bg-secondary">Women's</button>
          <button className="px-4 py-2 rounded-full text-sm border border-border hover:bg-secondary">Men's</button>
        </div>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: false,
        }}
        className="relative"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
          {products.map((product) => (
            <CarouselItem key={product.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
              <ProductCard product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute -left-12 top-1/2 -translate-y-1/2 h-10 w-10" />
        <CarouselNext className="absolute -right-12 top-1/2 -translate-y-1/2 h-10 w-10" />
      </Carousel>
    </section>
  )
}
