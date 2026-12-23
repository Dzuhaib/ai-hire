import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import type { Service } from "@/data/servicesData";
import { uaeLocations } from "@/data/locationData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FinalCTASection } from "@/components/FinalCTASection";
import { Button } from "@/components/ui/button";
import { ServiceVisual } from "@/components/visuals/LandingVisuals";
import Link from "next/link";

interface ServicePageProps {
  service: Service;
  canonical: string;
}

const ServicePage = ({ service }: ServicePageProps) => {
  const Icon = service.icon;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-secondary/20">
        <div className="container-narrow relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
                <Icon className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Service</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold leading-tight mb-6">
                {service.h1}
              </h1>
              <p className="text-lg md:text-xl text-primary font-medium mb-4">{service.tagline}</p>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                {service.description}
              </p>
              <div className="flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
                <Link href="/contact">
                  <Button size="lg" className="btn-primary group">
                    Get Started Today
                    <Zap className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <Link href="/services">
                  <Button variant="outline" size="lg">
                    All Services
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden lg:block">
              <ServiceVisual slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background border-b border-border/50">
        <div className="container-narrow max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-serif font-semibold mb-6">What {service.title} Delivers</h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed">{service.outcome}</p>
          {service.slug === "ugc-ai-videos" ? (
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mt-4">
              Every batch is planned, shot, and edited by the same team that scopes it — so the clips stay on
              brand, arrive on schedule, and are ready to test the day they land.
            </p>
          ) : (
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mt-4">
              Delivered by a dedicated AI automation agency in Dubai, this work combines AI automation services with
              hands-on engineering — the AI automation UAE companies actually keep running after handover.
            </p>
          )}
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">What Is Included</p>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold">Everything in {service.title}</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.features.map((feature, idx) => (
              <div key={idx} className="card-premium p-6 border-primary/30">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <h3 className="font-semibold">{feature}</h3>
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-base md:text-lg text-muted-foreground leading-relaxed max-w-3xl mx-auto mt-8">
            {service.slug === "ugc-ai-videos"
              ? "Every batch is scoped in writing before production starts, so you know the number of concepts, variations, and formats up front — including creator-style clips and product videos, sized for TikTok, Reels, Shorts, your store, and your marketplaces."
              : "Every engagement is scoped in writing by our AI consultants in Abu Dhabi and Dubai, so you know your AI automation cost in the UAE before work starts — including extras like an AI chatbot for your website and AI SEO in Abu Dhabi that keeps you visible in Google and AI search."}
          </p>
        </div>
      </section>

      {service.subServices && service.subServices.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Video Types We Produce</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">UGC and Product Videos, One Team</h2>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                The same crew handles both the creator-style clips that fill your feeds and the clean product
                videos that sell the detail on your store and marketplaces.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {service.subServices.map((item) => (
                <div key={item.title} className="card-premium p-6">
                  <h3 className="font-serif font-semibold text-lg mb-2 text-primary">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{item.description}</p>
                  <ul className="space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.problems && service.solutions && (
        <section className="section-padding bg-muted/30">
          <div className="container-narrow">
            <div className="text-center mb-16">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Real Challenges, Real Solutions</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">What Holds Brands Back</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-destructive/80 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-destructive/10 flex items-center justify-center text-destructive">✕</span>
                  The Challenges
                </h3>
                {service.problems.map((problem, idx) => (
                  <div key={idx} className="card-premium p-6">
                    <h4 className="font-semibold mb-2">{problem.title}</h4>
                    <p className="text-muted-foreground text-sm">{problem.description}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-primary flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">✓</span>
                  Our Solutions
                </h3>
                {service.solutions.map((solution, idx) => (
                  <div key={idx} className="card-premium p-6 border-primary/30">
                    <h4 className="font-semibold mb-2 text-primary">{solution.title}</h4>
                    <p className="text-muted-foreground text-sm">{solution.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {service.useCases && service.useCases.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Perfect For</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">Where {service.title} Works Best</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {service.useCases.map((useCase) => (
                <span
                  key={useCase}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-primary" />
                  {useCase}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {service.faqs && service.faqs.length > 0 && (
        <section className="section-padding bg-background border-t border-border/50">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">FAQs</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">Questions About {service.title}</h2>
            </div>
            <div className="max-w-3xl mx-auto space-y-4">
              {service.faqs.map((faq, idx) => (
                <div key={idx} className="card-premium p-6">
                  <h3 className="font-semibold mb-2">{faq.question}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section-padding bg-background border-t border-border/50">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Where We Deliver It</p>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold">{service.title} Across the UAE</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
            {uaeLocations.map((location) => (
              <Link
                key={location.slug}
                href={`/services/${service.slug}/${location.slug}`}
                className="px-4 py-2 text-sm rounded-full bg-card border border-border/50 hover:border-primary/30 hover:text-primary transition-all"
              >
                {service.title} in {location.city}
              </Link>
            ))}
          </div>
        </div>
      </section>


      <FinalCTASection />

      </main>
      <Footer />
    </div>
  );
};

export default ServicePage;
