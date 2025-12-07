"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  TrendingUp,
  Users,
  Calendar,
  Settings,
  ChevronDown,
  ChevronUp,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Home,
  },
  {
    title: "Statistics",
    href: "/dashboard/earnings",
    icon: TrendingUp,
  },
  {
    title: "Customers",
    href: "/dashboard/customers",
    icon: Users,
  },
  {
    title: "Calendar",
    href: "/dashboard/notifications",
    icon: Calendar,
  },
  {
    title: "Settings",
    href: "/dashboard/subscription",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    if (confirm("Are you sure you want to sign out?")) {
      // Here you can add actual logout logic
      // Like deleting the token or redirecting to login page
      router.push("/login");
    }
  };

  return (
    <aside className="fixed right-0 top-0 h-screen w-20 bg-gradient-to-b from-gray-50 to-white border-l border-gray-200 p-4 flex flex-col items-center transition-transform duration-300 ease-out hover:-translate-x-2">
      {/* Logo */}
      <div className="mb-8 mt-4">
        <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
          <span className="text-white font-bold text-xl">L</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center justify-center h-12 w-12 rounded-xl transition-all duration-200 group relative",
                isActive
                  ? "bg-purple-600 text-white shadow-lg shadow-purple-200"
                  : "text-gray-600 hover:bg-gray-100 hover:text-purple-600"
              )}
              title={item.title}
            >
              <Icon className="h-5 w-5" />
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 bg-purple-600 rounded-r-full"></div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="mt-auto mb-4 w-full relative" ref={dropdownRef}>
        <div
          className="flex flex-col items-center gap-2 cursor-pointer group"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold shadow-lg group-hover:shadow-xl transition-shadow">
            <span className="text-lg">N</span>
          </div>
          <div className="text-center">
            <p className="text-xs font-medium text-gray-900 leading-tight">Nasser Al Ali</p>
            <p className="text-[10px] text-gray-500 mt-0.5">nasser_alali@</p>
          </div>
          <ChevronDown
            className={cn(
              "h-3 w-3 text-gray-400 group-hover:text-gray-600 transition-all",
              isDropdownOpen && "rotate-180"
            )}
          />
        </div>

        {/* Dropdown Menu */}
        {isDropdownOpen && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden z-50">
            {/* Email at top */}
            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
              <p className="text-xs text-gray-600">nasser_alali@example.com</p>
            </div>
            
            {/* Menu Options */}
            <div className="py-1">
              <button
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-sm text-gray-900 hover:bg-gray-50 transition-colors"
                onClick={() => {
                  setIsDropdownOpen(false);
                  // You can add profile page here
                }}
              >
                <span>Profile</span>
                <User className="h-4 w-4 text-gray-400" />
              </button>
              <button
                className="w-full flex items-center justify-between gap-3 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition-colors"
                onClick={handleLogout}
              >
                <span>Sign Out</span>
                <LogOut className="h-4 w-4 text-red-400" />
              </button>
            </div>
            
            {/* Current Account at bottom */}
            <div className="px-4 py-3 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold flex-shrink-0">
                  <span className="text-base">N</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-gray-900">Nasser Al Ali</p>
                  <p className="text-xs text-gray-500">@nasser_alali</p>
                </div>
                <ChevronUp className="h-4 w-4 text-gray-400 flex-shrink-0" />
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
