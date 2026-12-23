"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Cookie, X } from "lucide-react";
import {
  COOKIE_CONSENT_KEY,
  CONSENT_EVENT,
  OPEN_CONSENT_EVENT,
} from "@/lib/consent";

type ConsentValue = "accepted" | "declined" | null;

export const CookieConsent = () => {
  const [consent, setConsent] = useState<ConsentValue>(null);
  const [isVisible, setIsVisible] = useState(false);
  const acceptRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    try {
      const storedConsent = localStorage.getItem(COOKIE_CONSENT_KEY) as ConsentValue;
      if (storedConsent) {
        timer = setTimeout(() => setConsent(storedConsent), 0);
      } else {
        timer = setTimeout(() => setIsVisible(true), 1000);
      }
    } catch {
      timer = setTimeout(() => setIsVisible(true), 1000);
    }
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const reopen = () => {
      setConsent(null);
      setIsVisible(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (isVisible) acceptRef.current?.focus();
  }, [isVisible]);

  const save = (value: Exclude<ConsentValue, null>) => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, value);
    } catch {
      // Storage may be unavailable in private mode; still apply the choice in-session.
    }
    setConsent(value);
    setIsVisible(false);
    window.dispatchEvent(new Event(CONSENT_EVENT));
  };

  if (!isVisible || consent) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 animate-in slide-in-from-bottom-5 duration-500"
    >
      <div className="max-w-4xl mx-auto bg-card/95 backdrop-blur-lg border border-border rounded-2xl shadow-2xl p-6">
        <div className="flex flex-col md:flex-row gap-4 md:items-center">
          <div className="flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Cookie className="w-6 h-6 text-primary" aria-hidden="true" />
            </div>
          </div>

          <div className="flex-grow space-y-2">
            <h2 id="cookie-consent-title" className="font-semibold text-foreground">
              We Value Your Privacy
            </h2>
            <p id="cookie-consent-description" className="text-sm text-muted-foreground leading-relaxed">
              We use cookies to understand site traffic and improve your browsing experience. Under
              UAE data protection law, analytics and chat tools only load after you accept. You can
              change your preferences at any time via “Cookie settings” in the footer. Learn more in
              our{" "}
              <Link href="/privacy-policy" className="text-primary hover:underline font-medium">
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 md:flex-shrink-0">
            <Button variant="outline" onClick={() => save("declined")} className="text-sm">
              <X className="w-4 h-4 mr-1" aria-hidden="true" />
              Decline
            </Button>
            <Button
              ref={acceptRef}
              onClick={() => save("accepted")}
              className="text-sm bg-primary hover:bg-primary/90"
            >
              Accept All
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
