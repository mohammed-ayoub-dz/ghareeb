"use client";

import { ReactNode } from "react";
import { Product } from "@/lib/product-data";

interface ProductActionsProps {
  product: Product;
  children: ReactNode;
}

export function ProductActions({ product, children }: ProductActionsProps) {
  return (
    <div className="flex items-center justify-between mt-6 pt-6 border-t">
      <div>
        <span className="text-sm text-muted-foreground">السعر</span>
        <span className="text-3xl font-bold text-primary block">
          {product.price.toLocaleString()} DA
        </span>
      </div>
      {children}
    </div>
  );
}