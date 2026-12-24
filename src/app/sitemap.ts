import { MetadataRoute } from "next";
import { uaeLocations } from "@/data/locationData";
import { services } from "@/data/servicesData";
import { industries } from "@/data/industryData";
import { allIndustryCities } from "@/data/industryCityData";
import { cityBlogPosts } from "@/data/cityBlogData";
import { blogPosts } from "@/data/blogData";

const BASE_URL = "https://www.aivized.com";

const staticBlogSlugs = [
  "ai-chatbot-small-business-uae-guide",
  "ai-chatbot-vs-live-chat-uae",
  "whatsapp-chatbot-uae-business",
  "website-chatbot-small-business",
  "instagram-chatbot-social-media",
  "reduce-missed-leads-website",
  "automate-customer-enquiries-personal-touch",
  "ai-automation-uae-business",
  "outsourced-chat-agents-abu-dhabi",
  "ai-agency-dubai",
  "ai-service-providers-uae",
  "ai-personal-assistant-near-me",
];

const blogPostMap = new Map(blogPosts.map((p) => [p.slug, p.publishedDate]));

export default function sitemap(): MetadataRoute.Sitemap {
  const corePages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/` },
    { url: `${BASE_URL}/about` },
    { url: `${BASE_URL}/services` },
    { url: `${BASE_URL}/case-studies` },
    { url: `${BASE_URL}/launchpad` },
    { url: `${BASE_URL}/contact` },
    { url: `${BASE_URL}/blog` },
    { url: `${BASE_URL}/industries` },
    { url: `${BASE_URL}/locations` },
    { url: `${BASE_URL}/services/social-media-automation` },
    { url: `${BASE_URL}/services/business-automation` },
    { url: `${BASE_URL}/privacy-policy` },
    { url: `${BASE_URL}/terms-of-service` },
    { url: `${BASE_URL}/refund-policy` },
  ];

  const staticBlogPages: MetadataRoute.Sitemap = staticBlogSlugs.map((slug) => ({
    url: `${BASE_URL}/blog/${slug}`,
    lastModified: blogPostMap.get(slug),
  }));

  const cityBlogPages: MetadataRoute.Sitemap = cityBlogPosts.map((post) => ({
    url: `${BASE_URL}/blog/website-chatbot-24-7-${post.slug}`,
  }));

  const industryPages: MetadataRoute.Sitemap = Object.values(industries).map((industry) => ({
    url: `${BASE_URL}/industries/${industry.slug}`,
  }));

  const industryCityPages: MetadataRoute.Sitemap = allIndustryCities.map((entry) => ({
    url: `${BASE_URL}/industries/${entry.industrySlug}/${entry.citySlug}`,
  }));

  const locationPages: MetadataRoute.Sitemap = uaeLocations.map((loc) => ({
    url: `${BASE_URL}/locations/${loc.slug}`,
  }));

  const serviceLocationPages: MetadataRoute.Sitemap = services.flatMap((service) =>
    uaeLocations.map((location) => ({
      url: `${BASE_URL}/services/${service.slug}/${location.slug}`,
    }))
  );

  const industryServicePages: MetadataRoute.Sitemap = Object.values(industries).flatMap((industry) =>
    services.map((service) => ({
      url: `${BASE_URL}/industries/${industry.slug}/services/${service.slug}`,
    }))
  );

  const servicePages: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${BASE_URL}/services/${service.slug}`,
  }));

  return [
    ...corePages,
    ...industryPages,
    ...industryCityPages,
    ...locationPages,
    ...servicePages,
    ...serviceLocationPages,
    ...industryServicePages,
    ...staticBlogPages,
    ...cityBlogPages,
  ];
}
