/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Trash2, Loader2, Copy } from 'lucide-react';
import { toast } from "sonner";
import axios from 'axios';
import { NumberTicker } from '@/components/ui/number-ticker';
import { wilaya } from './wilaya';

interface Order {
  id: number;
  first_name: string;
  last_name: string;
  phone: string;
  state: string;
  status: string;
  created_at?: string;
  updated_at?: string;
}

const API_BASE = 'https://ghareeb-production.up.railway.app/api';

export default function OrdersManagePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [_error, setError] = useState<string | null>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState<Order | null>(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/orders`, {
        withCredentials: true,
      });
      setOrders(response.data);
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'فشل تحميل الطلبات';
      setError(message);
      console.log(err)
      toast('فشل تحميل الطلبات');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateOrderStatus = async (id: number, newStatus: string) => {
    try {
      const orderToUpdate = orders.find(o => o.id === id);
      if (!orderToUpdate) return;

      const updatedData = { ...orderToUpdate, status: newStatus };

      await axios.put(`${API_BASE}/orders/${id}`, updatedData, {
        headers: { 'Content-Type': 'application/json' },
        withCredentials: true,
      });

      setOrders(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
      toast('تم تحديث حالة الطلب بنجاح');
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'فشل تحديث الحالة';
      toast(message);
    }
  };

  const copyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone).then(() => {
      toast('تم نسخ رقم الهاتف');
    }).catch(() => {
      toast('فشل نسخ الرقم');
    });
  };

  const handleDelete = async () => {
    if (!orderToDelete) return;
    try {
      await axios.delete(`${API_BASE}/orders/${orderToDelete.id}`, {
        withCredentials: true,
      });
      toast('تم حذف الطلب بنجاح');
      await fetchOrders();
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'فشل الحذف';
      toast(message);
    } finally {
      setDeleteDialogOpen(false);
      setOrderToDelete(null);
    }
  };

  const getStatusBadge = (status: string) => {
    const colors: Record<string, string> = {
      pending: 'bg-yellow-100 text-yellow-800',
      confirmed: 'bg-blue-100 text-blue-800',
      shipped: 'bg-purple-100 text-purple-800',
      delivered: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    const labels: Record<string, string> = {
      pending: 'قيد الانتظار',
      confirmed: 'تم التأكيد',
      shipped: 'تم الشحن',
      delivered: 'تم التوصيل',
      cancelled: 'ملغي',
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status] || 'bg-gray-100'}`}>
        {labels[status] || status}
      </span>
    );
  };

  const getWilayaName = (stateId: string | number): string => {
    if (!stateId) return 'غير معروف';
    const id = typeof stateId === 'string' ? parseInt(stateId, 10) : stateId;
    const found = (wilaya?.wilayas || []).find((w: any) => w.id === id);
    return found?.name_ar || String(stateId);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">إدارة الطلبات</h1>
      <div className='w-full flex justify-center items-center flex-col mb-4'>
        <NumberTicker
            value={orders.length}
            className="text-5xl font-medium tracking-tighter whitespace-pre-wrap text-black dark:text-white"
        />
        <p>عدد الطلبات</p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-gray-500" />
        </div>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>قائمة الطلبات ({orders.length})</CardTitle>
          </CardHeader>
          <CardContent>
            {orders.length === 0 ? (
              <p className="text-center py-8 text-gray-500">لا توجد طلبات</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>#</TableHead>
                    <TableHead>الاسم</TableHead>
                    <TableHead>الهاتف</TableHead>
                    <TableHead>الولاية</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead className="text-center">نسخ الهاتف</TableHead>
                    <TableHead className="text-center">حذف</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>{order.id}</TableCell>
                      <TableCell className="font-medium">{order.first_name} {order.last_name}</TableCell>
                      <TableCell dir="ltr">{order.phone}</TableCell>
                      <TableCell>{getWilayaName(order.state)}</TableCell>
                      <TableCell>
                        <Select
                          value={order.status}
                          onValueChange={(value) => updateOrderStatus(order.id, value)}
                        >
                          <SelectTrigger className="w-36">
                            <SelectValue>
                              {getStatusBadge(order.status)}
                            </SelectValue>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">قيد الانتظار</SelectItem>
                            <SelectItem value="confirmed">تم التأكيد</SelectItem>
                            <SelectItem value="shipped">تم الشحن</SelectItem>
                            <SelectItem value="delivered">تم التوصيل</SelectItem>
                            <SelectItem value="cancelled">ملغي</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyPhone(order.phone)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            setOrderToDelete(order);
                            setDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      )}

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>تأكيد الحذف</DialogTitle>
            <DialogDescription>
              هل أنت متأكد من حذف الطلب رقم "{orderToDelete?.id}"؟ هذا الإجراء لا يمكن التراجع عنه.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              إلغاء
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              حذف
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
