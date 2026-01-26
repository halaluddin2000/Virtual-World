"use client";
import {
  ChevronDown,
  Heart,
  MapPin,
  MessageSquareMore,
  ShoppingCart,
} from "lucide-react";
import Image from "next/image";

import logoImage from "../public/logo.png";
import uaeFlag from "../public/UAE-flag.png";
import ALLCategoryDropdownNavbar from "./ALLCategoryDropdownNavbar";

export default function Header() {
  return (
    <header className="flex mx-auto sticky top-0 z-50  border-b bg-[#1D1D1D] border-border">
      <div className="flex mx-auto px-2 items-center">
        <div className="flex items-center gap-2">
          <div className="flex gap-2 items-center border p-1 m-2 text-2xl font-bold text-white">
            <Image src={logoImage} alt="logo image" width={38} height={48} />
            <p>
              Virtual <br /> World
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex gap-2 items-center border p-1 m-2 text-2xl font-bold text-white">
            <MapPin color="#ffff" />
            <p className="text-xl font-normal">
              <span className="text-base text-gray-400">
                {" "}
                Delivering to Dubai
              </span>
              <br /> Update Location
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex gap-2 items-center p-2 m-2 text-2xl font-bold text-white">
            <Image src={uaeFlag} alt="logo image" width={20} height={10} />
            <p className="text-xl font-normal">EA</p>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-xl h-12 mx-8">
          <div className="flex items-center w-full bg-white rounded-full pl-3 gap-2">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search products, brands or stores"
              className="bg-transparent border-0 px-2 py-2 flex-1 outline-none text-sm"
            />

            {/* Category Dropdown */}
            <ALLCategoryDropdownNavbar />
          </div>
        </div>
        <div className="flex items-center gap-4 mr-10">
          <h2 className="text-white text-sm">
            Hello,sign in
            <br />
            <span className="flex text-base gap-2 items-center">
              {" "}
              Account & Lists
              <ChevronDown color="#fff" size={14} />
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 border p-1 m-2 text-2xl font-bold text-white">
            <MessageSquareMore
              height={50}
              width={35}
              color="#e60a0a"
              className="py-2"
            />
            <div className="grid font-normal">
              <p className="text-red-500 text-2xl">12</p>
              <p className="text-xl ">Message</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 border p-1 m-2 text-2xl font-bold text-white">
            <Heart color="#ffff" height={50} width={35} className="py-2" />

            <div className="grid font-normal">
              <p className="text-[#05FF00] text-2xl">0</p>
              <p className="text-xl ">Wishlist</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex gap-2 items-center border p-1 m-2 text-2xl font-bold text-white">
            <ShoppingCart
              color="#ffff"
              height={50}
              width={35}
              className="py-2"
            />

            <div className="grid font-normal">
              <p className="text-orange-400 text-2xl">0</p>
              <p className="text-xl ">Cart</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
