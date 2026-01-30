// constants.ts - Price Ranges and Shop Categories

import { PriceRange, ShopCategory } from "./types";

// Price Ranges in AED
export const priceRanges: PriceRange[] = [
  {
    id: "all",
    label: "0.10 - 99999.99",
    min: 0.1,
    max: 99999.99,
    currency: "AED",
  },
  { id: "range-1", label: "0.10 - 5", min: 0.1, max: 5, currency: "AED" },
  { id: "range-2", label: "5.01 - 10", min: 5.01, max: 10, currency: "AED" },
  { id: "range-3", label: "10.01 - 25", min: 10.01, max: 25, currency: "AED" },
  { id: "range-4", label: "25.01 - 50", min: 25.01, max: 50, currency: "AED" },
  {
    id: "range-5",
    label: "50.01 - 100",
    min: 50.01,
    max: 100,
    currency: "AED",
  },
  {
    id: "range-6",
    label: "100.01 - 250",
    min: 100.01,
    max: 250,
    currency: "AED",
  },
  {
    id: "range-7",
    label: "250.01 - 500",
    min: 250.01,
    max: 500,
    currency: "AED",
  },
  {
    id: "range-8",
    label: "500.01 - 1,000",
    min: 500.01,
    max: 1000,
    currency: "AED",
  },
  {
    id: "range-9",
    label: "1,000.01 - 5,000",
    min: 1000.01,
    max: 5000,
    currency: "AED",
  },
  {
    id: "range-10",
    label: "5,000+",
    min: 5000.01,
    max: 99999.99,
    currency: "AED",
  },
];

// Shop Categories
export const shopCategories: ShopCategory[] = [
  { id: "malls", name: "MALLS", icon: "🏬", color: "bg-orange-100" },
  {
    id: "boutiques",
    name: "BOUTIQUES STORES",
    icon: "👗",
    color: "bg-pink-100",
  },
  { id: "grocery", name: "GROCERY STORES", icon: "🛒", color: "bg-green-100" },
  { id: "pet", name: "PET STORES", icon: "🐕", color: "bg-yellow-100" },
  { id: "jewelry", name: "JEWELRY STORES", icon: "💎", color: "bg-purple-100" },
  {
    id: "electronics",
    name: "ELECTRONIC STORES",
    icon: "📱",
    color: "bg-blue-100",
  },
  {
    id: "electrical",
    name: "ELECTRICAL STORES",
    icon: "⚡",
    color: "bg-cyan-100",
  },
  {
    id: "massage-spa",
    name: "MASSAGE & SPA",
    icon: "💆",
    color: "bg-indigo-100",
  },
  { id: "pharmacy", name: "PHARMACY", icon: "💊", color: "bg-red-100" },
  { id: "healthcare", name: "HEALTH CARE", icon: "🏥", color: "bg-teal-100" },
  {
    id: "fitness",
    name: "FITNESS CLUB & GYM",
    icon: "🏋️",
    color: "bg-lime-100",
  },
  {
    id: "mens-salon",
    name: "MEN'S BARBER SALON",
    icon: "✂️",
    color: "bg-slate-100",
  },
  {
    id: "womens-salon",
    name: "WOMEN'S BEAUTY SALON",
    icon: "💇",
    color: "bg-rose-100",
  },
  {
    id: "supermarkets",
    name: "SUPERMARKETS",
    icon: "🏪",
    color: "bg-amber-100",
  },
  {
    id: "home-appliance",
    name: "HOME APPLIANCE",
    icon: "🏠",
    color: "bg-emerald-100",
  },
];

// Fashion & Apparel Subcategories
export const fashionSubcategories = [
  { id: "all", name: "All", itemCount: 1829 },
  { id: "womens", name: "Women's Apparel", itemCount: 345 },
  { id: "mens", name: "Men's Apparel", itemCount: 280 },
  { id: "childrens", name: "Children's Apparel", itemCount: 156 },
  { id: "kids", name: "Kid's Apparel", itemCount: 124 },
  { id: "ethnic", name: "Ethnic Apparel", itemCount: 89 },
  { id: "maternity", name: "Maternity Apparel", itemCount: 45 },
  { id: "uniforms", name: "Uniforms", itemCount: 67 },
  { id: "aprons", name: "Aprons", itemCount: 34 },
  { id: "sportswear", name: "Sportswear", itemCount: 178 },
  { id: "swimwear", name: "Swimwear", itemCount: 92 },
  { id: "evening", name: "Evening Dresses", itemCount: 134 },
  { id: "wedding", name: "Wedding Dresses", itemCount: 78 },
  { id: "nightwear", name: "Nightwear", itemCount: 112 },
  { id: "other", name: "Other Apparel Types", itemCount: 95 },
];
