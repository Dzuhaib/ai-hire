"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { COOKIE_CONSENT_KEY, CONSENT_EVENT } from "@/lib/consent";

const GTM_ID = "GTM-N99PDZ9Q";
const CHATBOT_ID = "cb_U105bdQa12RU";
const CHATBOT_API_URL = "https://ai-vized-chatbot-factory-production-5041.up.railway.app";

export function ConsentGatedScripts() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    const sync = () => {
      try {
        setAccepted(localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted");
      } catch {
        setAccepted(false);
      }
    };
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CONSENT_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  if (!accepted) return null;

  return (
    <>
      <Script id="gtm-loader" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>
      <Script id="chat-widget-loader" strategy="lazyOnload">
        {`(function(){if(window.__aivizedChatLoaded)return;window.__aivizedChatLoaded=true;var s=document.createElement('script');s.src='${CHATBOT_API_URL}/static/widget.js';s.setAttribute('data-chatbot-id','${CHATBOT_ID}');s.setAttribute('data-api-url','${CHATBOT_API_URL}');s.async=true;document.head.appendChild(s);})();`}
      </Script>
    </>
  );
}
