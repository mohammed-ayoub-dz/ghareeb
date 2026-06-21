/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ShoppingCart, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useController, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LocationSelector } from "./location-selector";
import { PhoneInput } from "@/components/ui/phone-input";
import { orderSchema, OrderFormValues } from "@/lib/product-utils";
import { Product } from "@/lib/product-data";

interface OrderDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateOrder: (data: {
    first_name: string;
    last_name: string;
    phone: string;
    state: string;
    items: { product_id: number; quantity: number; price: number }[];
  }) => Promise<any>;
  isSubmitting: boolean;
  error: string | null;
  success: boolean;
}

export function OrderDialog({
  product,
  open,
  onOpenChange,
  onCreateOrder,
  isSubmitting,
  error,
  success,
}: OrderDialogProps) {
  const [localError, setLocalError] = useState<string | null>(null);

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

  useEffect(() => {
    if (!open) {
      setLocalError(null);
      reset();
    }
  }, [open, reset]);

  const onSubmit = async (data: OrderFormValues) => {
    setLocalError(null);

    const orderPayload = {
      first_name: data.firstName,
      last_name: data.lastName,
      phone: data.phone,
      state: data.communeId || data.wilayaId,
      items: [
        {
          product_id: product.id,
          quantity: 1,
          price: product.price,
        },
      ],
    };

    try {
      await onCreateOrder(orderPayload as any);
      onOpenChange(false);
    } catch (err : any) {
      setLocalError(err.message || "حدث خطأ أثناء إنشاء الطلب");
    }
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

  const displayError = error || localError;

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
          {success && (
            <div className="flex items-center gap-2 justify-center p-2  mt-2">
              <CheckCircle className="w-5 h-5" />
              <span>تم إنشاء الطلب بنجاح</span>
            </div>
          )}
          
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
                disabled={isSubmitting || success}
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
                disabled={isSubmitting || success}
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
              disabled={isSubmitting || success}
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

          <Button
            type="submit"
            className="w-full rounded-full gap-2"
            size="lg"
            disabled={isSubmitting || success}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                جاري الإرسال...
              </>
            ) : (
              "تأكيد الطلب"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}