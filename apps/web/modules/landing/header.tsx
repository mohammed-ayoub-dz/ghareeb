"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Menu, X } from "lucide-react";

export default function HeaderSection() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "الرئيسية", href: "/" },
    { name: "منتجاتنا", href: "/products" },
    { name: "خدماتنا", href: "/services" },
    { name: "اتصل بنا", href: "/contact" },
  ];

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

          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`
                    relative px-4 py-2 text-sm lg:text-base font-medium rounded-full
                    transition-all duration-200 ease-out
                    ${
                      isActive
                        ? "bg-muted"
                        : ""
                    }
                  `}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="relative rounded-fulltransition-all duration-200 hover:scale-105"
              aria-label="عربة التسوق"
            >
              <ShoppingCart className="h-5 w-5" />
             
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full  transition-all duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        <div
          className={`
            md:hidden absolute top-full left-0 right-0 mt-3 mx-4
            transform transition-all duration-300 ease-out origin-top
            ${
              isMobileMenuOpen
                ? "opacity-100 scale-100 pointer-events-auto"
                : "opacity-0 scale-95 pointer-events-none"
            }
          `}
        >
          <div className=" backdrop-blur-xl rounded-2xl shadow-xl  overflow-hidden">
            <nav className="flex flex-col py-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`
                      px-6 py-3 text-right text-base font-medium transition-colors duration-150
                      ${
                        isActive
                          ? "bg-muted"
                          : ""
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}