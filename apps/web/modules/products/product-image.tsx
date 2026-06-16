"use client";

import { forwardRef, useState } from "react";
import Image from "next/image";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExternalLink, ZoomIn } from "lucide-react";
import { Product } from "@/lib/product-data";

interface ProductImageProps {
  product: Product;
}

export const ProductImage = forwardRef<HTMLDivElement, ProductImageProps>(
  ({ product }, ref) => {
    const [open, setOpen] = useState(false);

    return (
      <div
        ref={ref}
        className="relative aspect-square w-full bg-muted/30 rounded-2xl overflow-hidden shadow-xl group"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
        {!product.inStock && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10">
            <span className="text-white font-bold text-xl px-6 py-3 bg-red-600/90 rounded-full">
              غير متوفر
            </span>
          </div>
        )}

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="absolute bottom-4 right-4 rounded-full bg-white/80 backdrop-blur-sm hover:bg-white shadow-lg transition-all opacity-0 group-hover:opacity-100"
              aria-label="تكبير الصورة"
            >
              <ExternalLink className="w-5 h-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[90vw] max-h-[90vh] p-0 bg-transparent border-none shadow-none">
            <div className="relative w-full h-[80vh]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }
);

ProductImage.displayName = "ProductImage";