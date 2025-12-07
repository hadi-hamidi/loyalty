"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { QrCode, Download, Scan, CheckCircle, XCircle, ArrowUpRight } from "lucide-react";

const recentScans = [
  {
    id: 1,
    customer: "أحمد محمد",
    barcode: "1234567890123",
    points: 50,
    date: "2024-04-15 10:30",
    status: "نجح",
    avatar: "أ",
  },
  {
    id: 2,
    customer: "فاطمة علي",
    barcode: "2345678901234",
    points: 100,
    date: "2024-04-15 09:15",
    status: "نجح",
    avatar: "ف",
  },
  {
    id: 3,
    customer: "خالد سعيد",
    barcode: "3456789012345",
    points: 75,
    date: "2024-04-14 16:45",
    status: "فشل",
    avatar: "خ",
  },
  {
    id: 4,
    customer: "سارة أحمد",
    barcode: "4567890123456",
    points: 25,
    date: "2024-04-14 14:20",
    status: "نجح",
    avatar: "س",
  },
];

const stats = [
  {
    title: "إجمالي المسوحات",
    value: "892",
    change: "+15%",
    color: "from-purple-50 to-purple-100",
    iconColor: "bg-purple-600",
  },
  {
    title: "المسوحات الناجحة",
    value: "856",
    change: "+12%",
    color: "from-green-50 to-green-100",
    iconColor: "bg-green-500",
  },
  {
    title: "معدل النجاح",
    value: "96%",
    change: "+2%",
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    title: "النقاط الممنوحة",
    value: "45,230",
    change: "+18%",
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
];

export default function CompletePage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الختام + باركود</h1>
          <p className="text-gray-500 mt-1">إدارة الباركودات وإتمام العمليات</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title} className={`shadow-lg border-0 bg-gradient-to-br ${stat.color}`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-full ${stat.iconColor} flex items-center justify-center`}>
                  <QrCode className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-sm text-green-600">
                <ArrowUpRight className="h-4 w-4" />
                <span>{stat.change} من الشهر الماضي</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Actions */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-xl border-0">
          <CardHeader>
            <div className="flex items-center gap-2">
              <QrCode className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-xl">إنشاء باركود جديد</CardTitle>
            </div>
            <p className="text-sm text-gray-500 mt-1">إنشاء باركود للعملاء أو المنتجات</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">نوع الباركود</label>
              <select className="h-11 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                <option>باركود عميل</option>
                <option>باركود منتج</option>
                <option>باركود نقاط</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">الرقم</label>
              <input
                type="text"
                placeholder="أدخل الرقم..."
                className="h-11 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                <QrCode className="ml-2 h-4 w-4" />
                إنشاء باركود
              </Button>
              <Button variant="outline" className="border-gray-200">
                <Download className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Scan className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-xl">مسح باركود</CardTitle>
            </div>
            <p className="text-sm text-gray-500 mt-1">مسح باركود لإتمام العملية</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-12 hover:border-purple-400 transition-colors">
              <Scan className="h-16 w-16 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-4">اضغط لبدء مسح الباركود</p>
              <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                <Scan className="ml-2 h-4 w-4" />
                بدء المسح
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-700">أو أدخل الباركود يدوياً</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="أدخل رقم الباركود..."
                  className="flex-1 h-11 rounded-lg border border-gray-200 bg-gray-50 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
                <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                  تحقق
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Scans */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <CardTitle className="text-xl">آخر عمليات المسح</CardTitle>
          <p className="text-sm text-gray-500 mt-1">سجل بآخر عمليات مسح الباركود</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentScans.map((scan) => (
              <div
                key={scan.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                    scan.status === "نجح"
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {scan.status === "نجح" ? (
                      <CheckCircle className="h-6 w-6" />
                    ) : (
                      <XCircle className="h-6 w-6" />
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                      {scan.avatar}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{scan.customer}</p>
                      <p className="text-sm text-gray-500">
                        {scan.barcode} • {scan.date}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-semibold text-purple-600">+{scan.points} نقطة</p>
                    <p className={`text-xs ${
                      scan.status === "نجح" ? "text-green-600" : "text-red-600"
                    }`}>
                      {scan.status}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50">
                    تفاصيل
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
