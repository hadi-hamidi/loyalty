"use client";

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
import { TrendingUp, TrendingDown, DollarSign, Activity, ArrowUpRight, Download, Filter } from "lucide-react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const earnings = [
  {
    id: 1,
    customer: "أحمد محمد",
    type: "شراء",
    amount: 250,
    points: 50,
    date: "2024-04-15",
    status: "مكتمل",
  },
  {
    id: 2,
    customer: "فاطمة علي",
    type: "استرداد نقاط",
    amount: -100,
    points: -20,
    date: "2024-04-14",
    status: "مكتمل",
  },
  {
    id: 3,
    customer: "خالد سعيد",
    type: "شراء",
    amount: 500,
    points: 100,
    date: "2024-04-14",
    status: "مكتمل",
  },
  {
    id: 4,
    customer: "سارة أحمد",
    type: "مكافأة",
    amount: 0,
    points: 25,
    date: "2024-04-13",
    status: "مكتمل",
  },
  {
    id: 5,
    customer: "محمد حسن",
    type: "شراء",
    amount: 150,
    points: 30,
    date: "2024-04-13",
    status: "مكتمل",
  },
];

const stats = [
  {
    title: "إجمالي الإيرادات",
    value: "45,678",
    change: "+12.5%",
    trend: "up",
    icon: DollarSign,
    color: "from-purple-50 to-purple-100",
    iconColor: "bg-purple-600",
  },
  {
    title: "إجمالي النقاط الممنوحة",
    value: "125,430",
    change: "+8.2%",
    trend: "up",
    icon: TrendingUp,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    title: "النقاط المستخدمة",
    value: "89,210",
    change: "+15.3%",
    trend: "up",
    icon: Activity,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    title: "متوسط قيمة الطلب",
    value: "287",
    change: "-2.1%",
    trend: "down",
    icon: TrendingDown,
    color: "from-pink-50 to-pink-100",
    iconColor: "bg-pink-500",
  },
];

const revenueData = [
  { month: "يناير", revenue: 12000, points: 2400 },
  { month: "فبراير", revenue: 15000, points: 3000 },
  { month: "مارس", revenue: 18000, points: 3600 },
  { month: "أبريل", revenue: 22000, points: 4400 },
];

const distributionData = [
  { name: "شراء", value: 65, color: "#8B5CF6" },
  { name: "مكافآت", value: 20, color: "#10B981" },
  { name: "استرداد", value: 15, color: "#F59E0B" },
];

export default function EarningsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الكسب</h1>
          <p className="text-gray-500 mt-1">تتبع الإيرادات والنقاط والأنشطة المالية</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="border-gray-200">
            <Filter className="ml-2 h-4 w-4" />
            تصفية
          </Button>
          <Button variant="outline" className="border-gray-200">
            <Download className="ml-2 h-4 w-4" />
            تصدير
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

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl">الإيرادات الشهرية</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 12 }} />
                <YAxis tick={{ fill: "#6B7280", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#8B5CF6",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl">توزيع الإيرادات</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-3 gap-3 mt-4">
              {distributionData.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="flex items-center gap-2 mb-1">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm font-medium text-gray-900">{item.value}%</span>
                  </div>
                  <p className="text-xs text-gray-600">{item.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-xl">سجل المعاملات</CardTitle>
              <p className="text-sm text-gray-500 mt-1">تفاصيل جميع المعاملات المالية وأنشطة النقاط</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-gray-200">
                  <TableHead className="text-gray-600 font-semibold">الرقم</TableHead>
                  <TableHead className="text-gray-600 font-semibold">العميل</TableHead>
                  <TableHead className="text-gray-600 font-semibold">النوع</TableHead>
                  <TableHead className="text-gray-600 font-semibold">المبلغ</TableHead>
                  <TableHead className="text-gray-600 font-semibold">النقاط</TableHead>
                  <TableHead className="text-gray-600 font-semibold">التاريخ</TableHead>
                  <TableHead className="text-gray-600 font-semibold">الحالة</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {earnings.map((earning) => (
                  <TableRow key={earning.id} className="hover:bg-gray-50 transition-colors">
                    <TableCell className="font-medium">{earning.id}</TableCell>
                    <TableCell>{earning.customer}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-purple-100 text-purple-800">
                        {earning.type}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span
                        className={`font-semibold ${
                          earning.amount >= 0 ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {earning.amount >= 0 ? "+" : ""}
                        {earning.amount.toLocaleString()} ر.س
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold text-purple-600">
                        {earning.points >= 0 ? "+" : ""}
                        {earning.points} نقطة
                      </span>
                    </TableCell>
                    <TableCell className="text-gray-600">{earning.date}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium bg-green-100 text-green-800">
                        {earning.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Top Customers */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <CardTitle className="text-xl">أفضل العملاء</CardTitle>
          <p className="text-sm text-gray-500 mt-1">حسب إجمالي النقاط</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { name: "محمد حسن", points: 3200, avatar: "م" },
              { name: "خالد سعيد", points: 2100, avatar: "خ" },
              { name: "أحمد محمد", points: 1250, avatar: "أ" },
              { name: "فاطمة علي", points: 890, avatar: "ف" },
              { name: "سارة أحمد", points: 450, avatar: "س" },
            ].map((customer, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white font-semibold">
                    {customer.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{customer.name}</p>
                    <p className="text-sm text-gray-500">#{index + 1} في الترتيب</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-purple-600">
                    {customer.points.toLocaleString()} نقطة
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
