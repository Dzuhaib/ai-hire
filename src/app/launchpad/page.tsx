import type { Metadata } from "next";
import LaunchpadPage from "@/views/LaunchpadPage";
import { FAQS, LAUNCHPAD } from "@/data/launchpadData";
import {
  ORG_ID,
  SITE_URL,
  WEBSITE_ID,
  breadcrumbSchema,
  faqPageSchema,
  organizationSchema,
} from "@/lib/schema";

const title = "AIVIZED AI Launchpad 2027 | From Learning AI to Building Real Businesses";
const description =
  "Join AIVIZED AI Launchpad 2027, a free community initiative for students and developers. Learn product thinking, build AI prototypes, validate with real users, and earn a downloadable digital participant card.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/launchpad` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/launchpad`,
    type: "website",
    siteName: "AIVIZED",
    images: [
      {
        url: `${SITE_URL}/launchpad-og.png`,
        width: 1200,
        height: 630,
        alt: "AIVIZED AI Launchpad 2027 — Stop Building Projects. Start Building Products.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [`${SITE_URL}/launchpad-og.png`],
  },
};

const launchpadSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      ...breadcrumbSchema([
        { name: "Home", item: SITE_URL },
        { name: "AI Launchpad 2027", item: `${SITE_URL}/launchpad` },
      ]),
      "@id": `${SITE_URL}/launchpad#breadcrumb`,
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/launchpad#webpage`,
      "url": `${SITE_URL}/launchpad`,
      "name": title,
      "description": description,
      "inLanguage": "en",
      "isPartOf": { "@id": WEBSITE_ID },
      "about": { "@id": ORG_ID },
      "publisher": { "@id": ORG_ID },
      "primaryImageOfPage": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/launchpad-og.png`,
        "width": 1200,
        "height": 630,
      },
    },
    {
      ...faqPageSchema(FAQS.map((faq) => ({ question: faq.question, answer: faq.answer }))),
      "@id": `${SITE_URL}/launchpad#faq`,
      "isPartOf": { "@id": `${SITE_URL}/launchpad#webpage` },
    },
    organizationSchema,
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(launchpadSchema) }}
      />
      <LaunchpadPage />
    </>
  );
}
