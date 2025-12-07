"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Home,
  TrendingUp,
  Users,
  Calendar,
  Settings,
  Share2,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
} from "lucide-react";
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
import { useLanguage } from "@/contexts/LanguageContext";

export default function DashboardPage() {
  const { t, language } = useLanguage();

  // Balance chart data
  const balanceData = [
    { month: language === "ar" ? "أكتوبر" : "October", balance: 8500 },
    { month: language === "ar" ? "نوفمبر" : "November", balance: 9200 },
    { month: language === "ar" ? "ديسمبر" : "December", balance: 10780 },
  ];

  // Transaction data
  const transactions = [
    {
      id: 1,
      name: "Netflix",
      date: language === "ar" ? "04 مارس، 02:00 م" : "March 04, 02:00 PM",
      amount: -15.99,
      icon: "N",
      color: "bg-purple-500",
    },
    {
      id: 2,
      name: language === "ar" ? "أحمد محمد" : "Ahmed Mohammed",
      date: language === "ar" ? "02 مارس، 10:00 ص" : "March 02, 10:00 AM",
      amount: 200.0,
      icon: "A",
      color: "bg-blue-500",
      isPerson: true,
    },
    {
      id: 3,
      name: "Uber",
      date: language === "ar" ? "02 مارس، 10:00 ص" : "March 02, 10:00 AM",
      amount: -23.4,
      icon: "U",
      color: "bg-purple-500",
    },
  ];

  // Spending data
  const spendingData = [
    { name: language === "ar" ? "حسابات" : "Accounts", value: 32, color: "#FFA500" },
    { name: language === "ar" ? "تعليم" : "Education", value: 25, color: "#9B59B6" },
    { name: language === "ar" ? "تحويلات" : "Transfers", value: 78, color: "#8B5CF6" },
    { name: language === "ar" ? "رياضة" : "Sports", value: 15, color: "#EC4899" },
  ];
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">{t.dashboard.title}</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Share2 className="h-5 w-5" />
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
            <Plus className={`${language === "ar" ? "ml-2" : "mr-2"} h-4 w-4`} />
            {t.dashboard.addNew}
          </Button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* My Cards */}
        <Card className="bg-gray-800 text-white border-0 shadow-xl rounded-2xl overflow-hidden">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-300">{t.dashboard.myCards}</span>
              <Button className="h-8 w-8 p-0 rounded-lg bg-blue-500 hover:bg-blue-600 border-0">
                <CreditCard className="h-4 w-4 text-white" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="bg-gray-800 rounded-2xl p-6">
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-3">{t.dashboard.discountCard}</p>
                <div className="h-8 w-14 bg-white rounded flex items-center justify-center mb-6">
                  <span className="text-xs font-bold text-gray-900">VISA</span>
                </div>
              </div>
              <div className="mb-8">
                <p className="text-4xl font-bold text-white mb-2">9,850.00</p>
                <p className="text-sm text-gray-400">SAR</p>
              </div>
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 bg-transparent border-gray-600 text-white hover:bg-gray-700 hover:text-white"
                >
                  {t.dashboard.request}
                </Button>
                <Button className="flex-1 bg-blue-500 hover:bg-blue-600 text-white border-0">
                  {t.dashboard.transfer}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Total Balance */}
        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl mb-4">{t.dashboard.totalBalance}</CardTitle>
            <div className="relative">
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={balanceData}>
                  <defs>
                    <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: "#6B7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: "#6B7280", fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(value) => `$${value / 1000}k`}
                  />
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
                    dataKey="balance"
                    stroke="#8B5CF6"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#colorBalance)"
                  />
                </AreaChart>
              </ResponsiveContainer>
              {/* Info Box */}
              <div className={`absolute top-4 ${language === "ar" ? "right-4" : "left-4"} bg-purple-600 text-white p-4 rounded-xl shadow-lg`}>
                <p className="text-xs text-purple-100 mb-1">{language === "ar" ? "21 ديسمبر 2025" : "December 21, 2025"}</p>
                <p className="text-2xl font-bold">10,780.90</p>
                <p className="text-xs text-purple-100">SAR</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-gray-600">
                {t.dashboard.monthAverage} <span className="font-semibold text-gray-900">10,000.00 SAR</span>
              </p>
            </div>
          </CardHeader>
        </Card>

        {/* Recent Transactions */}
        <Card className="shadow-xl border-0">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl">{t.dashboard.recentTransactions}</CardTitle>
              <Button variant="ghost" size="sm" className="text-purple-600">
                {t.dashboard.viewAll}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`h-10 w-10 rounded-full ${transaction.color} flex items-center justify-center text-white font-semibold`}
                    >
                      {transaction.isPerson ? (
                        <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center">
                          <Users className="h-5 w-5 text-white" />
                        </div>
                      ) : (
                        transaction.icon
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.name}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                  </div>
                  <div className={`text-${language === "ar" ? "left" : "right"}`}>
                    <p
                      className={`font-semibold ${
                        transaction.amount >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {transaction.amount >= 0 ? "+" : ""}
                      {transaction.amount.toFixed(2)} SAR
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Money Spent */}
        <Card className="shadow-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl mb-2">{t.dashboard.moneySpent}</CardTitle>
            <div className="space-y-2">
              <div>
                <p className="text-2xl font-bold text-gray-900">56,380.46 SAR</p>
                <p className="text-sm text-gray-600">{t.dashboard.totalAmount}</p>
              </div>
              <div className="mt-4">
                <p className="text-lg font-semibold text-gray-900">7,190 SAR</p>
                <p className="text-sm text-gray-600">{t.dashboard.monthly}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="mt-6">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={spendingData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {spendingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-3 mt-4">
                {spendingData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{item.value}%</p>
                      <p className="text-xs text-gray-600">{item.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="shadow-lg border-0 bg-gradient-to-br from-purple-50 to-purple-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t.dashboard.totalCustomers}</p>
                <p className="text-2xl font-bold text-gray-900">1,234</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-purple-600 flex items-center justify-center">
                <Users className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className={`mt-4 flex items-center gap-1 text-sm text-green-600 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <ArrowUpRight className="h-4 w-4" />
              <span>+12% {t.dashboard.fromLastMonth}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t.dashboard.pointsAccumulated}</p>
                <p className="text-2xl font-bold text-gray-900">45,678</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className={`mt-4 flex items-center gap-1 text-sm text-green-600 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <ArrowUpRight className="h-4 w-4" />
              <span>+8% {t.dashboard.fromLastMonth}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-blue-50 to-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t.dashboard.transactions}</p>
                <p className="text-2xl font-bold text-gray-900">892</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className={`mt-4 flex items-center gap-1 text-sm text-green-600 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <ArrowUpRight className="h-4 w-4" />
              <span>+15% {t.dashboard.fromLastMonth}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-pink-50 to-pink-100">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">{t.dashboard.growthRate}</p>
                <p className="text-2xl font-bold text-gray-900">78%</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-pink-500 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className={`mt-4 flex items-center gap-1 text-sm text-green-600 ${language === "ar" ? "flex-row-reverse" : ""}`}>
              <ArrowUpRight className="h-4 w-4" />
              <span>+5% {t.dashboard.fromLastMonth}</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
