import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Package, ShoppingCart, Video } from 'lucide-react';



export default function Admin() {
  return (
    <div className="min-h-screen  p-6">
      <h1 className="text-3xl font-bold mb-8 ">لوحة التحكم</h1>
      <div className="grid grid-cols-1 md:grid-cols-4  gap-6 w-full">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl font-semibold">المنتجات</CardTitle>
            <Package className="h-8 w-8" />
          </CardHeader>
          <CardContent>
            <Link href="/admin/products">
              <Button variant="outline" className="mt-4 w-full">
                إدارة المنتجات
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl font-semibold">الطلبات</CardTitle>
            <ShoppingCart className="h-8 w-8 " />
          </CardHeader>
          <CardContent>
            <Link href="/admin/orders">
              <Button variant="outline" className="mt-4 w-full">
                إدارة الطلبات
              </Button>
            </Link>
          </CardContent>
        </Card>


        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xl font-semibold">تعلم كيفية الاستخدام</CardTitle>
            <Video className="h-8 w-8 " />
          </CardHeader>
          <CardContent>
            <Link href="/admin/tutorial">
              <Button variant="outline" className="mt-4 w-full">
                شرح استخدام لوحة التحكم
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}