"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles, X } from "lucide-react";

const STORAGE_KEY = "aivized_launchpad_popup_seen_at";
const SHOW_INTERVAL_MS = 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 1800;

const launchpadPoints = [
  "A two-week roadmap: Learn, Build, Validate, Launch",
  "Solo or team of 2–4 — no finished idea required",
  "A digital participant card with a verified share link",
];

const stages = [
  { number: "01", title: "Learn", detail: "Product mindset" },
  { number: "02", title: "Build", detail: "Working prototype" },
  { number: "03", title: "Validate", detail: "Real user feedback" },
  { number: "04", title: "Launch", detail: "Pitch & next step" },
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
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#BE5A38]/25 bg-[#BE5A38]/10 px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-[#9A5538]">
                      <Sparkles className="h-3 w-3" />
                      AIVIZED AI LAUNCHPAD 2027
                    </span>
                    <span className="hidden text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-[#9A5538]/55 sm:inline">
                      Free · 2 weeks
                    </span>
                  </div>

                  <Dialog.Title className="mt-4 max-w-[17ch] font-serif text-[2rem] font-semibold leading-[1.04] tracking-[-0.03em] text-[#112B24] sm:text-[2.25rem] md:text-[2.4rem]">
                    Stop building projects. Start building products.
                  </Dialog.Title>

                  <Dialog.Description className="mt-4 max-w-[46ch] text-sm leading-relaxed text-[#4B5D54] sm:text-[0.95rem]">
                    A free two-week program for students and developers ready to turn AI skills into a working
                    product — guided from first idea to real-user feedback.
                  </Dialog.Description>

                  <div className="mt-5 border-y border-[#112B24]/10 py-4">
                    <p className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-[#9A5538]">
                      Inside the Launchpad
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {launchpadPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-[0.82rem] leading-snug text-[#243B33] sm:text-[0.86rem]"
                        >
                          <span className="mt-0.5 flex h-4 w-4 flex-none items-center justify-center rounded-full bg-[#BE5A38] text-[#F8F3EA]">
                            <Check className="h-2.5 w-2.5" strokeWidth={3} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href="/launchpad#register"
                    onClick={() => handleOpenChange(false)}
                    className="group mt-5 inline-flex w-full items-center justify-between gap-4 rounded-2xl bg-[#112B24] px-4 py-3.5 text-left text-sm font-semibold text-[#F8F3EA] shadow-[0_18px_36px_-20px_rgba(17,43,36,0.7)] transition hover:bg-[#0B1D18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F1E7] sm:w-auto sm:pr-3"
                  >
                    <span>Register for Free</span>
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[#BE5A38] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>

                  <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.7rem] font-medium text-[#68766E]">
                    <span>Free to join</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#BE5A38]/60" />
                    <span>Solo or team (2–4)</span>
                    <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#BE5A38]/60" />
                    <span>No experience required</span>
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
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#112B24] px-6 py-6 text-[#F8F3EA] sm:px-8 sm:py-8 md:min-h-[620px] md:px-8">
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

                  <div className="relative flex items-center justify-between gap-4 pr-11">
                    <span className="inline-flex items-center gap-2 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-[#F0B59C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BE5A38]" />
                      The Launchpad journey
                    </span>
                    <span className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[#F8F3EA]/35">
                      2 weeks
                    </span>
                  </div>

                  <div className="relative my-6 md:my-4">
                    <div className="flex items-center justify-center">
                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-[#F8F3EA]/10">
                        <div className="absolute inset-3 rounded-full border border-[#F8F3EA]/15" />
                        <div className="absolute inset-0 animate-[spin_38s_linear_infinite] rounded-full border border-dashed border-[#F0B59C]/25" />
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#BE5A38] shadow-[0_0_0_9px_rgba(190,90,56,0.14)]">
                          <span className="font-serif text-2xl font-semibold leading-none text-[#F8F3EA]">2</span>
                        </div>
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-[#F8F3EA]/10 bg-[#112B24] px-2.5 py-0.5 text-[0.5rem] font-bold uppercase tracking-[0.16em] text-[#F8F3EA]/60">
                          Weeks
                        </span>
                      </div>
                    </div>
                  </div>

                  <ul className="relative space-y-2">
                    {stages.map((stage) => (
                      <li
                        key={stage.number}
                        className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#0B1D18]/35 px-3 py-2.5"
                      >
                        <span className="font-mono text-[0.58rem] font-semibold tracking-[0.08em] text-[#F0B59C]">
                          {stage.number}
                        </span>
                        <span className="h-4 w-px bg-[#F8F3EA]/10" aria-hidden="true" />
                        <span className="text-[0.78rem] font-semibold text-[#F8F3EA]">{stage.title}</span>
                        <span className="ml-auto text-right text-[0.66rem] text-[#F8F3EA]/50">
                          {stage.detail}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="relative mt-5 rounded-2xl border border-white/10 bg-[#F8F3EA] p-3.5 text-[#112B24] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)] md:mt-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-[0.48rem] font-bold uppercase tracking-[0.18em] text-[#9A5538]">
                          AIVIZED LAUNCHPAD 2027
                        </p>
                        <p className="mt-0.5 font-serif text-[1.05rem] font-semibold leading-tight">
                          Your participant card
                        </p>
                      </div>
                      <span className="flex-none rounded-full bg-[#112B24] px-2.5 py-1 text-[0.5rem] font-bold uppercase tracking-[0.12em] text-[#F8F3EA]">
                        Free
                      </span>
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#112B24]/10 pt-2 text-[0.62rem] text-[#4B5D54]">
                      <span className="font-mono font-semibold text-[#112B24]">AVZ-LP27-••••••</span>
                      <span>PNG + PDF</span>
                      <span>Verified link</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
