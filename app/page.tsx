"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pricing } from "@/components/blocks/pricing";
import { FeaturesSectionWithHoverEffects } from "@/components/blocks/feature-section-with-hover-effects";
import { AnimatedHeader } from "@/components/landing/animated-header";
import { AnimatedHero } from "@/components/landing/animated-hero";
import { AnimatedStats } from "@/components/landing/animated-stats";
import { AnimatedFeatures } from "@/components/landing/animated-features";
import { AnimatedSection } from "@/components/landing/animated-section";
import { AnimatedCardsSection } from "@/components/landing/animated-cards-section";
import { SocialBar } from "@/components/landing/social-bar";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  ArrowRight,
  Users,
  TrendingUp,
  Award,
  CreditCard,
  CheckCircle2,
  Star,
  Zap,
  Shield,
  BarChart3,
  Smartphone,
  QrCode,
  Wallet,
  Gift,
  Percent,
  Calendar,
  Sparkles,
  ArrowLeft,
  Cloud,
} from "lucide-react";

export default function HomePage() {
  const { t, language } = useLanguage();
  return (
    <div className="min-h-screen bg-white">
      {/* Social Bar */}
      <SocialBar />
      
      {/* Navigation Bar - متحرك */}
      <AnimatedHeader />

      {/* Hero Section - مع scroll reveal */}
      <AnimatedHero />

      {/* Statistics Section - مع animations */}
      <AnimatedStats />

      {/* Why Section - مع fade + slide animations */}
      <AnimatedFeatures />

      {/* Card Types Section - مع animations */}
      <AnimatedCardsSection />

      {/* How It Works Section - مع animations */}
      <AnimatedSection id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-white via-blue-50/20 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-blue-100 text-blue-600 text-sm font-medium mb-4 border border-blue-200">
              {t.home.howItWorks.badge}
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              {t.home.howItWorks.title}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t.home.howItWorks.description}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: t.home.howItWorks.step1.title,
                description: t.home.howItWorks.step1.description,
                icon: QrCode,
                color: "blue",
              },
              {
                step: "02",
                title: t.home.howItWorks.step2.title,
                description: t.home.howItWorks.step2.description,
                icon: Smartphone,
                color: "blue",
              },
              {
                step: "03",
                title: t.home.howItWorks.step3.title,
                description: t.home.howItWorks.step3.description,
                icon: Wallet,
                color: "blue",
              },
            ].map((step, index) => {
              const isBlue = step.color === "blue";
              return (
              <div key={index} className="relative">
                <Card className={`group/step relative border-2 shadow-xl transition-all duration-300 bg-white ${isBlue ? 'border-blue-200 hover:border-blue-400/50' : 'border-blue-200 hover:border-blue-400/50'} hover:shadow-2xl hover:scale-105 overflow-hidden`}>
                  {/* Hover Background Gradient */}
                  <div className={`opacity-0 group-hover/step:opacity-100 transition duration-200 absolute inset-0 h-full w-full bg-gradient-to-t ${isBlue ? 'from-blue-400/10' : 'from-blue-400/10'} to-transparent pointer-events-none`} />
                  
                  <CardHeader className="text-center relative z-10">
                    <div className={`inline-flex items-center justify-center h-20 w-20 rounded-full bg-gradient-to-br ${isBlue ? 'from-blue-500 to-cyan-500' : 'from-blue-500 to-blue-600'} text-white text-3xl font-bold mb-6 mx-auto shadow-xl group-hover/step:scale-110 group-hover/step:rotate-3 transition-all duration-300`}>
                      {step.step}
                    </div>
                    <CardTitle className="text-xl mb-2 text-gray-900 relative">
                      <div className={cn(
                        "absolute right-0 inset-y-0 h-6 group-hover/step:h-8 w-1 rounded-tr-full rounded-br-full bg-gray-200 transition-all duration-200 origin-center",
                        isBlue ? "group-hover/step:bg-blue-400" : "group-hover/step:bg-blue-400"
                      )} />
                      <span className="group-hover/step:translate-x-2 transition duration-200 inline-block relative z-10">
                        {step.title}
                      </span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center relative z-10">
                    <div className={`h-20 w-20 mx-auto mb-6 rounded-3xl bg-gradient-to-br ${isBlue ? 'from-blue-400/20 to-cyan-500/20 border-blue-400/30' : 'from-blue-400/20 to-blue-600/20 border-blue-400/30'} border-2 flex items-center justify-center shadow-xl group-hover/step:scale-110 group-hover/step:rotate-3 transition-all duration-300`}>
                      <step.icon className={`h-10 w-10 ${isBlue ? 'text-blue-500 group-hover/step:text-blue-600' : 'text-blue-500 group-hover/step:text-blue-600'} transition-colors duration-200`} strokeWidth={2.5} />
                    </div>
                    <CardDescription className="text-base text-gray-600 leading-relaxed group-hover/step:text-gray-700 transition-colors duration-200">
                      {step.description}
                    </CardDescription>
                  </CardContent>
                </Card>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowLeft className={`h-8 w-8 ${isBlue ? 'text-blue-400/50' : 'text-blue-400/50'}`} />
                  </div>
                )}
              </div>
            )})}
          </div>
        </div>
      </AnimatedSection>

      {/* Pricing Section - مع animations */}
      <AnimatedSection id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <Pricing
          plans={[
            {
              name: t.home.pricing.basic,
              price: "299",
              yearlyPrice: "224",
              period: t.home.pricing.monthly,
              features: [
                t.home.pricing.features.loyaltyProgram,
                t.home.pricing.features.unlimitedCustomers,
                t.home.pricing.features.unlimitedNotifications,
                t.home.pricing.features.linksForBranches,
                t.home.pricing.features.welcomeAtLocation,
                `1 ${t.home.pricing.features.subAccount}`,
                `1 ${t.home.pricing.features.additionalField}`,
                t.home.pricing.features.posIntegration,
                t.home.pricing.features.additionalCard,
                t.home.pricing.features.prepaidCards,
              ],
              description: t.home.pricing.descriptions.basic,
              buttonText: t.home.pricing.subscribeNow,
              href: "/dashboard",
              isPopular: false,
            },
            {
              name: t.home.pricing.standard,
              price: "499",
              yearlyPrice: "374",
              period: t.home.pricing.monthly,
              features: [
                t.home.pricing.features.loyaltyProgram,
                t.home.pricing.features.unlimitedCustomers,
                t.home.pricing.features.unlimitedNotifications,
                t.home.pricing.features.linksForBranches,
                t.home.pricing.features.welcomeAtLocation,
                `2 ${t.home.pricing.features.additionalCard}`,
                `5 ${t.home.pricing.features.subAccount}`,
                `3 ${t.home.pricing.features.additionalField}`,
                t.home.pricing.features.posIntegration,
                t.home.pricing.features.prepaidCards,
                t.home.pricing.features.linksForBranches,
              ],
              description: t.home.pricing.descriptions.standard,
              buttonText: t.home.pricing.tryFree,
              href: "/dashboard",
              isPopular: true,
            },
            {
              name: t.home.pricing.professional,
              price: "799",
              yearlyPrice: "599",
              period: t.home.pricing.monthly,
              features: [
                t.home.pricing.features.loyaltyProgram,
                t.home.pricing.features.unlimitedCustomers,
                t.home.pricing.features.unlimitedNotifications,
                t.home.pricing.features.linksForBranches,
                t.home.pricing.features.welcomeAtLocation,
                t.home.pricing.features.unlimitedCards,
                t.home.pricing.features.unlimitedSubAccounts,
                t.home.pricing.features.unlimitedAdditionalFields,
                t.home.pricing.features.posIntegration,
                t.home.pricing.features.prepaidCards,
                t.home.pricing.features.linksForBranches,
              ],
              description: t.home.pricing.descriptions.professional,
              buttonText: t.home.pricing.subscribeNow,
              href: "/dashboard",
              isPopular: false,
            },
          ]}
          title={t.home.pricing.title}
          description={t.home.pricing.description}
        />
      </AnimatedSection>

      {/* CTA Section - مع animations */}
      <AnimatedSection className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-white via-blue-50/20 to-white">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            {t.home.cta.title1}
            <span className="block bg-gradient-to-r from-blue-500 via-blue-400 to-blue-600 bg-clip-text text-transparent">
              {t.home.cta.title2}
            </span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            {t.home.cta.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button className="group bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 h-16 px-10 text-lg rounded-full shadow-2xl hover:shadow-blue-400/30 transition-all duration-300 hover:scale-105">
                <span className="font-semibold">{t.home.cta.startFree}</span>
                <div className={`bg-white/20 rounded-full p-2 group-hover:bg-white/30 transition-colors ${language === "ar" ? "mr-2" : "ml-2"}`}>
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            </Link>
            
            <Button 
              variant="outline" 
              className="h-16 px-10 text-lg rounded-full border-2 border-blue-300 text-blue-700 hover:bg-blue-50 transition-all duration-300 hover:scale-105"
            >
              {t.home.cta.watchDemo}
            </Button>
          </div>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-600">{t.home.cta.noCreditCard}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-600">{t.home.cta.cancelAnytime}</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              <span className="text-sm text-gray-600">{t.home.cta.support247}</span>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Footer */}
      <footer className="text-gray-600 py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">L</span>
                </div>
                <div className="text-2xl font-bold text-gray-900">{language === "ar" ? "ولاء" : "Loyalty"}</div>
              </div>
              <p className="text-gray-500">
                {t.home.footer.description}
              </p>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold mb-4">{t.home.footer.links}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link href="#features" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.home.footer.features}
                  </Link>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.nav.dashboard}
                  </Link>
                </li>
                <li>
                  <Link href="#pricing" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.nav.plans}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold mb-4">{t.home.footer.help}</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="#" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.home.footer.tryFree14Days}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.home.footer.faq}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.home.footer.terms}
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-gray-900 transition-colors text-gray-600">
                    {t.home.footer.privacy}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-gray-900 font-semibold mb-4">{t.home.footer.contactUs}</h3>
              <ul className="space-y-2">
                <li className="text-gray-500">{t.home.footer.email}</li>
                <li>
                  <Link href="mailto:info@loyalty.com" className="hover:text-gray-900 transition-colors text-gray-600">
                    info@loyalty.com
                  </Link>
                </li>
                <li className="text-gray-500 mt-4">{t.home.footer.phone}</li>
                <li>
                  <Link href="tel:+966500000000" className="hover:text-gray-900 transition-colors text-gray-600">
                    +966 50 000 0000
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-200 pt-8 text-center">
            <p className="text-gray-500">
              {t.home.footer.copyright}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
