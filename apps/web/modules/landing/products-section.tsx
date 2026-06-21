"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ShoppingCart, Star, Loader2 } from "lucide-react";
import { API } from "@/lib/api";

gsap.registerPlugin(ScrollTrigger);

interface ProductFromAPI {
  id: number;
  name: string;
  price: number;
  image: string;
  discount: number;
  description: string;
  size: string;
  created_at?: string;
  updated_at?: string;
}

interface DisplayProduct {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  sizes: string[];
  inStock: boolean;
  rating: number;
  color?: string;
  type?: string;
}

export default function ProductSection() {
  const [products, setProducts] = useState<DisplayProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`${API}/api/products`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data: ProductFromAPI[] = await res.json();

      const displayProducts: DisplayProduct[] = data.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image || "/placeholder-image.png",
        description: p.description || "لا يوجد وصف",
        sizes: p.size ? p.size.split(",").map((s) => s.trim()) : ["M"],
        inStock: true,
        rating: 4.5,
      }));

      setProducts(displayProducts);
    } catch (err: any) {
      console.error("Error fetching products:", err);
      setError("فشل تحميل المنتجات. حاول مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (loading || products.length === 0) return;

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
  }, [loading, products]);



  if (loading) {
    return (
      <section className="py-16 px-4 md:px-8 flex justify-center items-center min-h-[400px]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-16 px-4 md:px-8 text-center">
        <p className="text-red-500 mb-4">{error}</p>
        <Button onClick={fetchProducts}>محاولة مرة أخرى</Button>
      </section>
    );
  }

  return (
    <section id="products" ref={sectionRef} className="relative py-16 px-4 md:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1
            ref={titleRef}
            className="text-4xl md:text-5xl font-extrabold tracking-tight"
          >
            منتجاتنا
          </h1>
          <Button variant="outline" size="sm" onClick={fetchProducts}>
            تحديث
          </Button>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {products.map((product, index) => (
            <Link href={`/products/${product.id}`} key={product.id} passHref>
              <Card
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-card/50 backdrop-blur-sm border-border/50 cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden bg-muted/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/placeholder-image.png";
                    }}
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
                      {product.type || "ملابس"}
                    </span>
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
                  <span className="text-2xl mt-4 font-bold text-primary">
                    {product.price.toLocaleString()} DA
                  </span>
                  
                </CardFooter>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
