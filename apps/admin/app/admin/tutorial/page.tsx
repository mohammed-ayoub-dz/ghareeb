"use client";

import React, { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  ArrowLeft,
  CheckCircle,
  Package,
  ShoppingCart,
  User,
  Key,
  Copy,
  Trash2,
  Pencil,
  Plus,
} from "lucide-react";

interface TutorialStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function AdminTutorial() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);
  const demoRef = useRef<HTMLDivElement>(null);

  const [currentStep, setCurrentStep] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const steps: TutorialStep[] = [
    {
      id: 0,
      title: "مرحباً بك في لوحة التحكم",
      description:
        "هذا الدليل التفاعلي سيساعدك على فهم كيفية إدارة المتجر بسهولة. اتبع الخطوات بالترتيب أو استخدم الأزرار للتنقل.",
      icon: <User className="h-8 w-8" />,
    },
    {
      id: 1,
      title: "1. تسجيل الدخول",
      description:
        "استخدم اسم المستخدم وكلمة المرور اللذين أعطاك إياهما المطور. تأكد من حفظهما في مكان آمن. بعد تسجيل الدخول، سيتم توجيهك إلى لوحة التحكم الرئيسية.",
      icon: <Key className="h-8 w-8 " />,
    },
    {
      id: 2,
      title: "2. إدارة المنتجات",
      description:
        "من هنا يمكنك إضافة منتجات جديدة، تعديل بياناتها، أو حذفها. كل منتج يحتوي على: اسم، سعر، صورة (رابط)، خصم، وصف، ومقاسات. استخدم نموذج الإضافة أعلى الصفحة.",
      icon: <Package className="h-8 w-8 " />,
    },
    {
      id: 3,
      title: "3. إدارة الطلبات",
      description:
        "هنا ترى جميع الطلبات التي أرسلها الزبائن. يمكنك تغيير حالة الطلب (قيد الانتظار، مؤكد، تم الشحن، تم التوصيل، ملغي). كما يمكنك نسخ رقم الهاتف بنقرة واحدة للتواصل مع الزبون.",
      icon: <ShoppingCart className="h-8 w-8 " />,
    },
    {
      id: 4,
      title: "تهانينا! 🎉",
      description:
        "أنت الآن جاهز لإدارة متجرك بكفاءة. تذكر أن جميع التغييرات تنعكس فوراً على الموقع. إذا احتجت مساعدة، تواصل مع فريق الدعم.",
      icon: <CheckCircle className="h-8 w-8 " />,
    },
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(containerRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
      });

      const currentEl = stepsRef.current[currentStep];
      if (currentEl) {
        gsap.from(currentEl, {
          opacity: 0,
          x: 30,
          duration: 0.6,
          ease: "back.out(1.7)",
          delay: 0.2,
        });
      }

      if (demoRef.current) {
        gsap.from(demoRef.current, {
          opacity: 0,
          scale: 0.95,
          duration: 0.5,
          ease: "power2.out",
          delay: 0.3,
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [currentStep]);

  const goToStep = (index: number) => {
    if (isAnimating) return;
    if (index < 0 || index >= steps.length) return;
    setIsAnimating(true);
    setCurrentStep(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const nextStep = () => goToStep(currentStep + 1);
  const prevStep = () => goToStep(currentStep - 1);

  const renderDemo = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="flex flex-col items-center justify-center h-64  rounded-xl p-6 text-center">
            <div className="text-6xl mb-4">🚀</div>
            <h3 className="text-2xl font-bold">أهلاً بك في متجرك</h3>
            <p className=" mt-2">
              هذا العرض التفاعلي سيأخذك في جولة سريعة لتعلم الأساسيات.
            </p>
          </div>
        );
      case 1:
        return (
          <Card className="max-w-sm mx-auto shadow-md">
            <CardHeader>
              <CardTitle className="text-lg">تسجيل الدخول</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>اسم المستخدم</Label>
                <Input placeholder="admin" value="admin" readOnly className="" />
              </div>
              <div className="space-y-2">
                <Label>كلمة المرور</Label>
                <Input type="password" value="••••••••" readOnly className="" />
              </div>
              <Button className="w-full ">
                <Key className="h-4 w-4 ml-2" />
                تسجيل الدخول
              </Button>
            </CardContent>
          </Card>
        );
      case 2:
        return (
          <div className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Plus className="h-4 w-4" />
                    إضافة منتج
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Input placeholder="اسم المنتج" />
                  <Input placeholder="السعر" type="number" />
                  <Button size="sm" className="w-full ">
                    إضافة
                  </Button>
                </CardContent>
              </Card>
              <Card className="flex-1">
                <CardHeader>
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Pencil className="h-4 w-4 " />
                    تعديل / حذف
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>المنتج</TableHead>
                        <TableHead>السعر</TableHead>
                        <TableHead>إجراء</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>قميص</TableCell>
                        <TableCell>150 دج</TableCell>
                        <TableCell className="flex gap-1">
                          <Button size="sm" variant="outline">
                            <Pencil className="h-3 w-3" />
                          </Button>
                          <Button size="sm" variant="destructive">
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        );
      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">قائمة الطلبات</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>#</TableHead>
                    <TableHead>الزبون</TableHead>
                    <TableHead>الهاتف</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead>نسخ</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell>1</TableCell>
                    <TableCell>أحمد محمد</TableCell>
                    <TableCell dir="ltr">0555123456</TableCell>
                    <TableCell>
                      <Select defaultValue="pending">
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">قيد الانتظار</SelectItem>
                          <SelectItem value="confirmed">مؤكد</SelectItem>
                          <SelectItem value="shipped">تم الشحن</SelectItem>
                          <SelectItem value="delivered">تم التوصيل</SelectItem>
                          <SelectItem value="cancelled">ملغي</SelectItem>
                        </SelectContent>
                      </Select>
                    </TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost">
                        <Copy className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        );
      case 4:
        return (
          <div className="flex flex-col items-center justify-center h-64  rounded-xl p-6 text-center">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-2xl font-bold ">أنت جاهز!</h3>
            <p className=" mt-2">
              الآن يمكنك البدء في إدارة متجرك بثقة.
            </p>
            <Badge className="mt-4  px-4 py-2">
              انطلق
            </Badge>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div ref={containerRef} className="container mx-auto py-8 px-4 max-w-6xl">
      <h1 className="text-3xl font-bold text-center mb-8 ">
        دليل استخدام لوحة التحكم
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <div className="sticky top-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">الخطوات</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {steps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => goToStep(index)}
                    className={`w-full text-right p-3 rounded-lg transition-all duration-200 flex items-center gap-3 ${
                      index === currentStep
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                        : ""
                    }`}
                  >
                    <span className="flex-shrink-0">{step.icon}</span>
                    <span className="flex-1 text-sm font-medium">{step.title}</span>
                    {index === currentStep && (
                      <ArrowRight className="h-4 w-4 text-primary" />
                    )}
                  </button>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div
            ref={(el) => {
              if (el) stepsRef.current[currentStep] = el;
            }}
            className="bg-white rounded-xl shadow-md p-6"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-shrink-0 mt-1">{steps[currentStep].icon}</div>
              <div>
                <h2 className="text-xl font-bold">
                  {steps[currentStep].title}
                </h2>
                <p className="text-gray-600 mt-1 leading-relaxed">
                  {steps[currentStep].description}
                </p>
              </div>
            </div>
          </div>

          <div
            ref={demoRef}
            className="rounded-xl p-4 border shadow-sm min-h-[300px]"
          >
            {renderDemo()}
          </div>

          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 0 || isAnimating}
              className="flex items-center gap-2"
            >
              <ArrowRight className="h-4 w-4" />
              السابق
            </Button>
            <span className="text-sm ">
              الخطوة {currentStep + 1} من {steps.length}
            </span>
            <Button
              variant="default"
              onClick={nextStep}
              disabled={currentStep === steps.length - 1 || isAnimating}
              className="flex items-center gap-2 bg-primary hover:bg-primary/90"
            >
              التالي
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}