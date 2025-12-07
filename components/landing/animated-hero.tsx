"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { LoyaltyCardsFan } from "./loyalty-cards-fan";
import { useLanguage } from "@/contexts/LanguageContext";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Hero Section مع scroll reveal animations
 * - العنوان يظهر من الأسفل مع fade
 * - الوصف يظهر بعد العنوان
 * - الزر يظهر بعد الوصف
 * - بطاقات الولاء تظهر مع parallax effect
 */
export function AnimatedHero() {
  const { t } = useLanguage();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descriptionRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animation للعنوان
    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current.children,
        {
          opacity: 0,
          y: 60,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Animation للوصف
    if (descriptionRef.current) {
      gsap.fromTo(
        descriptionRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.3,
          ease: "power3.out",
          scrollTrigger: {
            trigger: descriptionRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Animation للزر
    if (buttonRef.current) {
      gsap.fromTo(
        buttonRef.current,
        {
          opacity: 0,
          scale: 0.8,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          delay: 0.5,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }

    // Parallax effect للبطاقات
    if (cardsRef.current) {
      gsap.to(cardsRef.current, {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section className="relative pt-32 pb-32 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center">
      {/* خلفية متدرجة متحركة */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-purple-50/40 to-blue-50/30"></div>
      
      {/* عناصر خلفية متحركة */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 left-10 w-[500px] h-[500px] bg-blue-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-100/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '3s' }}></div>
      
      <div className="relative max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* العنوان */}
          <h1 ref={titleRef} className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight max-w-4xl">
            <span className="block text-gray-900">{t.home.hero.title1}</span>
            <span className="block bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient">
              {t.home.hero.title2}
            </span>
          </h1>
          
          {/* الوصف */}
          <p ref={descriptionRef} className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            {t.home.hero.description}
          </p>
          
          {/* الزر */}
          <div ref={buttonRef}>
            <Link href="/dashboard">
              <Button className="group bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 h-16 px-10 text-lg rounded-full flex items-center gap-3 transition-all duration-300 hover:scale-105 shadow-2xl shadow-purple-400/40 hover:shadow-purple-400/60">
                <span className="font-semibold">{t.home.hero.tryFree}</span>
                <div className="bg-white/20 rounded-full p-2.5 group-hover:bg-white/30 transition-colors group-hover:rotate-[-15deg]">
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            </Link>
          </div>
          
          {/* بطاقات الولاء */}
          <div ref={cardsRef} className="w-full mt-20 relative">
            <LoyaltyCardsFan />
          </div>
        </div>
      </div>
    </section>
  );
}

