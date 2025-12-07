"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Plus, Search, Users, TrendingUp, ArrowUpRight, Filter, Download, Trash2, Edit } from "lucide-react";

interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  points: number;
  status: string;
  joinDate: string;
  avatar: string;
}

const initialCustomers: Customer[] = [
  {
    id: 1,
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "0501234567",
    points: 1250,
    status: "نشط",
    joinDate: "2024-01-15",
    avatar: "أ",
  },
  {
    id: 2,
    name: "فاطمة علي",
    email: "fatima@example.com",
    phone: "0502345678",
    points: 890,
    status: "نشط",
    joinDate: "2024-02-20",
    avatar: "ف",
  },
  {
    id: 3,
    name: "خالد سعيد",
    email: "khalid@example.com",
    phone: "0503456789",
    points: 2100,
    status: "نشط",
    joinDate: "2023-12-10",
    avatar: "خ",
  },
  {
    id: 4,
    name: "سارة أحمد",
    email: "sara@example.com",
    phone: "0504567890",
    points: 450,
    status: "غير نشط",
    joinDate: "2024-03-05",
    avatar: "س",
  },
  {
    id: 5,
    name: "محمد حسن",
    email: "mohammed@example.com",
    phone: "0505678901",
    points: 3200,
    status: "نشط",
    joinDate: "2023-11-22",
    avatar: "م",
  },
];

const stats = [
  {
    title: "إجمالي العملاء",
    value: "1,234",
    change: "+12%",
    icon: Users,
    color: "from-purple-50 to-purple-100",
    iconColor: "bg-purple-600",
  },
  {
    title: "العملاء النشطون",
    value: "856",
    change: "+8%",
    icon: TrendingUp,
    color: "from-green-50 to-green-100",
    iconColor: "bg-green-500",
  },
  {
    title: "متوسط النقاط",
    value: "1,450",
    change: "+15%",
    icon: TrendingUp,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    title: "معدل النمو",
    value: "78%",
    change: "+5%",
    icon: TrendingUp,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    points: 0,
    status: "نشط",
  });

  const handleAdd = () => {
    setFormData({ name: "", email: "", phone: "", points: 0, status: "نشط" });
    setIsAddModalOpen(true);
  };

  const handleEdit = (customer: Customer) => {
    setSelectedCustomer(customer);
    setFormData({
      name: customer.name,
      email: customer.email,
      phone: customer.phone,
      points: customer.points,
      status: customer.status,
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا العميل؟")) {
      setCustomers(customers.filter((c) => c.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedCustomer) {
      // تعديل
      setCustomers(
        customers.map((c) =>
          c.id === selectedCustomer.id
            ? {
                ...c,
                ...formData,
                avatar: formData.name.charAt(0),
              }
            : c
        )
      );
      setIsEditModalOpen(false);
      setSelectedCustomer(null);
    } else {
      // إضافة
      const newCustomer: Customer = {
        id: customers.length + 1,
        ...formData,
        joinDate: new Date().toISOString().split("T")[0],
        avatar: formData.name.charAt(0),
      };
      setCustomers([...customers, newCustomer]);
      setIsAddModalOpen(false);
    }
    setFormData({ name: "", email: "", phone: "", points: 0, status: "نشط" });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">العملاء</h1>
          <p className="text-gray-500 mt-1">إدارة بيانات العملاء ونقاط الولاء</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-gray-200">
            <Filter className="ml-2 h-4 w-4" />
            تصفية
          </Button>
          <Button
            className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
            onClick={handleAdd}
          >
            <Plus className="ml-2 h-4 w-4" />
            إضافة عميل جديد
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className={`shadow-lg border-0 bg-gradient-to-br ${stat.color}`}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`h-12 w-12 rounded-full ${stat.iconColor} flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-1 text-sm text-green-600">
                  <ArrowUpRight className="h-4 w-4" />
                  <span>{stat.change} من الشهر الماضي</span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Customers Table */}
      <Card className="shadow-xl border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-white border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">بيانات العملاء</CardTitle>
              <p className="text-sm text-gray-500 mt-1">قائمة بجميع العملاء المسجلين</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 pointer-events-none" />
                <input
                  type="search"
                  placeholder="بحث عن عميل...."
                  className="h-10 w-64 rounded-lg border border-gray-200 bg-white pr-10 pl-4 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
              </div>
              <Button variant="outline" className="border-gray-200 hover:bg-gray-50">
                <Download className="ml-2 h-4 w-4" />
                تصدير
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-gray-200 bg-gray-50/50">
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">العميل</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">البريد الإلكتروني</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">الهاتف</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">النقاط</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">الحالة</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">تاريخ الانضمام</TableHead>
                  <TableHead className="text-right text-sm font-semibold text-gray-700 py-4 px-6">الإجراءات</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer, index) => (
                  <TableRow 
                    key={customer.id} 
                    className={`border-b border-gray-100 hover:bg-gray-50/50 transition-colors ${
                      index === customers.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <TableCell className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0 shadow-sm">
                          {customer.avatar}
                        </div>
                        <span className="font-medium text-gray-900">{customer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4 px-6 text-gray-600">{customer.email}</TableCell>
                    <TableCell className="py-4 px-6 text-gray-600">{customer.phone}</TableCell>
                    <TableCell className="py-4 px-6">
                      <span className="font-semibold text-purple-600">
                        {customer.points.toLocaleString()}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 px-6">
                      <span
                        className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${
                          customer.status === "نشط"
                            ? "bg-green-100 text-green-800"
                            : "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 px-6 text-gray-600">{customer.joinDate}</TableCell>
                    <TableCell className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3 text-purple-600 hover:text-purple-700 hover:bg-purple-50"
                          onClick={() => handleEdit(customer)}
                        >
                          <Edit className="h-3.5 w-3.5 ml-1.5" />
                          تعديل
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 px-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                          onClick={() => handleDelete(customer.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5 ml-1.5" />
                          حذف
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="إضافة عميل جديد"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الهاتف</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">النقاط</label>
            <input
              type="number"
              required
              value={formData.points}
              onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="نشط">نشط</option>
              <option value="غير نشط">غير نشط</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => setIsAddModalOpen(false)}
            >
              إلغاء
            </Button>
            <Button type="submit" className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700">
              إضافة
            </Button>
          </div>
        </form>
      </Modal>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCustomer(null);
        }}
        title="تعديل بيانات العميل"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الاسم</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الهاتف</label>
            <input
              type="tel"
              required
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">النقاط</label>
            <input
              type="number"
              required
              value={formData.points}
              onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="نشط">نشط</option>
              <option value="غير نشط">غير نشط</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                setIsEditModalOpen(false);
                setSelectedCustomer(null);
              }}
            >
              إلغاء
            </Button>
            <Button type="submit" className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700">
              حفظ التغييرات
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
