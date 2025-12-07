"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { Plus, Bell, CheckCircle, AlertCircle, Info, ArrowUpRight, Settings, Edit, Trash2 } from "lucide-react";

interface Notification {
  id: number;
  title: string;
  message: string;
  type: string;
  status: string;
  date: string;
  icon: typeof Info;
  color: string;
  iconColor: string;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "ترحيب بالعميل الجديد",
    message: "مرحباً بك في برنامج الولاء! ابدأ بجمع النقاط الآن.",
    type: "info",
    status: "نشط",
    date: "2024-04-15",
    icon: Info,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    id: 2,
    title: "عرض خاص - خصم 20%",
    message: "استمتع بخصم 20% على جميع المنتجات هذا الأسبوع!",
    type: "success",
    status: "نشط",
    date: "2024-04-14",
    icon: CheckCircle,
    color: "from-green-50 to-green-100",
    iconColor: "bg-green-500",
  },
  {
    id: 3,
    title: "تذكير: نقاطك على وشك الانتهاء",
    message: "لديك نقاط ستنتهي خلال 30 يوم. استخدمها الآن!",
    type: "warning",
    status: "نشط",
    date: "2024-04-13",
    icon: AlertCircle,
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    id: 4,
    title: "إشعار عام",
    message: "سيتم إغلاق النظام للصيانة يوم الجمعة القادمة.",
    type: "info",
    status: "معطل",
    date: "2024-04-10",
    icon: Info,
    color: "from-gray-50 to-gray-100",
    iconColor: "bg-gray-500",
  },
];

const stats = [
  {
    title: "إجمالي الإشعارات",
    value: "156",
    change: "+12",
    color: "from-purple-50 to-purple-100",
    iconColor: "bg-purple-600",
  },
  {
    title: "الإشعارات النشطة",
    value: "142",
    change: "+8",
    color: "from-green-50 to-green-100",
    iconColor: "bg-green-500",
  },
  {
    title: "معدل الفتح",
    value: "78%",
    change: "+5%",
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
  {
    title: "الإشعارات اليوم",
    value: "23",
    change: "+3",
    color: "from-blue-50 to-blue-100",
    iconColor: "bg-blue-500",
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "success":
      return CheckCircle;
    case "warning":
      return AlertCircle;
    default:
      return Info;
  }
};

const getColor = (type: string) => {
  switch (type) {
    case "success":
      return { color: "from-green-50 to-green-100", iconColor: "bg-green-500" };
    case "warning":
      return { color: "from-blue-50 to-blue-100", iconColor: "bg-blue-500" };
    default:
      return { color: "from-blue-50 to-blue-100", iconColor: "bg-blue-500" };
  }
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    message: "",
    type: "info",
    status: "نشط",
  });

  const handleAdd = () => {
    setFormData({ title: "", message: "", type: "info", status: "نشط" });
    setIsAddModalOpen(true);
  };

  const handleEdit = (notification: Notification) => {
    setSelectedNotification(notification);
    setFormData({
      title: notification.title,
      message: notification.message,
      type: notification.type,
      status: notification.status,
    });
    setIsEditModalOpen(true);
  };

  const handleDelete = (id: number) => {
    if (confirm("هل أنت متأكد من حذف هذا الإشعار؟")) {
      setNotifications(notifications.filter((n) => n.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const colors = getColor(formData.type);
    const Icon = getIcon(formData.type);

    if (selectedNotification) {
      // تعديل
      setNotifications(
        notifications.map((n) =>
          n.id === selectedNotification.id
            ? {
                ...n,
                ...formData,
                ...colors,
                icon: Icon,
              }
            : n
        )
      );
      setIsEditModalOpen(false);
      setSelectedNotification(null);
    } else {
      // إضافة
      const newNotification: Notification = {
        id: notifications.length + 1,
        ...formData,
        date: new Date().toISOString().split("T")[0],
        ...colors,
        icon: Icon,
      };
      setNotifications([...notifications, newNotification]);
      setIsAddModalOpen(false);
    }
    setFormData({ title: "", message: "", type: "info", status: "نشط" });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">الإشعارات</h1>
          <p className="text-gray-500 mt-1">إدارة الإشعارات المرسلة للعملاء</p>
        </div>
        <Button
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800"
          onClick={handleAdd}
        >
          <Plus className="ml-2 h-4 w-4" />
          إشعار جديد
        </Button>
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
                  <Bell className="h-6 w-6 text-white" />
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

      {/* Notifications Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notifications.map((notification) => {
          const Icon = notification.icon;
          return (
            <Card key={notification.id} className={`shadow-xl border-0 bg-gradient-to-br ${notification.color} animate-slide-in`}>
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className={`h-10 w-10 rounded-full ${notification.iconColor} flex items-center justify-center`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">{notification.title}</CardTitle>
                  </div>
                  <span
                    className={`text-xs rounded-full px-3 py-1 font-medium ${
                      notification.status === "نشط"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {notification.status}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{notification.message}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-xs text-gray-500">{notification.date}</span>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-gray-600 hover:text-gray-700 hover:bg-gray-100"
                      onClick={() => handleEdit(notification)}
                    >
                      <Edit className="ml-1 h-3 w-3" />
                      تعديل
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      onClick={() => handleDelete(notification.id)}
                    >
                      <Trash2 className="ml-1 h-3 w-3" />
                      حذف
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Settings */}
      <Card className="shadow-xl border-0">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-purple-600" />
            <CardTitle className="text-xl">إعدادات الإشعارات</CardTitle>
          </div>
          <p className="text-sm text-gray-500 mt-1">تخصيص طريقة إرسال الإشعارات للعملاء</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                title: "الإشعارات الفورية",
                description: "إرسال إشعارات فورية عند حدوث أي نشاط",
                enabled: true,
              },
              {
                title: "الإشعارات اليومية",
                description: "إرسال ملخص يومي للعملاء",
                enabled: true,
              },
              {
                title: "الإشعارات الأسبوعية",
                description: "إرسال ملخص أسبوعي للنقاط والأنشطة",
                enabled: false,
              },
            ].map((setting, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{setting.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{setting.description}</p>
                </div>
                <Button
                  variant={setting.enabled ? "default" : "outline"}
                  size="sm"
                  className={setting.enabled ? "bg-purple-600 hover:bg-purple-700" : ""}
                >
                  {setting.enabled ? "مفعل" : "تفعيل"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Add Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="إضافة إشعار جديد"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">النوع</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="info">معلومات</option>
              <option value="success">نجاح</option>
              <option value="warning">تحذير</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="نشط">نشط</option>
              <option value="معطل">معطل</option>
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
          setSelectedNotification(null);
        }}
        title="تعديل الإشعار"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الرسالة</label>
            <textarea
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">النوع</label>
            <select
              value={formData.type}
              onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="info">معلومات</option>
              <option value="success">نجاح</option>
              <option value="warning">تحذير</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">الحالة</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full h-10 rounded-lg border border-gray-200 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="نشط">نشط</option>
              <option value="معطل">معطل</option>
            </select>
          </div>
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => {
                setIsEditModalOpen(false);
                setSelectedNotification(null);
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
