// types.ts - Complete type definitions

export type Product = {
  id: string;
  title: string;
  image: string;
  price: number;
  currency: string;
  rating: number;
  reviews?: number;
  location?: string;
  isNewArrival?: boolean;
  discount?: number;
  colors?: string[];
  sizes?: string[];
  brand?: string;
};

export interface Subcategory {
  id: string;
  name: string;
  products: Product[];
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Mall {
  id: string;
  name: string;
  location: string;
  categories: Category[];
  image?: string;
  rating?: number;
  description?: string;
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
  flag?: string;
  currency?: string;
}

export interface MallData {
  countries: Country[];
}

export interface PriceRange {
  id: string;
  label: string;
  min: number;
  max: number;
  currency: string;
}

export interface ShopCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}
