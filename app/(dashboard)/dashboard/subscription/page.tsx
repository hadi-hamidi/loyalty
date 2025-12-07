"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Check, X, ArrowUpRight, TrendingUp } from "lucide-react";

const plans = [
  {
    id: 1,
    name: "الخطة الأساسية",
    price: 99,
    period: "شهري",
    features: [
      "حتى 500 عميل",
      "نقاط غير محدودة",
      "دعم فني عبر البريد",
      "تقارير أساسية",
    ],
    popular: false,
    color: "from-gray-50 to-gray-100",
  },
  {
    id: 2,
    name: "الخطة المتقدمة",
    price: 199,
    period: "شهري",
    features: [
      "حتى 2000 عميل",
      "نقاط غير محدودة",
      "دعم فني 24/7",
      "تقارير متقدمة",
      "API مخصص",
      "إشعارات SMS",
    ],
    popular: true,
    color: "from-purple-50 to-purple-100",
  },
  {
    id: 3,
    name: "الخطة الاحترافية",
    price: 399,
    period: "شهري",
    features: [
      "عملاء غير محدودين",
      "نقاط غير محدودة",
      "دعم فني مخصص",
      "تقارير شاملة",
      "API مخصص",
      "إشعارات SMS و Email",
      "تحليلات متقدمة",
      "تكامل مع أنظمة أخرى",
    ],
    popular: false,
    color: "from-blue-50 to-blue-100",
  },
];

const subscriptions = [
  {
    id: 1,
    customer: "أحمد محمد",
    plan: "الخطة المتقدمة",
    startDate: "2024-01-15",
    endDate: "2024-05-15",
    status: "نشط",
    amount: 199,
    avatar: "أ",
  },
  {
    id: 2,
    customer: "فاطمة علي",
    plan: "الخطة الأساسية",
    startDate: "2024-03-01",
    endDate: "2024-04-01",
    status: "منتهي",
    amount: 99,
    avatar: "ف",
  },
  {
    id: 3,
    customer: "خالد سعيد",
    plan: "الخطة الاحترافية",
    startDate: "2024-02-10",
    endDate: "2024-06-10",
    status: "نشط",
    amount: 399,
    avatar: "خ",
  },
];

const stats = [
  {
    title: "إجمالي الاشتراكات",
    value: "156",
    change: "+12",
    color: "from-purple-50 to-purple-100",
    iconColor: "bg-purple-600",
  },
  {
    title: "الاشتراكات النشطة",
    value: "142",
    change: "+8",
    color: "from-green-50 to-green-100",
    iconColor: "bg-green-500",
  },
  {
    title: "الإيرادات الشهرية",
    value: "28,150",
    change: "+8%",
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
];

export default function SubscriptionPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الاشتراك</h1>
          <p className="text-gray-500 mt-1">إدارة خطط الاشتراك والعملاء المشتركين</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title} className={`shadow-lg border-0 bg-gradient-to-br ${stat.color}`}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {stat.value} {stat.title.includes("الإيرادات") ? "ر.س" : ""}
                  </p>
                </div>
                <div className={`h-12 w-12 rounded-full ${stat.iconColor} flex items-center justify-center`}>
                  <TrendingUp className="h-6 w-6 text-white" />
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

      {/* Plans */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">الخطط المتاحة</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative shadow-xl border-0 bg-gradient-to-br ${plan.color} animate-slide-in ${
                plan.popular ? "ring-2 ring-purple-500" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-purple-600 to-purple-700 text-white px-4 py-1 rounded-full text-xs font-medium shadow-lg">
                    الأكثر شعبية
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                  <span className="text-gray-600"> ر.س / {plan.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-green-600 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
                      : "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <CreditCard className="ml-2 h-4 w-4" />
                  اختر الخطة
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Active Subscriptions */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <CardTitle className="text-xl">الاشتراكات النشطة</CardTitle>
          <p className="text-sm text-gray-500 mt-1">قائمة بجميع الاشتراكات الحالية والمنتهية</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subscriptions.map((subscription) => (
              <div
                key={subscription.id}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                    {subscription.avatar}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{subscription.customer}</p>
                    <p className="text-sm text-gray-500">{subscription.plan}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{subscription.amount} ر.س</p>
                    <p className="text-xs text-gray-500">
                      {subscription.startDate} - {subscription.endDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs rounded-full px-3 py-1 font-medium ${
                        subscription.status === "نشط"
                          ? "bg-green-100 text-green-800"
                          : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {subscription.status}
                    </span>
                    <Button variant="ghost" size="sm" className="text-purple-600 hover:text-purple-700 hover:bg-purple-50">
                      تفاصيل
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
