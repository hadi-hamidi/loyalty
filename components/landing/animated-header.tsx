"use client";

import { MainHeader } from "./main-header";

/**
 * Header ثابت - يبقى بنفس المظهر دائماً
 */
export function AnimatedHeader() {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-white/98 via-white/95 to-white/90 backdrop-blur-xl border-b border-white/20">
      <MainHeader />
    </div>
  );
}

