"use client";

import ApparelSection from "@/components/ApparelSection";
import CategoryCarousel from "@/components/component/CategoryCarousel";
import CurrencyCarousel from "@/components/component/CurrencyCarousel";
import MallFilter from "@/components/component/MallFilter";
import Shop from "@/components/component/Shop";
import { useMallFilter } from "@/components/context/MallFilterContext";

import Footer from "@/components/footer";
import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import ProductGrid from "@/components/ProductGrid";

import TrustBadges from "@/components/trust-badges";

export default function Home({ subcategories, products }) {
  const { selectedCountry, selectedCity, selectedMall, selectedCategory } =
    useMallFilter();
  const allCategories =
    selectedCity?.malls.flatMap((mall) => mall.categories) ?? [];
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Header */}
      <Header />
      {/* <CategoryNavbar /> */}

      {/* <MallFilter /> */}
      <MallFilter />

      {/* Hero Section */}
      <HeroSection />

      {/* Trust Badges */}
      <TrustBadges />

      {/* Main Content */}
      <Shop />

      {/* Shop / Category Cards */}
      {/* <CurrencyCarousel /> */}
      <CategoryCarousel />

      <ApparelSection />
      <CurrencyCarousel />
      <ProductGrid />

      {/* Footer */}
      <Footer />
    </div>
  );
}
