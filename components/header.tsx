"use client";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
} from "lucide-react";
import Image from "next/image";

import logoImage from "../public/logo.png";
import uaeFlag from "../public/UAE-flag.png";
import ALLCategoryDropdownNavbar from "./ALLCategoryDropdownNavbar";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className=" max-w-[1920px] mx-auto px-4 h-[78px] bg-[#1D1D1D] flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex gap-2 border p-1 m-2 text-2xl font-bold text-white">
            <Image src={logoImage} alt="logo image" width={40} height={50} />
            <p>
              Virtual <br /> World
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex gap-2 items-center border p-1 m-2 text-2xl font-bold text-white">
            <MapPin color="#ffff" />
            <p className="text-xl font-normal">
              <span className="text-base "> Delivering to Dubai</span>
              <br /> Update Location
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex gap-2 items-center border p-1 m-2 text-2xl font-bold text-white">
            <Image src={uaeFlag} alt="logo image" width={20} height={10} />
            <p className="text-xl font-normal">EA</p>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-sm mx-8">
          <div className="flex items-center w-full bg-input rounded-full px-4">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search products..."
              className="bg-transparent border-0 px-3 py-2 w-full outline-none text-sm"
            />
            <ALLCategoryDropdownNavbar />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <User className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
              0
            </span>
          </Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
