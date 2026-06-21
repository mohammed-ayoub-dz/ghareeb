"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import InstaIcon from "./insta-icon";

export default function HeaderSection() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-7xl mx-4 md:mx-6 lg:mx-8">
        <div
          className={`
            relative flex items-center justify-between gap-4 px-4 py-2 md:px-6 md:py-3
            backdrop-blur-xl
            rounded-2xl md:rounded-full
            transition-all duration-300 ease-out
            ${isScrolled ? "shadow-lg shadow-black/5 dark:shadow-black/20" : "shadow-md shadow-black/5"}
          `}
        >
          <Link
            href="/"
            className="group flex items-center gap-2 text-2xl md:text-3xl font-black tracking-tight transition-transform duration-200 hover:scale-105"
          >
            <span className="bg-gradient-to-l from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 bg-clip-text text-transparent">
              غريب
            </span>
          </Link>

         

          <div className="flex items-center gap-2">
           
            <Link href={"https://www.instagram.com/ghareeb.brand1/"} target="_blank">

            <Button
              variant="outline"
              size="icon"
              className="relative rounded-fulltransition-all duration-200 hover:scale-105"
            >
              <InstaIcon />
             
            </Button>
</Link>
              

          
          </div>
        </div>

   
      </div>
    </header>
  );
}