"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FeaturesSectionWithHoverEffects } from "@/components/blocks/feature-section-with-hover-effects";
import { AnimatedSection } from "@/components/landing/animated-section";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Star,
  TrendingUp,
  Wallet,
  Calendar,
  Percent,
  Gift,
  CreditCard,
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Card Types Section مع animations
 */
export function AnimatedCardsSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const timer = setTimeout(() => {
      const featureCards = containerRef.current?.querySelectorAll(".feature-card");
      
      if (featureCards && featureCards.length > 0) {
        gsap.fromTo(
          featureCards,
          {
            opacity: 0,
            y: 60,
            x: 30,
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
    <AnimatedSection className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50" delay={0.2}>
      <div className="max-w-7xl mx-auto">
        <div ref={containerRef}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-600 text-sm font-medium mb-4 border border-blue-200">
              {t.home.cards.badge}
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {t.home.cards.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.home.cards.description}
            </p>
          </div>
          <FeaturesSectionWithHoverEffects
            features={[
              {
                title: t.home.cards.stamp.title,
                description: t.home.cards.stamp.description,
                icon: <Star className="h-8 w-8" />,
              },
              {
                title: t.home.cards.points.title,
                description: t.home.cards.points.description,
                icon: <TrendingUp className="h-8 w-8" />,
              },
              {
                title: t.home.cards.cashback.title,
                description: t.home.cards.cashback.description,
                icon: <Wallet className="h-8 w-8" />,
              },
              {
                title: t.home.cards.subscription.title,
                description: t.home.cards.subscription.description,
                icon: <Calendar className="h-8 w-8" />,
              },
              {
                title: t.home.cards.discount.title,
                description: t.home.cards.discount.description,
                icon: <Percent className="h-8 w-8" />,
              },
              {
                title: t.home.cards.gift.title,
                description: t.home.cards.gift.description,
                icon: <Gift className="h-8 w-8" />,
              },
              {
                title: t.home.cards.membership.title,
                description: t.home.cards.membership.description,
                icon: <CreditCard className="h-8 w-8" />,
              },
              {
                title: t.home.cards.prepaid.title,
                description: t.home.cards.prepaid.description,
                icon: <Wallet className="h-8 w-8" />,
              },
            ]}
          />
        </div>
      </div>
    </AnimatedSection>
  );
}

