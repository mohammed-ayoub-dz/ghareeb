"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Loader2 } from "lucide-react";
import { useController, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LocationSelector } from "./location-selector";
import { Product } from "@/lib/product-data"
import { PhoneInput } from "@/components/ui/phone-input";
import { orderSchema, OrderFormValues } from "@/lib/product-utils";

interface OrderDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function OrderDialog({ product, open, onOpenChange }: OrderDialogProps) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
    watch,
  } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      wilayaId: "",
      communeId: "",
    },
  });

  const wilayaId = watch("wilayaId");
  const communeId = watch("communeId");

  const onSubmit = (data: OrderFormValues) => {
    console.log(" Order Data:", {
      ...data,
      product: product.name,
      productId: product.id,
      price: product.price,
    });
    alert("تم ارسال الطلب ");
    onOpenChange(false);
    reset();
  };

  const handleWilayaSelect = (id: string) => {
    setValue("wilayaId", id, { shouldValidate: true });
    setValue("communeId", "", { shouldValidate: true });
  };

  const handleCommuneSelect = (id: string) => {
    setValue("communeId", id, { shouldValidate: true });
  };

  const { field: phoneField } = useController({
    name: "phone",
    control,
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button
          size="lg"
          className="gap-2 rounded-full px-8 shadow-lg hover:shadow-xl transition-all"
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-5 h-5" />
          اطلب الآن
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            طلب المنتج
          </DialogTitle>
          <p className="text-center text-sm text-muted-foreground">
            {product.name}
          </p>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium mb-1">
                الاسم
              </label>
              <Input
                id="firstName"
                placeholder="أدخل اسمك"
                {...register("firstName")}
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className="text-sm text-red-500 mt-1">{errors.firstName.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="lastName" className="block text-sm font-medium mb-1">
                اللقب
              </label>
              <Input
                id="lastName"
                placeholder="أدخل اللقب"
                {...register("lastName")}
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && (
                <p className="text-sm text-red-500 mt-1">{errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium mb-1">
              رقم الهاتف
            </label>
            <PhoneInput
              id="phone"
              placeholder="05XX XX XX XX"
              value={phoneField.value}
              onChange={phoneField.onChange}
              aria-invalid={!!errors.phone}
            />
            {errors.phone && (
              <p className="text-sm text-red-500 mt-1">{errors.phone.message}</p>
            )}
          </div>

          <LocationSelector
            wilayaId={wilayaId}
            communeId={communeId}
            onWilayaSelect={handleWilayaSelect}
            onCommuneSelect={handleCommuneSelect}
            errors={errors}
          />

          <Button type="submit" className="w-full rounded-full gap-2" size="lg">
            تأكيد الطلب
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
