/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ShoppingCart, Star, Loader2 } from "lucide-react";
import { API } from "@/lib/api";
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
  const router = useRouter();
  const productId = (params?.id as string) || "";
  const [product, setProduct] = useState<any>(null);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [orderSubmitting, setOrderSubmitting] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [orderSuccess, setOrderSuccess] = useState(false);
const [orderDialogOpen, setOrderDialogOpen] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const relatedTitleRef = useRef<HTMLHeadingElement>(null);
  const relatedGridRef = useRef<HTMLDivElement>(null);
  const relatedCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!productId) {
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const productRes = await fetch(`${API}/api/products/${productId}`, {
          credentials: "include",
        });
        if (!productRes.ok) {
          if (productRes.status === 404) {
            router.push("/404");
            return;
          }

          if (productRes.status === 429) {
            throw new Error("لقد ارسلت الكثير من الطلبات يرجى الانتظار لثواني ثم اعادة المحاولة")
          }
          throw new Error("فشل تحميل المنتج");
        }
        const productData = await productRes.json();

        const allRes = await fetch(`${API}/api/products`, {
          credentials: "include",
        });
        if (!allRes.ok) throw new Error("فشل تحميل المنتجات");
        const allData = await allRes.json();

        setProduct(productData);
        setAllProducts(allData);
      } catch (err : any) {
        setError(err.message || "حدث خطأ غير متوقع");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId, router]);

  const displayProduct = useMemo(() => {
    if (!product) return null;
    return {
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image || "/placeholder-image.png",
      description: product.description || "لا يوجد وصف",
      sizes: product.size ? product.size.split(",").map((s: string) => s.trim()) : ["M"],
      inStock: true,
      rating: 4.5,
      color: "متعدد",
      type: "ملابس",
      discount: product.discount || 0,
    };
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!displayProduct) return [];
    const others = allProducts.filter((p) => p.id !== displayProduct.id);
    const shuffled = shuffleArray(others, 6);
    return shuffled.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      image: p.image || "/placeholder-image.png",
      description: p.description || "",
      sizes: p.size ? p.size.split(",").map((s: string) => s.trim()) : ["M"],
      inStock: true,
      rating: 4.5,
      color: "متعدد",
    }));
  }, [allProducts, displayProduct]);

  const handleCreateOrder = async (orderData: {
    first_name: string;
    last_name: string;
    phone: string;
    state: string;
    items: { product_id: number; quantity: number; price: number }[];
  }) => {
    setOrderSubmitting(true);
    setOrderError(null);
    setOrderSuccess(false);

    try {
      const response = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "فشل إنشاء الطلب");
      }

      const result = await response.json();
      setOrderSuccess(true);
      return result;
    } catch (err : any) {
      setOrderError(err.message || "حدث خطأ أثناء إنشاء الطلب");
      throw err;
    } finally {
      setOrderSubmitting(false);
    }
  };

  useEffect(() => {
    if (loading || !displayProduct) return;

    const ctx = gsap.context(() => {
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
  }, [loading, displayProduct]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>
        <Button onClick={() => window.location.reload()}>إعادة المحاولة</Button>
      </div>
    );
  }

  if (!displayProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>المنتج غير موجود</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-white relative text-gray-800">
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
            <ProductImage ref={imageRef} product={displayProduct} />
            <div ref={infoRef} className="flex flex-col gap-4">
              <ProductDetails product={displayProduct} />
              <ProductActions product={displayProduct}>
                <OrderDialog
                  product={displayProduct}
                  open={orderDialogOpen}
                  onOpenChange={setOrderDialogOpen}
                  onCreateOrder={handleCreateOrder}
                  isSubmitting={orderSubmitting}
                  error={orderError}
                  success={orderSuccess}
                />
              </ProductActions>
            </div>
          </div>
        </div>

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
                        {p.sizes.slice(0, 4).map((size: any) => (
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
