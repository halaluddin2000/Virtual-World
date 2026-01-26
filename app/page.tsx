"use client";

import Category from "@/components/category";
import CategoryNav from "@/components/category-nav";
import CurrencyCarousel from "@/components/currency";
import FashionArrivalsSlider from "@/components/fashion-arrivals-slider";
import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import MallFilter from "@/components/mallFliter";
import Shop from "@/components/shop";
import TrustBadges from "@/components/trust-badges";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      {/* <CategoryNavbar /> */}
      <div className="relative z-[9999]">
        <MallFilter />
      </div>

      {/* Hero Section */}
      <HeroSection />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Main Content */}

      {/* Shop / Category Cards */}
      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>
      <Shop />
      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>
      <Category />
      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>

      {/* Navigation for Categories */}
      <CategoryNav />
      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>
      <CurrencyCarousel />
      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>

      {/* Fashion Arrivals Slider */}
      <FashionArrivalsSlider />

      <div className="bg-[#CCCCCC] w-full h-[20px]"></div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
