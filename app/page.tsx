"use client"
import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import TrustBadges from "@/components/trust-badges"
import CategoryNav from "@/components/category-nav"
import ProductGrid from "@/components/product-grid"
import FashionArrivalsSlider from "@/components/fashion-arrivals-slider"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <TrustBadges />
      <main className="max-w-7xl mx-auto px-4 py-12">
        <CategoryNav />
        <FashionArrivalsSlider />
        <ProductGrid />
      </main>
      <Footer />
    </div>
  )
}
