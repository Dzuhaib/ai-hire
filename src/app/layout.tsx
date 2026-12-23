import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Providers } from "./providers";
import "@/index.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7C3AED",
};

export const metadata: Metadata = {
  title: {
    default: "AI Systems, Automation & Digital Growth for UAE Businesses | AIVized",
    template: "%s | AIVized",
  },
  description:
    "AIVized delivers AI systems, business automations, SEO and GEO, digital marketing, web development, desktop software development, and UGC AI videos for UAE businesses.",
  keywords:
    "AI agency UAE, AI systems, business automation UAE, SEO and GEO, generative engine optimisation, digital marketing agency, web development UAE, desktop software development, AIVized",
  authors: [{ name: "Zuhaib Ahmed", url: "https://www.linkedin.com/in/zuhaibah/" }],
  publisher: "Zuhaib Ahmed",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  metadataBase: new URL("https://www.aivized.com"),
  openGraph: {
    type: "website",
    siteName: "aivized",
    locale: "en_AE",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@aivized",
    images: ["/og-image.png"],
  },
  verification: {
    google: "ue_nVigpxJNzbxs35ZA6amCJ77riHY9NQg7-26dMUGw",
  },
  other: {
    "msapplication-TileImage": "/apple-touch-icon.png",
    "msapplication-TileColor": "#BC542F",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" className={`${fraunces.variable} ${manrope.variable}`}>
      <head>
        <meta name="p:domain_verify" content="3b617897f45710d0ecde71eda9c56ca0" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/favicon.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
