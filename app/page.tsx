"use client"

import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import TrustBadges from "@/components/trust-badges"
import CategoryNav from "@/components/category-nav"
import ProductGrid from "@/components/product-grid"
import FashionArrivalsSlider from "@/components/fashion-arrivals-slider"
import Footer from "@/components/footer"
import Shop from "@/components/shop"
import Category from "@/components/category"
import CurrencyCarousel from "@/components/currency";

export default function Home() {
    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <Header />

            {/* Hero Section */}
            <HeroSection />

            {/* Trust Badges */}
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>
            <TrustBadges />

            {/* Main Content */}

                {/* Shop / Category Cards */}
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>
                <Shop />
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>
                <Category />
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>

                {/* Navigation for Categories */}
                <CategoryNav />
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>
                <CurrencyCarousel />
            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>

                {/* Fashion Arrivals Slider */}
                <FashionArrivalsSlider />

            <div className="bg-[#CCCCCC] w-full h-[20px]">

            </div>


            {/* Footer */}
            <Footer />
        </div>
    )
}
