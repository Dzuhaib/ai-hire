"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowRight, Check, Clock3, MessageSquareText, Search, Sparkles, X } from "lucide-react";

const STORAGE_KEY = "aivized_growth_invitation_seen_at";
const SHOW_INTERVAL_MS = 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 1800;

const auditPoints = [
  "Where your team is losing hours to manual work",
  "What to automate, improve, or leave untouched",
  "The highest-leverage move for your next 90 days",
];

const opportunityRows = [
  {
    icon: Clock3,
    label: "Hours lost to manual work",
    action: "Recover",
  },
  {
    icon: MessageSquareText,
    label: "Enquiries waiting for replies",
    action: "Respond 24/7",
  },
  {
    icon: Search,
    label: "Invisible in AI search",
    action: "Get cited",
  },
];

function hasSeenRecently() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return false;
    const seenAt = Number(stored);
    if (!Number.isFinite(seenAt)) return false;
    return Date.now() - seenAt < SHOW_INTERVAL_MS;
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {
    // Storage can be unavailable in private browsing; the popup still behaves normally for the session.
  }
}

export const SitePopup = () => {
  const pathname = usePathname();
  const isLaunchpad = pathname?.startsWith("/launchpad") ?? false;
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (isLaunchpad || hasSeenRecently()) return;

    const timer = window.setTimeout(() => {
      markSeen();
      setOpen(true);
    }, SHOW_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [isLaunchpad, pathname]);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) markSeen();
  };

  return (
    <Dialog.Root open={open && !isLaunchpad} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-[#071712]/75 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=open]:duration-300" />
        <Dialog.Content className="fixed inset-0 z-[71] overflow-y-auto focus:outline-none">
          <div
            className="flex min-h-full items-center justify-center p-3 sm:p-6"
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) handleOpenChange(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[960px] overflow-hidden rounded-[26px] border border-white/20 bg-[#F8F1E7] shadow-[0_36px_120px_-28px_rgba(0,0,0,0.65)]"
            >
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close invitation"
                  className="absolute right-3.5 top-3.5 z-30 flex h-9 w-9 items-center justify-center rounded-full border border-[#112B24]/15 bg-[#FFFDF9] text-[#112B24] shadow-[0_8px_20px_-10px_rgba(17,43,36,0.45)] transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>

              <div className="grid md:grid-cols-[1.06fr_0.94fr]">
                {/* Copy */}
                <div className="flex flex-col justify-center bg-[#F8F1E7] px-6 py-7 sm:px-9 sm:py-9 md:px-10 md:py-10">
                  <div className="flex items-center pr-12">
                    <Image
                      src="/logo/logo.png"
                      alt="AIVized"
                      width={600}
                      height={200}
                      className="h-8 w-auto"
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#BE5A38]/25 bg-[#BE5A38]/10 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.18em] text-[#9A5538]">
                      <Sparkles className="h-3 w-3" />
                      A private invitation
                    </span>
                    <span className="hidden text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#9A5538]/55 sm:inline">
                      For ambitious UAE teams
                    </span>
                  </div>

                  <Dialog.Title className="mt-4 max-w-[17ch] font-serif text-[2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#112B24] sm:text-[2.25rem] md:text-[2.4rem]">
                    Your next advantage isn&apos;t more hours. It&apos;s a smarter system.
                  </Dialog.Title>

                  <Dialog.Description className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#4B5D54] sm:text-[0.95rem]">
                    Most teams aren&apos;t short on effort — they&apos;re short on leverage. In 20 focused minutes,
                    we&apos;ll show you where AI and automation can recover lost hours, sharpen response times, and
                    turn more enquiries into revenue.
                  </Dialog.Description>

                  <div className="mt-5 border-y border-[#112B24]/10 py-4">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#9A5538]">
                      The AI Growth Audit
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {auditPoints.map((point) => (
                        <li key={point} className="flex items-start gap-2.5 text-[0.82rem] leading-snug text-[#243B33] sm:text-[0.86rem]">
                          <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[#BE5A38] text-[#F8F3EA]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/contact"
                    onClick={() => handleOpenChange(false)}
                    className="group mt-5 inline-flex w-full items-center justify-between gap-4 rounded-2xl bg-[#112B24] px-4 py-3.5 text-left text-sm font-semibold text-[#F8F3EA] shadow-[0_18px_36px_-20px_rgba(17,43,36,0.7)] transition hover:bg-[#0B1D18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F1E7] sm:w-auto sm:pr-3"
                  >
                    <span>Reserve My Free AI Growth Audit</span>
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#BE5A38] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>

                  <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] font-medium text-[#68766E]">
                    <span>20 minutes</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#BE5A38]/60" />
                    <span>One senior strategist</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#BE5A38]/60" />
                    <span>Zero obligation</span>
                  </p>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="mt-3 self-start text-xs font-medium text-[#68766E] underline decoration-[#112B24]/20 underline-offset-4 transition hover:text-[#112B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2"
                    >
                      Not right now — I&apos;ll keep exploring
                    </button>
                  </Dialog.Close>
                </div>

                {/* Visual */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#112B24] px-6 py-6 text-[#F8F3EA] sm:px-8 sm:py-8 md:min-h-[600px] md:px-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#F8F3EA]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 top-10 h-48 w-48 rounded-full border border-[#BE5A38]/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full border border-[#F8F3EA]/[0.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#BE5A38]/10"
                  />

                  <div className="relative flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-[#F0B59C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BE5A38]" />
                      The leverage map
                    </span>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#F8F3EA]/35">
                      AIVized / 2027
                    </span>
                  </div>

                  <div className="relative my-6 hidden items-center justify-center sm:flex md:my-2">
                    <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-[#F8F3EA]/10">
                      <div className="absolute inset-4 rounded-full border border-[#F8F3EA]/15" />
                      <div className="absolute inset-0 animate-[spin_38s_linear_infinite] rounded-full border border-dashed border-[#F0B59C]/25" />
                      <div className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-[#BE5A38] shadow-[0_0_0_10px_rgba(190,90,56,0.14)]">
                        <Sparkles className="h-7 w-7" />
                      </div>
                      <span className="absolute -left-1 top-1/2 -translate-y-1/2 rounded-full border border-[#F8F3EA]/10 bg-[#112B24] px-2 py-1 text-[0.5rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]/55">
                        AI
                      </span>
                      <span className="absolute -right-1 top-[22%] rounded-full border border-[#F8F3EA]/10 bg-[#112B24] px-2 py-1 text-[0.5rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]/55">
                        Ops
                      </span>
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 rounded-full border border-[#F8F3EA]/10 bg-[#112B24] px-2 py-1 text-[0.5rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]/55">
                        Growth
                      </span>
                    </div>
                  </div>

                  <div className="relative mt-5 rounded-2xl border border-white/10 bg-[#F8F3EA]/[0.055] p-3.5 sm:p-4 md:mt-2">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <p className="text-[0.55rem] font-bold uppercase tracking-[0.2em] text-[#F8F3EA]/45">
                        Opportunity snapshot
                      </p>
                      <p className="text-[0.55rem] font-bold uppercase tracking-[0.14em] text-[#F0B59C]">
                        Hidden in plain sight
                      </p>
                    </div>
                    <ul className="space-y-2">
                      {opportunityRows.map((row) => (
                        <li
                          key={row.label}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-[#0B1D18]/35 px-3 py-2.5"
                        >
                          <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg border border-white/10 bg-[#F8F3EA]/5 text-[#F0B59C]">
                            <row.icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1 text-[0.76rem] font-medium leading-snug text-[#F8F3EA]/85">
                            {row.label}
                          </span>
                          <span className="flex-none rounded-full border border-[#F0B59C]/20 bg-[#F0B59C]/[0.08] px-2 py-1 text-[0.52rem] font-bold uppercase tracking-[0.1em] text-[#F0B59C]">
                            {row.action}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="relative mt-4 hidden text-[0.68rem] leading-relaxed text-[#F8F3EA]/45 sm:block">
                    One connected system — designed around how your business actually works.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
