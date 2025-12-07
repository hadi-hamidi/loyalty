"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Gift, Star } from "lucide-react";

export function LoyaltyCardsFan() {
  const { language } = useLanguage();
  
  const cards = [
    {
      id: 1,
      title: "ORIGIN",
      type: "stamp",
      remaining: 6,
      bgColor: "bg-gradient-to-br from-gray-800 to-gray-900",
      textColor: "text-yellow-400",
      accentColor: "text-yellow-300",
      isVertical: true,
    },
    {
      id: 2,
      title: language === "ar" ? "عيدك مبارك" : "Eid Mubarak",
      type: "gift",
      bgColor: "bg-gradient-to-br from-amber-50 to-amber-100",
      textColor: "text-amber-900",
      accentColor: "text-amber-700",
      isVertical: false,
    },
    {
      id: 3,
      title: language === "ar" ? "فااايييز" : "Faayez",
      subtitle: "THE WINNER",
      discount: "20%",
      type: "discount",
      bgColor: "bg-gradient-to-br from-blue-900 to-blue-800",
      textColor: "text-white",
      accentColor: "text-yellow-300",
      isVertical: true,
    },
    {
      id: 4,
      title: language === "ar" ? "كمل طريق . السعادة ." : "Complete the path . Happiness .",
      type: "journey",
      bgColor: "bg-gradient-to-br from-yellow-200 to-yellow-300",
      textColor: "text-gray-900",
      accentColor: "text-gray-700",
      isVertical: false,
    },
    {
      id: 5,
      title: language === "ar" ? "طريق الخصم" : "Discount Path",
      type: "discount-path",
      bgColor: "bg-gradient-to-br from-yellow-100 to-yellow-200",
      textColor: "text-gray-800",
      accentColor: "text-gray-600",
      isVertical: false,
    },
  ];

  return (
    <div className="relative w-full h-[500px] flex items-center justify-center mt-20">
      {cards.map((card, index) => {
        const rotation = (index - 2) * 12; // Rotate cards in a fan pattern
        const translateX = (index - 2) * 40;
        const zIndex = 5 - Math.abs(index - 2);
        const width = card.isVertical ? "w-[200px]" : "w-[320px]";
        const height = card.isVertical ? "h-[400px]" : "h-[240px]";
        
        return (
          <div
            key={card.id}
            className="absolute transition-all duration-500 hover:scale-110 hover:z-50"
            style={{
              transform: `rotate(${rotation}deg) translateX(${translateX}px)`,
              zIndex: zIndex,
              transformOrigin: "center bottom",
            }}
          >
            <div
              className={`${card.bgColor} ${card.textColor} rounded-2xl shadow-2xl p-6 ${width} ${height} flex flex-col justify-between relative overflow-hidden`}
            >
              {/* Card Content */}
              <div className="flex-1">
                {card.type === "stamp" && (
                  <>
                    <h3 className="text-2xl font-bold mb-4">{card.title}</h3>
                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded-lg ${
                            i < card.remaining
                              ? "bg-yellow-400 border-2 border-yellow-500"
                              : "bg-gray-700 border-2 border-gray-600"
                          } flex items-center justify-center`}
                        >
                          <span className="text-2xl">☕</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm">
                      {language === "ar" ? "متبقي على" : "Remaining"} {card.remaining}
                    </p>
                  </>
                )}

                {card.type === "gift" && (
                  <>
                    <h3 className="text-3xl font-bold mb-6 text-center">{card.title}</h3>
                    <div className="space-y-2 text-sm">
                      <p>
                        <span className="font-semibold">{language === "ar" ? "اسم البطاقة:" : "Card Name:"}</span>{" "}
                        {language === "ar" ? "1 عيدية" : "1 Eid Gift"}
                      </p>
                      <p>
                        <span className="font-semibold">{language === "ar" ? "الاستخدامات المتاحة" : "Available Uses"}</span>
                      </p>
                      <p>
                        <span className="font-semibold">{language === "ar" ? "تاريخ الإنتهاء:" : "Expiry Date:"}</span>{" "}
                        31/05/2025
                      </p>
                    </div>
                    <div className="mt-4 flex justify-center">
                      <div className="bg-white p-3 rounded-lg">
                        <div className="w-24 h-24 bg-gray-200 rounded flex items-center justify-center">
                          <div className="grid grid-cols-8 gap-0.5">
                            {Array.from({ length: 64 }).map((_, i) => (
                              <div key={i} className="w-2 h-2 bg-gray-400 rounded-sm"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {card.type === "discount" && (
                  <>
                    <div className={`absolute top-4 ${language === "ar" ? "left-4" : "right-4"}`}>
                      <div className="bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-bold">
                        {card.discount}
                      </div>
                    </div>
                    <div className={`absolute top-4 ${language === "ar" ? "right-4" : "left-4"}`}>
                      <div className="text-2xl">🌙 ⭐</div>
                    </div>
                    <div className="mt-16">
                      <h3 className="text-3xl font-bold mb-2">{card.title}</h3>
                      <p className="text-lg mb-6 opacity-80">{card.subtitle}</p>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="font-semibold">{language === "ar" ? "اسم البطاقة:" : "Card Name:"}</span>{" "}
                          {language === "ar" ? "1 كوبون خصم" : "1 Discount Coupon"}
                        </p>
                        <p>
                          <span className="font-semibold">{language === "ar" ? "الاستخدامات المتاحة" : "Available Uses"}</span>
                        </p>
                        <p>
                          <span className="font-semibold">{language === "ar" ? "تاريخ الإنتهاء:" : "Expiry Date:"}</span>{" "}
                          05/05/2025
                        </p>
                      </div>
                      <div className="mt-4 flex justify-center">
                        <div className="bg-white p-3 rounded-lg">
                          <div className="w-32 h-32 bg-gray-200 rounded flex items-center justify-center">
                            <div className="grid grid-cols-10 gap-0.5">
                              {Array.from({ length: 100 }).map((_, i) => (
                                <div key={i} className="w-2 h-2 bg-gray-400 rounded-sm"></div>
                              ))}
                            </div>
                            <span className="absolute text-xs text-gray-500 font-mono">257138</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {card.type === "journey" && (
                  <>
                    <h3 className="text-xl font-bold mb-4 text-center">{card.title}</h3>
                    <div className="relative h-32">
                      <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet">
                        <path
                          d="M 20 80 Q 50 50, 80 40 Q 110 30, 140 35 Q 170 40, 180 25"
                          stroke="currentColor"
                          strokeWidth="3"
                          fill="none"
                          className={card.accentColor}
                        />
                        {[0, 1, 2, 3, 4].map((i) => {
                          const x = 20 + i * 40;
                          const y = 80 - i * 12;
                          return (
                            <g key={i} transform={`translate(${x}, ${y})`}>
                              <text fontSize="16" className={card.textColor}>☕</text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>
                    <div className="mt-4 flex justify-center">
                      <div className="bg-white p-2 rounded-lg">
                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                          <div className="grid grid-cols-6 gap-0.5">
                            {Array.from({ length: 36 }).map((_, i) => (
                              <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {card.type === "discount-path" && (
                  <>
                    <h3 className="text-xl font-bold mb-4 text-center">{card.title}</h3>
                    <div className="relative h-32">
                      <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="xMidYMid meet">
                        <path
                          d="M 20 50 L 180 50"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                          className={card.accentColor}
                        />
                        {[
                          { x: 40, label: "10%" },
                          { x: 100, label: "20%" },
                          { x: 160, label: "30%" },
                        ].map((point, i) => (
                          <g key={i} transform={`translate(${point.x}, 50)`}>
                            <circle cx="0" cy="0" r="8" fill="currentColor" className={card.accentColor} />
                            <text
                              x="0"
                              y="-15"
                              textAnchor="middle"
                              fontSize="12"
                              className={card.textColor}
                              fontWeight="bold"
                            >
                              {point.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                    <div className="mt-4 flex justify-center">
                      <div className="bg-white p-2 rounded-lg">
                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center">
                          <div className="grid grid-cols-6 gap-0.5">
                            {Array.from({ length: 36 }).map((_, i) => (
                              <div key={i} className="w-1.5 h-1.5 bg-gray-400 rounded-sm"></div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

