"use client";

import Script from "next/script";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronDown,
  Code2,
  Compass,
  GraduationCap,
  Lightbulb,
  Presentation,
  Rocket,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegistrationForm } from "@/components/launchpad/RegistrationForm";
import {
  AUDIENCES,
  BENEFITS,
  FAQS,
  HERO_STEPS,
  HERO_TRUST_POINTS,
  LAUNCHPAD,
  ROADMAP,
  RULES,
  STAGES,
} from "@/data/launchpadData";

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const benefitIcons: Record<string, LucideIcon> = {
  compass: Compass,
  code: Code2,
  target: Target,
  chart: BarChart3,
  presentation: Presentation,
  users: Users,
  badge: BadgeCheck,
  sparkles: Sparkles,
};

const audienceIcons: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  code: Code2,
  lightbulb: Lightbulb,
  rocket: Rocket,
};

const reveal = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-70px" },
  transition: { duration: 0.5, ease: "easeOut" as const },
};

function HeroVisual() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.5rem] border border-border/60 bg-card/50"
      />
      <div className="relative overflow-hidden rounded-[2rem] border border-[#0B211B] bg-[#112B24] p-5 text-[#F8F3EA] shadow-[var(--shadow-lift)] sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-primary/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-16 h-64 w-64 rounded-full bg-[#79A58D]/15 blur-2xl"
        />

        <div className="relative flex items-center justify-between gap-4">
          <div className="rounded-2xl bg-[#F5EFE4] px-3.5 py-2">
            <Image
              src="/logo/logo.png"
              alt="AIVIZED"
              width={600}
              height={200}
              className="h-8 w-auto"
            />
          </div>
          <span className="rounded-full border border-[#F8F3EA]/15 bg-[#F8F3EA]/5 px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#D9C9B7]">
            {LAUNCHPAD.year}
          </span>
        </div>

        <div className="relative mt-8">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-[#C8B8A7]">
            The Launchpad journey
          </p>
          <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-[#F8F3EA] sm:text-[1.75rem]">
            From learning to launching.
          </h2>
        </div>

        <ol className="relative mt-6">
          {HERO_STEPS.map((step, index) => (
            <li
              key={step.number}
              className={
                index === HERO_STEPS.length - 1
                  ? "flex items-center gap-4 py-3.5"
                  : "flex items-center gap-4 border-b border-[#F8F3EA]/10 py-3.5"
              }
            >
              <span className="font-mono text-[0.68rem] font-semibold tracking-wider text-[#BE5A38]">
                {step.number}
              </span>
              <span className="text-sm font-medium text-[#F8F3EA] sm:text-[0.95rem]">{step.title}</span>
              <Check className="ml-auto h-4 w-4 text-[#8FB6A0]" aria-hidden="true" />
            </li>
          ))}
        </ol>

        <div className="relative mt-7 rounded-2xl border border-[#112B24]/10 bg-[#F3EBDD] p-4 text-[#112B24] sm:p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-[#9A5538]">
                Included with registration
              </p>
              <p className="mt-1.5 font-serif text-lg font-semibold leading-tight">
                Your digital participant card
              </p>
            </div>
            <span className="rounded-full bg-[#BE5A38] px-2.5 py-1 text-[0.58rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]">
              Registered
            </span>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#112B24]/10 pt-3.5 text-xs text-[#4E6057]">
            <span className="font-mono font-semibold text-[#112B24]">AVZ-LP27-••••••</span>
            <span>PNG + PDF</span>
            <span>Shareable verification link</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const LaunchpadPage = () => {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <Header />
      <main id="main-content">
        {TURNSTILE_SITE_KEY ? (
          <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" strategy="lazyOnload" />
        ) : null}

        {/* Hero */}
        <section className="relative overflow-hidden surface-warm pt-32 pb-16 md:pt-40 md:pb-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top_left,hsl(var(--primary)/0.08),transparent_58%)]"
          />
          <div className="container-narrow relative z-10">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <p className="pill-badge border-primary/20 bg-card text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  AIVIZED Community Initiative · {LAUNCHPAD.year}
                </p>
                <h1 className="mt-5 font-serif text-[2.55rem] font-semibold leading-[1.04] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.65rem]">
                  Stop Building Projects.
                  <span className="mt-1 block text-primary">Start Building Products.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  A free, practical community initiative for students and developers who want to turn AI skills
                  into real products, real validation, and real businesses.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="#register" className="btn-primary px-6 py-3.5 text-sm">
                    Register for Free
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link href="#program" className="btn-secondary bg-card px-6 py-3.5 text-sm">
                    Explore the Program
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
                <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5">
                  {HERO_TRUST_POINTS.map((point) => (
                    <li key={point} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
              >
                <HeroVisual />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why we are organizing this */}
        <section id="why" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
              <motion.div {...reveal}>
                <p className="editorial-rule">Why we are organizing this</p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                  The world doesn&apos;t need another tutorial. It needs more builders.
                </h2>
              </motion.div>
              <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }} className="space-y-5">
                <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                  AI education is everywhere. What is still rare is a supported path from finishing a lesson to
                  shipping something real — something with a user, a problem, and a reason to exist.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  AIVIZED AI Launchpad 2027 exists to close that gap. It is a focused, free community initiative
                  that helps students and developers think like product builders, not just tool users.
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  AIVIZED works with businesses on practical AI systems every day. This initiative shares that
                  product thinking with the next generation of builders — without hype, fake shortcuts, or
                  promises we cannot keep.
                </p>
                <div className="rounded-2xl border border-accent/20 bg-accent/5 p-5 md:p-6">
                  <p className="font-serif text-xl font-medium leading-snug text-foreground">
                    The best way to learn AI is to build something people can actually use.
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    That is the whole idea behind the Launchpad: structure, honest feedback, and a reason to finish.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section id="program" className="section-padding surface-warm">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">What participants get</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                More than a course. A launchpad for your first real product.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                Everything is designed around one outcome: helping you move from learning AI to building and
                presenting something real.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {BENEFITS.map((benefit, index) => {
                const Icon = benefitIcons[benefit.icon] || Sparkles;
                return (
                  <motion.article
                    key={benefit.title}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: Math.min(index * 0.04, 0.24) }}
                    className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{benefit.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="section-padding">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">How it works</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                Four stages. One finished product story.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                A practical rhythm that takes you from problem discovery to a presentable product — with a clear
                output at every stage.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {STAGES.map((stage, index) => (
                <motion.article
                  key={stage.number}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: Math.min(index * 0.05, 0.2) }}
                  className="relative flex h-full flex-col rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-serif text-4xl font-semibold leading-none text-primary/25">
                      {stage.number}
                    </span>
                    <span className="rounded-full border border-border/70 surface-warm px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-foreground/60">
                      {stage.title}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-foreground">
                    {stage.heading}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.description}</p>
                  <div className="mt-auto pt-5">
                    <div className="rounded-xl border border-accent/20 bg-accent/5 px-3.5 py-3">
                      <p className="text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-accent">
                        What you leave with
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-foreground">{stage.output}</p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* Who should join */}
        <section id="who" className="section-padding surface-warm">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <motion.div {...reveal}>
                <p className="editorial-rule">Who should join</p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                  You don&apos;t need a finished idea. You need a problem you care about.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  The Launchpad is built for people who are ready to move from consuming AI content to making
                  something with it. If you are willing to build in public, test honestly, and keep improving,
                  you belong here.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {["Curious", "Practical", "Beginner-friendly", "Builder-minded"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-4 sm:grid-cols-2">
                {AUDIENCES.map((audience, index) => {
                  const Icon = audienceIcons[audience.icon] || Users;
                  return (
                    <motion.article
                      key={audience.title}
                      {...reveal}
                      transition={{ ...reveal.transition, delay: Math.min(index * 0.05, 0.15) }}
                      className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground">
                        {audience.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Roadmap */}
        <section id="roadmap" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
              <motion.div {...reveal}>
                <div className="lg:sticky lg:top-28">
                  <p className="editorial-rule">Four-week roadmap</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                    A simple structure for a messy, real-world build.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    The roadmap is deliberately practical: each week has a focus, a small set of activities, and
                    an outcome you can show. Exact session dates, resources, and community updates are shared
                    through official channels after registration.
                  </p>
                  <div className="mt-6 rounded-2xl border border-border/70 surface-warm p-4 text-sm leading-relaxed text-muted-foreground">
                    <p className="font-semibold text-foreground">Indicative structure</p>
                    <p className="mt-1">
                      The four-week flow is designed to help you finish, not to create busywork. Build at your own
                      pace and use the structure to keep moving.
                    </p>
                  </div>
                </div>
              </motion.div>

              <div className="space-y-4">
                {ROADMAP.map((week, index) => (
                  <motion.article
                    key={week.week}
                    {...reveal}
                    transition={{ ...reveal.transition, delay: Math.min(index * 0.05, 0.15) }}
                    className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)] sm:p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="rounded-full bg-primary/10 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-primary">
                          {week.week}
                        </span>
                        <h3 className="mt-3 font-serif text-xl font-semibold text-foreground">{week.title}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{week.focus}</p>
                      </div>
                    </div>
                    <ul className="mt-4 grid gap-2 sm:grid-cols-3">
                      {week.activities.map((activity) => (
                        <li key={activity} className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                          {activity}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 border-t border-border/60 pt-3 text-xs leading-relaxed text-foreground/80">
                      <span className="font-semibold uppercase tracking-[0.12em] text-foreground/55">Outcome:</span>{" "}
                      {week.outcome}
                    </p>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Rules */}
        <section id="rules" className="section-padding surface-warm">
          <div className="container-narrow">
            <motion.div {...reveal} className="max-w-3xl">
              <p className="editorial-rule">Program rules &amp; code of conduct</p>
              <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                Clear expectations. A better community.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                The Launchpad works when people build honestly, respect each other, and protect the people who
                trust them with feedback.
              </p>
            </motion.div>

            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {RULES.map((rule, index) => (
                <motion.article
                  key={rule.title}
                  {...reveal}
                  transition={{ ...reveal.transition, delay: Math.min(index * 0.04, 0.2) }}
                  className="rounded-2xl border border-border/70 bg-card p-5 shadow-[var(--shadow-card)]"
                >
                  <span className="font-mono text-xs font-semibold text-primary/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-foreground">
                    {rule.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{rule.description}</p>
                </motion.article>
              ))}
            </div>

            <motion.div
              {...reveal}
              className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-center sm:p-6"
            >
              <div>
                <p className="font-serif text-lg font-semibold text-foreground">Privacy, in plain language</p>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  We use your registration details to create your card, send your confirmation email, notify the
                  AIVIZED team, and share Launchpad updates. We do not publish your email, WhatsApp number, or
                  private form answers on your verification page.
                </p>
              </div>
              <Link
                href="/privacy-policy"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80"
              >
                Read the privacy policy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Registration */}
        <section id="register" className="relative overflow-hidden bg-[#112B24] py-16 text-[#F8F3EA] md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-[#BE5A38]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#79A58D]/15 blur-3xl"
          />
          <div className="container-narrow relative z-10">
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
              <motion.div {...reveal}>
                <p className="flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[#D9C9B7]">
                  <span className="h-px w-8 bg-[#BE5A38]" aria-hidden="true" />
                  Registration
                </p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#F8F3EA] md:text-[2.7rem]">
                  Your participant card is waiting.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#CBD7D0]">
                  Register in a couple of minutes. Your card is generated instantly, shown on screen, and emailed
                  to you with your verified participant link.
                </p>
                <ul className="mt-7 space-y-3">
                  {[
                    "Unique participant ID in the AVZ-LP27-XXXXXX format",
                    "Premium digital card as PNG and PDF, ready to share",
                    "Confirmation email with your card attached",
                    "Verified share link for GitHub, LinkedIn, and social profiles",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#DCE6E0]">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#BE5A38]">
                        <Check className="h-2.5 w-2.5 text-[#F8F3EA]" aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 rounded-2xl border border-[#F8F3EA]/12 bg-[#F8F3EA]/5 p-4 text-sm leading-relaxed text-[#CBD7D0]">
                  <p>
                    <strong className="text-[#F8F3EA]">Free to join.</strong> No payment details. No account
                    needed. If you have trouble receiving your card, email{" "}
                    <a
                      href={`mailto:${LAUNCHPAD.adminEmail}`}
                      className="font-medium text-[#F0B59C] underline underline-offset-2"
                    >
                      {LAUNCHPAD.adminEmail}
                    </a>
                    .
                  </p>
                </div>
              </motion.div>

              <motion.div {...reveal} transition={{ ...reveal.transition, delay: 0.08 }}>
                <RegistrationForm />
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="section-padding">
          <div className="container-narrow">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
              <motion.div {...reveal}>
                <div className="lg:sticky lg:top-28">
                  <p className="editorial-rule">FAQ</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold leading-tight text-foreground md:text-[2.6rem]">
                    Questions, answered plainly.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                    Still unsure about something? Email{" "}
                    <a
                      href={`mailto:${LAUNCHPAD.adminEmail}`}
                      className="font-medium text-primary underline underline-offset-2"
                    >
                      {LAUNCHPAD.adminEmail}
                    </a>{" "}
                    and we will get back to you.
                  </p>
                </div>
              </motion.div>

              <motion.div {...reveal} className="divide-y divide-border/70 border-y border-border/70">
                {FAQS.map((faq) => (
                  <details key={faq.question} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-4 text-left font-serif text-lg font-semibold leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-5 pr-8 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </details>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="pb-16 md:pb-20">
          <div className="container-narrow">
            <motion.div
              {...reveal}
              className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-border/70 surface-warm p-7 shadow-[var(--shadow-card)] md:flex-row md:items-center md:p-10"
            >
              <div className="max-w-2xl">
                <p className="label-tag">AIVIZED AI Launchpad 2027</p>
                <h2 className="mt-2 font-serif text-2xl font-semibold leading-tight text-foreground md:text-3xl">
                  From learning AI to building real businesses.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Register free, claim your participant card, and start turning what you know into something
                  people can use.
                </p>
              </div>
              <Link href="#register" className="btn-primary shrink-0 px-6 py-3.5 text-sm">
                Register for Free
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default LaunchpadPage;
