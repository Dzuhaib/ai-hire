"use client";

import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CookieConsent } from "@/components/CookieConsent";
import { ConsentGatedScripts } from "@/components/ConsentGatedScripts";
import { SocialSidebar } from "@/components/SocialSidebar";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider>
        <SocialSidebar />
        {children}
        <CookieConsent />
        <ConsentGatedScripts />
      </TooltipProvider>
    </MotionConfig>
  );
}
