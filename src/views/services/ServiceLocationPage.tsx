import { ArrowRight, CheckCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import type { Service } from "@/data/servicesData";
import type { LocationData } from "@/data/locationData";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FinalCTASection } from "@/components/FinalCTASection";
import { ServiceVisual } from "@/components/visuals/LandingVisuals";

interface ServiceLocationPageProps {
  service: Service;
  city: LocationData;
  canonical: string;
}

const ServiceLocationPage = ({ service, city }: ServiceLocationPageProps) => {
  const faqs = [...(service.faqs ?? []), ...city.faqs];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main id="main-content">

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-secondary/20">
        <div className="container-narrow relative z-10">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border mb-6">
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">Service &amp; Location</span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif font-semibold leading-tight mb-6">
                {service.title} in {city.city}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                {service.description}
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
                {city.heroSubtext}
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
                    Browse Services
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
          <h2 className="text-2xl font-serif font-semibold mb-6">
            Why {service.title} Matters in {city.city}
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-8">
            {service.outcome} {city.cityDescription}
          </p>
        </div>
      </section>

      <section className="section-padding bg-muted/30">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Service Deliverables</p>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold">
              What the {service.title} Includes
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {service.features.map((feature, idx) => (
              <div key={idx} className="card-premium p-6 border-primary/30">
                <div className="flex items-start gap-3 mb-2">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <h3 className="font-semibold">{feature}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {service.subServices && service.subServices.length > 0 && (
        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Video Types We Produce</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">
                UGC and Product Videos for {city.city} Brands
              </h2>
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
        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Real Challenges, Real Solutions</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">
                What {city.city} Brands Face — and How We Fix It
              </h2>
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
        <section className="section-padding bg-muted/30">
          <div className="container-narrow">
            <div className="text-center mb-12">
              <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">Perfect For</p>
              <h2 className="text-2xl md:text-3xl font-serif font-semibold">
                {service.title} for {city.city} Businesses
              </h2>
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

      <section className="section-padding bg-background border-t border-border/50">
        <div className="container-narrow max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-[0.2em] text-primary mb-4">FAQ</p>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold">Questions About {service.title} in {city.city}</h2>
          </div>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, idx) => (
              <div key={idx} className="card-premium p-6">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </div>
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

export default ServiceLocationPage;
