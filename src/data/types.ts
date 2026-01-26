// types.ts - Define all your TypeScript interfaces

export interface Subcategory {
  id: string;
  name: string;
  itemCount: number;
}

export interface Category {
  id: string;
  name: string;
  subcategories: Subcategory[];
}

export interface Mall {
  id: string;
  name: string;
  categories: Category[];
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
}

export interface MallData {
  countries: Country[];
}

// Helper type for getting total items in a mall
export type MallWithItemCount = Mall & {
  totalItems: number;
};

// Filter state interface
export interface FilterState {
  selectedCountry: Country | null;
  selectedCity: City | null;
  selectedMall: Mall | null;
  selectedCategory: Category | null;
  selectedSubcategory: string | null;
}

// Props interfaces for components
export interface CountryDropdownProps {
  countries: Country[];
  selectedCountry: Country | null;
  onSelect: (country: Country) => void;
}

export interface CityDropdownProps {
  cities: City[];
  selectedCity: City | null;
  onSelect: (city: City) => void;
}

export interface MallDropdownProps {
  malls: Mall[];
  selectedMall: Mall | null;
  onSelect: (mall: Mall) => void;
}

export interface GenderFilterProps {
  subcategories: Subcategory[];
  selectedSubcategory: string | null;
  onSelect: (subcategoryId: string) => void;
}
