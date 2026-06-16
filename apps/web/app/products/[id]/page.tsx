"use client";

import { useEffect, useRef, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ShoppingCart, Star } from "lucide-react";
import { products } from "@/lib/product-data";
import { ProductImage } from "@/modules/products/product-image";
import { ProductDetails } from "@/modules/products/product-details";
import { ProductActions } from "@/modules/products/product-actions";
import { OrderDialog } from "@/modules/products/order-dialog";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

function shuffleArray<T>(array: T[], count: number): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export default function ProductPage() {
  const params = useParams();
  const productId = (params?.id as string) || "prod-001";
  const product = products.find((p) => p.id === productId) || products[0];

  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  // منتجات عشوائية (6) باستثناء المنتج الحالي
  const relatedProducts = useMemo(() => {
    const others = products.filter((p) => p.id !== product.id);
    return shuffleArray(others, 6);
  }, [product.id]);

  // Refs لبطاقات المنتجات الإضافية
  const relatedTitleRef = useRef<HTMLHeadingElement>(null);
  const relatedGridRef = useRef<HTMLDivElement>(null);
  const relatedCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // أنيميشن المنتج الرئيسي
      gsap.fromTo(
        imageRef.current,
        { x: -60, opacity: 0, rotationY: -10 },
        {
          x: 0,
          opacity: 1,
          rotationY: 0,
          duration: 0.9,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        infoRef.current,
        { x: 60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          delay: 0.2,
          ease: "power3.out",
        }
      );

      // أنيميشن قسم "منتجات قد تعجبك"
      gsap.fromTo(
        relatedTitleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: relatedTitleRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        relatedCardRefs.current,
        { y: 50, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.06,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: relatedGridRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen w-full bg-white relative text-gray-800">
      {/* خلفية شبكية */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 5px, rgba(75, 85, 99, 0.06) 5px, rgba(75, 85, 99, 0.06) 6px, transparent 6px, transparent 15px),
            repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(75, 85, 99, 0.06) 5px, rgba(75, 85, 99, 0.06) 6px, transparent 6px, transparent 15px),
            repeating-linear-gradient(0deg, transparent, transparent 10px, rgba(107, 114, 128, 0.04) 10px, rgba(107, 114, 128, 0.04) 11px, transparent 11px, transparent 30px),
            repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(107, 114, 128, 0.04) 10px, rgba(107, 114, 128, 0.04) 11px, transparent 11px, transparent 30px)
          `,
        }}
      />

      <div ref={sectionRef} className="relative z-10 py-8 px-4 md:px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900 mb-6 transition-colors group"
          >
            <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            العودة إلى المنتجات
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <ProductImage ref={imageRef} product={product} />
            <div ref={infoRef} className="flex flex-col gap-4">
              <ProductDetails product={product} />
              <ProductActions product={product}>
                <OrderDialog product={product} />
              </ProductActions>
            </div>
          </div>
        </div>

        {/* قسم المنتجات الإضافية */}
        {relatedProducts.length > 0 && (
          <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-gray-200/60">
            <h2
              ref={relatedTitleRef}
              className="text-3xl md:text-4xl font-extrabold text-center mb-12 tracking-tight"
            >
              منتجات قد تعجبك
            </h2>

            <div
              ref={relatedGridRef}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6"
            >
              {relatedProducts.map((p, index) => {
                const stars = Array.from({ length: 5 }, (_, i) =>
                  i < Math.floor(p.rating) ? 1 : 0
                );
                return (
                  <Card
                    key={p.id}
                    ref={(el) => {
                      relatedCardRefs.current[index] = el;
                    }}
                    className="group relative overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white/80 backdrop-blur-sm border-gray-200/60"
                  >
                    <Link href={`/products/${p.id}`} className="block">
                      <div className="relative aspect-square overflow-hidden bg-gray-100">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {!p.inStock && (
                          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                            <span className="text-white font-bold text-lg px-4 py-2 bg-red-600/80 rounded-full">
                              غير متوفر
                            </span>
                          </div>
                        )}
                      </div>
                    </Link>

                    <CardContent className="p-4 space-y-2">
                      <Link href={`/products/${p.id}`}>
                        <h3 className="font-bold text-lg leading-tight line-clamp-1 hover:text-primary transition-colors">
                          {p.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <span>اللون: {p.color}</span>
                        <span className="mx-1">•</span>
                        <div className="flex items-center gap-0.5">
                          {stars.map((filled, i) => (
                            <Star
                              key={i}
                              className={cn(
                                "w-3.5 h-3.5",
                                filled
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "text-gray-300"
                              )}
                            />
                          ))}
                          <span className="ml-1 text-xs">{p.rating}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {p.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {p.sizes.slice(0, 4).map((size) => (
                          <span
                            key={size}
                            className="text-xs border border-gray-200 rounded-md px-2 py-0.5 bg-gray-50"
                          >
                            {size}
                          </span>
                        ))}
                        {p.sizes.length > 4 && (
                          <span className="text-xs text-gray-400">+{p.sizes.length - 4}</span>
                        )}
                      </div>
                    </CardContent>

                    <CardFooter className="p-4 pt-0 flex items-center justify-between">
                      <span className="text-xl font-bold text-gray-900">
                        {p.price.toLocaleString()} DA
                      </span>
                      <Button
                        size="sm"
                        className="gap-1.5 rounded-full"
                        disabled={!p.inStock}
                        asChild={p.inStock}
                      >
                        {p.inStock ? (
                          <Link href={`/products/${p.id}`}>
                            <ShoppingCart className="w-4 h-4" />
                            عرض
                          </Link>
                        ) : (
                          <>
                            <ShoppingCart className="w-4 h-4" />
                            غير متوفر
                          </>
                        )}
                      </Button>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}