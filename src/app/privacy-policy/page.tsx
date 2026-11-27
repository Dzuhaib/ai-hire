export const revalidate = 86400; // ISR: revalidate every 24 hours
import type { Metadata } from "next";
import PrivacyPolicy from "@/views/PrivacyPolicy";

export const metadata: Metadata = {
  title: "Privacy Policy",
    description: "Read the AIVized privacy policy. We are committed to protecting your personal data in compliance with UAE data protection law.",
  alternates: { canonical: "https://www.aivized.com/privacy-policy" },
  openGraph: {
    title: "Privacy Policy",
  description: "Read the AIVized privacy policy. We are committed to protecting your personal data in compliance with UAE data protection law.",
    url: "https://www.aivized.com/privacy-policy",
    type: "website",
    images: [{ url: "https://www.aivized.com/aivized-preview1.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", images: ["https://www.aivized.com/aivized-preview1.png"] },
};

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "name": "Privacy Policy",
      "url": "https://www.aivized.com/privacy-policy",
      "description": "AIVized privacy policy covering data collection, usage, and UAE data protection compliance.",
      "publisher": { "@id": "https://www.aivized.com/#organization" },
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.aivized.com" },
        { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "https://www.aivized.com/privacy-policy" },
      ],
    },
  ],
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PrivacyPolicy />
    </>
  );
}
