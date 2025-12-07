"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturesSectionWithHoverEffects } from "@/components/blocks/feature-section-with-hover-effects";
import {
  Zap,
  Shield,
  BarChart3,
  Smartphone,
  Users,
  Award,
  TrendingUp,
  Cloud,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Features Section مع fade + slide animations
 * كل feature يظهر بشكل منفصل مع تأثير ناعم
 */
export function AnimatedFeatures() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // انتظر حتى يتم تحميل المكونات الداخلية
    const timer = setTimeout(() => {
      const featureCards = containerRef.current?.querySelectorAll(".feature-card");
      
      if (featureCards && featureCards.length > 0) {
        gsap.fromTo(
          featureCards,
          {
            opacity: 0,
            y: 60,
            x: -30,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, 100);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={containerRef}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4 border border-blue-200">
              {t.home.why.badge}
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {t.home.why.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.home.why.description}
            </p>
          </div>
          <FeaturesSectionWithHoverEffects
            features={[
              {
                title: t.home.features.easyToUse.title,
                description: t.home.features.easyToUse.description,
                icon: <Zap className="h-8 w-8" />,
              },
              {
                title: t.home.features.secure.title,
                description: t.home.features.secure.description,
                icon: <Shield className="h-8 w-8" />,
              },
              {
                title: t.home.features.analytics.title,
                description: t.home.features.analytics.description,
                icon: <BarChart3 className="h-8 w-8" />,
              },
              {
                title: t.home.features.compatible.title,
                description: t.home.features.compatible.description,
                icon: <Smartphone className="h-8 w-8" />,
              },
              {
                title: t.home.features.unlimited.title,
                description: t.home.features.unlimited.description,
                icon: <Users className="h-8 w-8" />,
              },
              {
                title: t.home.features.support.title,
                description: t.home.features.support.description,
                icon: <Award className="h-8 w-8" />,
              },
              {
                title: t.home.features.pricing.title,
                description: t.home.features.pricing.description,
                icon: <TrendingUp className="h-8 w-8" />,
              },
              {
                title: t.home.features.uptime.title,
                description: t.home.features.uptime.description,
                icon: <Cloud className="h-8 w-8" />,
              },
            ]}
          />
        </div>
      </div>
    </section>
  );
}

