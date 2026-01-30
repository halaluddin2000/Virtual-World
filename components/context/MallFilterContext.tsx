"use client";

import { createContext, ReactNode, useContext, useState } from "react";

// Types
export interface Product {
  id: string;
  title: string;
  image: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviews: number;
  colors: string[];
  isNewArrival?: boolean;
  discount?: number;
  brand?: string;
  subcategoryId?: string;
}

export interface Subcategory {
  id: string;
  name: string;
  products: Product[];
  itemCount?: number;
}

export interface Category {
  id: string;
  name: string;
  mallName?: string;
  subcategories: Subcategory[];
}

export interface Mall {
  id: string;
  name: string;
  location: string;
  categories: Category[];
  rating?: number;
}

export interface City {
  id: string;
  name: string;
  malls: Mall[];
}

export interface Country {
  id: string;
  name: string;
  cities: City[];
  currency?: string;
}

export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number;
  currency: string;
}

interface MallFilterContextType {
  // Location filters
  selectedCountry: Country | null;
  selectedCity: City | null;
  selectedMall: Mall | null;
  selectedCategory: Category | null;
  selectedSubcategory: string | null;

  // Price filter
  selectedPriceRange: PriceRange | null;

  // Setters
  setSelectedCountry: (country: Country | null) => void;
  setSelectedCity: (city: City | null) => void;
  setSelectedMall: (mall: Mall | null) => void;
  setSelectedCategory: (category: Category | null) => void;
  setSelectedSubcategory: (subcategoryId: string | null) => void;
  setSelectedPriceRange: (range: PriceRange | null) => void;

  // Reset
  resetFilters: () => void;
}

const MallFilterContext = createContext<MallFilterContextType | undefined>(
  undefined,
);

export function MallFilterProvider({ children }: { children: ReactNode }) {
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedMall, setSelectedMall] = useState<Mall | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );
  const [selectedPriceRange, setSelectedPriceRange] =
    useState<PriceRange | null>(null);

  const resetFilters = () => {
    setSelectedCountry(null);
    setSelectedCity(null);
    setSelectedMall(null);
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSelectedPriceRange(null);
  };

  return (
    <MallFilterContext.Provider
      value={{
        selectedCountry,
        selectedCity,
        selectedMall,
        selectedCategory,
        selectedSubcategory,
        selectedPriceRange,
        setSelectedCountry,
        setSelectedCity,
        setSelectedMall,
        setSelectedCategory,
        setSelectedSubcategory,
        setSelectedPriceRange,
        resetFilters,
      }}
    >
      {children}
    </MallFilterContext.Provider>
  );
}

export function useMallFilter() {
  const context = useContext(MallFilterContext);
  if (context === undefined) {
    throw new Error("useMallFilter must be used within a MallFilterProvider");
  }
  return context;
}
