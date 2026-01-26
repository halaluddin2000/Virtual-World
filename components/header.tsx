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
    <header className="flex justify-center sticky top-0 z-50  bg-[#1D1D1D] ">
      <div className="flex max-w-[97%]  px-2 items-center">
        <div className="flex items-center gap-1">
          <div className="flex gap-2 items-center w-25 border mx-2 p-1 font-bold text-white">
            <Image src={logoImage} alt="logo image" width={28} height={20} />
            <p className="text-base">
              Virtual <br /> World
            </p>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="flex gap-1  w-44 items-center border p-1 mx-2  font-bold text-white">
            <MapPin color="#ffff" />
            <p className="text-base w-full  font-normal">
              <span className="text-base text-gray-400">
                {" "}
                Delivering to Dubai
              </span>
              <br /> Update Location
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex gap-1 items-center p-2 m-2 text-2xl font-bold text-white">
            <Image src={uaeFlag} alt="logo image" width={20} height={10} />
            <p className="text-xl font-normal">EA</p>
            <ChevronDown size={16} />
          </div>
        </div>

        <div className="hidden md:flex flex-1 max-w-2xl h-10 mx-4">
          <div className="flex items-center w-full bg-white rounded-xl rounded-l-xl gap-2">
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search products, brands or stores"
              className="bg-transparent border-0 px-2 py-2 flex-1 text-sm"
            />

            {/* Category Dropdown */}
            <ALLCategoryDropdownNavbar />
          </div>
        </div>
        <div className="flex items-center gap-2 mx-4">
          <h2 className="text-white text-sm">
            Hello,sign in
            <br />
            <span className="flex text-sm gap-2 items-center">
              {" "}
              Account & Lists
              <ChevronDown color="#fff" size={18} />
            </span>
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center border p-1 m-2 text-2xl font-bold text-white">
            <MessageSquareMore size={18} color="#e60a0a" className="" />
            <div className="font-normal">
              <p className="text-red-500 text-base m-0">12</p>
              <p className="text-sm m-0">Message</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center border p-1 m-2  font-bold text-white">
            <Heart color="#ffff" size={18} className="" />

            <div className="font-normal">
              <p className="text-[#05FF00] text-base">0</p>
              <p className="text-sm ">Wishlist</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center border p-1 m-2  font-bold text-white">
            <ShoppingCart color="#ffff" size={18} />

            <div className="grid font-normal">
              <p className="text-orange-400 text-base">0</p>
              <p className="text-sm ">Cart</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
