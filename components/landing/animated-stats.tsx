"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "@/contexts/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Statistics Section مع animations
 * - كل إحصائية تظهر بشكل منفصل مع fade + slide
 */
export function AnimatedStats() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const stats = containerRef.current.children;

    gsap.fromTo(
      stats,
      {
        opacity: 0,
        y: 50,
        scale: 0.9,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-50">
      <div className="max-w-7xl mx-auto">
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl bg-white border border-blue-200 shadow-lg hover:shadow-blue-200/50 transition-shadow">
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
              +18.1M
            </div>
            <div className="text-gray-600 font-medium">{t.home.stats.registeredCustomers}</div>
          </div>
          <div className="text-center p-8 rounded-2xl bg-white border border-blue-200 shadow-lg hover:shadow-blue-200/50 transition-shadow">
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-blue-600 bg-clip-text text-transparent mb-2">
              +5.3M
            </div>
            <div className="text-gray-600 font-medium">{t.home.stats.stampsCollected}</div>
          </div>
          <div className="text-center p-8 rounded-2xl bg-white border border-blue-200 shadow-lg hover:shadow-blue-200/50 transition-shadow">
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
              +1.0M
            </div>
            <div className="text-gray-600 font-medium">{t.home.stats.rewardsRedeemed}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

