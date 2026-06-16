"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "prod-001",
    name: "قميص أبيض بسحاب",
    type: "سحاب كامل (Zip-up)",
    color: "أبيض",
    price: 3900,
    image: "/Screenshot From 2026-06-16 05-55-21.png",
    description: "قميص كلاسيكي باللون الأبيض الناصع مع سحاب كامل وطبعة بسيطة على الصدر.",
    sizes: ["S", "M", "L", "XL"],
    inStock: true,
    rating: 4.5,
  },
  {
    id: "prod-002",
    name: "قميص أزرق سماوي عادي",
    type: "بلوفر (Pullover)",
    color: "أزرق سماوي",
    price: 3500,
    image: "/Screenshot From 2026-06-16 05-55-35.png",
    description: "قميص مريح بلون أزرق سماوي هادئ، يتميز بجيوب أمامية وطبعة ناعمة.",
    sizes: ["M", "L", "XL"],
    inStock: true,
    rating: 4.7,
  },
  {
    id: "prod-003",
    name: "قميص رمادي فاتح بسحاب",
    type: "سحاب كامل (Zip-up)",
    color: "رمادي فاتح",
    price: 3900,
    image: "/Screenshot From 2026-06-16 05-55-47.png",
    description: "قميص رمادي كاجوال بخامات ممتازة وسحاب متين، مثالي للمظهر اليومي.",
    sizes: ["S", "M", "L"],
    inStock: false,
    rating: 4.3,
  },
  {
    id: "prod-004",
    name: "قميص رمادي غامق عادي",
    type: "بلوفر (Pullover)",
    color: "رمادي غامق",
    price: 3500,
    image: "/Screenshot From 2026-06-16 05-55-57.png",
    description: "قميص بلوفر بلون رمادي فاحم وتصميم مريح وعصري.",
    sizes: ["S", "M", "L", "XL", "XXL"],
    inStock: true,
    rating: 4.8,
  },
  {
    id: "prod-005",
    name: "قميص أسود مطفي عادي",
    type: "بلوفر (Pullover)",
    color: "أسود",
    price: 3700,
    image: "/Screenshot From 2026-06-16 05-56-02.png",
    description: "قميص أسود أنيق وناعم، قطعة أساسية لا غنى عنها في خزانة ملابسك.",
    sizes: ["M", "L", "XL"],
    inStock: true,
    rating: 4.9,
  },
];

export default function ProductSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        cardRefs.current,
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-16 px-4 md:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <h1
          ref={titleRef}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 tracking-tight"
        >
          منتجاتنا
        </h1>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.map((product, index) => {
            const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(product.rating) ? 1 : 0);
            return (
              <Card
                key={product.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50"
              >
                <div className="relative aspect-square overflow-hidden bg-muted/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {!product.inStock && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <span className="text-white font-bold text-lg px-4 py-2 bg-red-600/80 rounded-full">
                        غير متوفر
                      </span>
                    </div>
                  )}
                </div>

                <CardContent className="p-4 space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-lg leading-tight line-clamp-1">
                      {product.name}
                    </h3>
                    <span className="text-sm font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      {product.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <span>اللون: {product.color}</span>
                    <span className="mx-1">•</span>
                    <div className="flex items-center gap-0.5">
                      {stars.map((filled, i) => (
                        <Star
                          key={i}
                          className={`w-3.5 h-3.5 ${
                            filled ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"
                          }`}
                        />
                      ))}
                      <span className="ml-1 text-xs">{product.rating}</span>
                    </div>
                  </div>

                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {product.sizes.map((size) => (
                      <span
                        key={size}
                        className="text-xs border border-border rounded-md px-2 py-0.5 bg-background/50"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="p-4 pt-0 flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">
                    {product.price.toLocaleString()} DA
                  </span>
                  <Button
                    size="sm"
                    className="gap-1.5 rounded-full"
                    disabled={!product.inStock}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    أضف
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}