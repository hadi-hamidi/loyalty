"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

export function MainHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "#packages", label: t.nav.plans, className: "btn-packages" },
    { href: "/dashboard", label: t.nav.dashboard },
    { href: "https://loyapro.readme.io/", label: t.nav.developers },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white/80 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 px-4 lg:px-6">
          <div className="flex items-center h-16 lg:h-20">
            {/* Left Side: Contact Button + Language Dropdown */}
            <div className="flex items-center gap-2">
              {/* Contact Button - Desktop */}
              <Link
                href="https://wa.me/" // أضف رقم الهاتف هنا (مثال: https://wa.me/966554070091)
                target="_blank"
                rel="noopener noreferrer"
                className="hidden lg:block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors shadow-md"
              >
                {t.nav.contactUs}
              </Link>

              {/* Language Dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                  className="flex items-center gap-2 px-4 py-2.5 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors text-gray-700"
                >
                  <span>{language === "en" ? "En" : "Ar"}</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {isLangDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setIsLangDropdownOpen(false)}
                    />
                    <ul className={`absolute top-full mt-2 bg-white rounded-lg shadow-lg border-0 min-w-[120px] z-20 ${
                      language === "ar" ? "right-0" : "left-0"
                    }`}>
                      <li>
                        <button
                          onClick={() => {
                            setLanguage(language === "en" ? "ar" : "en");
                            setIsLangDropdownOpen(false);
                          }}
                          className={`w-full px-4 py-2 hover:bg-gray-100 rounded-lg transition-colors ${
                            language === "ar" ? "text-right" : "text-left"
                          }`}
                        >
                          {language === "en" ? "Ar" : "En"}
                        </button>
                      </li>
                    </ul>
                  </>
                )}
              </div>
            </div>

            {/* Center: Desktop Navigation */}
            <nav className="hidden lg:flex flex-1 justify-center">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "text-gray-900 hover:text-purple-600 transition-colors font-medium",
                        isActive(item.href) && "text-purple-600",
                        item.className
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Right Side: Logo + Mobile Menu */}
            <div className="flex items-center gap-4 ms-auto lg:ms-5">
              {/* Logo */}
              <Link href="/" className="flex items-center">
                <span className="text-xl lg:text-2xl font-bold text-purple-600">
                  loyalty
                </span>
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                aria-label="Toggle navigation"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="lg:hidden border-t border-gray-200 py-4 mt-2">
              <nav>
                <ul className="flex flex-col gap-4">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          "block py-2 text-gray-900 hover:text-purple-600 transition-colors font-medium",
                          isActive(item.href) && "text-purple-600"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="https://wa.me/" // أضف رقم الهاتف هنا (مثال: https://wa.me/966554070091)
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsMenuOpen(false)}
                      className="block bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors text-center mt-2"
                    >
                      {t.nav.contactUs}
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

