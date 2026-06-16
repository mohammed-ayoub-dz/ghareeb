"use client";

import { forwardRef } from "react";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { Product } from "@/lib/product-data";

interface ProductDetailsProps {
  product: Product;
}

export const ProductDetails = forwardRef<HTMLDivElement, ProductDetailsProps>(
  ({ product }, ref) => {
    return (
      <div ref={ref} className="flex flex-col gap-4">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight">
          {product.name}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="bg-muted px-3 py-1 rounded-full font-medium">
            {product.type}
          </span>
          <span className="text-muted-foreground">اللون: {product.color}</span>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < Math.floor(product.rating)
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-muted-foreground/30"
                )}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">
              ({product.rating})
            </span>
          </div>
        </div>

        <p className="text-muted-foreground leading-relaxed text-base">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {product.sizes.map((size) => (
            <span
              key={size}
              className="border border-border rounded-md px-3 py-1.5 text-sm bg-background/50 hover:bg-muted/50 transition-colors"
            >
              {size}
            </span>
          ))}
        </div>
      </div>
    );
  }
);

ProductDetails.displayName = "ProductDetails";