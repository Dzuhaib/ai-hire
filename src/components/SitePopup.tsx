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

const highlights = ["Free to join", "2 weeks", "Solo or team (2–4)"];

const stages = [
  { number: "01", title: "Learn" },
  { number: "02", title: "Build" },
  { number: "03", title: "Validate" },
  { number: "04", title: "Launch" },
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
            className="flex min-h-full items-center justify-center p-3 sm:p-5"
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) handleOpenChange(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-[720px] overflow-hidden rounded-[22px] border border-white/20 bg-[#F8F1E7] shadow-[0_36px_120px_-28px_rgba(0,0,0,0.65)]"
            >
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close invitation"
                  className="absolute right-3 top-3 z-30 flex h-8 w-8 items-center justify-center rounded-full border border-[#112B24]/15 bg-[#FFFDF9] text-[#112B24] shadow-[0_8px_20px_-10px_rgba(17,43,36,0.45)] transition hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </Dialog.Close>

              <div className="grid md:grid-cols-[1.08fr_0.92fr]">
                {/* Copy */}
                <div className="flex flex-col justify-center bg-[#F8F1E7] px-5 py-5 sm:px-7 sm:py-7 md:px-8 md:py-8">
                  <div className="flex items-center pr-10">
                    <Image
                      src="/logo/logo.png"
                      alt="AIVized"
                      width={600}
                      height={200}
                      className="h-7 w-auto"
                    />
                  </div>

                  <div className="mt-4">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BE5A38]/25 bg-[#BE5A38]/10 px-2.5 py-1 text-[0.54rem] font-bold uppercase tracking-[0.14em] text-[#9A5538]">
                      <Sparkles className="h-2.5 w-2.5" />
                      AIVIZED AI LAUNCHPAD 2027
                    </span>
                  </div>

                  <Dialog.Title className="mt-3 max-w-[18ch] font-serif text-[1.7rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#112B24] sm:text-[1.9rem] md:text-[1.95rem]">
                    Stop building projects. Start building products.
                  </Dialog.Title>

                  <Dialog.Description className="mt-3 max-w-[40ch] text-[0.82rem] leading-relaxed text-[#4B5D54] sm:text-[0.86rem]">
                    A free two-week program for students and developers ready to build.
                  </Dialog.Description>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {highlights.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#112B24]/10 bg-[#FFFDF9]/60 px-2.5 py-1 text-[0.64rem] font-medium text-[#243B33]"
                      >
                        <Check className="h-3 w-3 text-[#BE5A38]" strokeWidth={3} />
                        {item}
                      </span>
                    ))}
                  </div>

                  <Link
                    href="/launchpad#register"
                    onClick={() => handleOpenChange(false)}
                    className="group mt-4 inline-flex w-full items-center justify-between gap-4 rounded-xl bg-[#112B24] px-3.5 py-2.5 text-left text-[0.82rem] font-semibold text-[#F8F3EA] shadow-[0_18px_36px_-20px_rgba(17,43,36,0.7)] transition hover:bg-[#0B1D18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F1E7] sm:w-auto sm:pr-2.5"
                  >
                    <span>Register for Free</span>
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-[#BE5A38] transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>

                  <Dialog.Close asChild>
                    <button
                      type="button"
                      className="mt-2.5 self-start text-[0.68rem] font-medium text-[#68766E] underline decoration-[#112B24]/20 underline-offset-4 transition hover:text-[#112B24] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BE5A38] focus-visible:ring-offset-2"
                    >
                      Maybe later
                    </button>
                  </Dialog.Close>
                </div>

                {/* Visual */}
                <div className="relative flex flex-col justify-between overflow-hidden bg-[#112B24] px-5 py-5 text-[#F8F3EA] sm:px-6 sm:py-6 md:min-h-[420px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full border border-[#F8F3EA]/10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-8 top-8 h-40 w-40 rounded-full border border-[#BE5A38]/30"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full border border-[#F8F3EA]/[0.06]"
                  />

                  <div className="relative flex items-center pr-10">
                    <span className="inline-flex items-center gap-1.5 text-[0.54rem] font-bold uppercase tracking-[0.18em] text-[#F0B59C]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BE5A38]" />
                      The Launchpad journey
                    </span>
                  </div>

                  <div className="relative my-3">
                    <div className="flex items-center justify-center">
                      <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#F8F3EA]/10">
                        <div className="absolute inset-2.5 rounded-full border border-[#F8F3EA]/15" />
                        <div className="absolute inset-0 animate-[spin_38s_linear_infinite] rounded-full border border-dashed border-[#F0B59C]/25" />
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#BE5A38] shadow-[0_0_0_7px_rgba(190,90,56,0.14)]">
                          <span className="font-serif text-lg font-semibold leading-none text-[#F8F3EA]">2</span>
                        </div>
                        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-[#F8F3EA]/10 bg-[#112B24] px-2 py-0.5 text-[0.46rem] font-bold uppercase tracking-[0.14em] text-[#F8F3EA]/60">
                          Weeks
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative grid grid-cols-2 gap-1.5">
                    {stages.map((stage) => (
                      <div
                        key={stage.number}
                        className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#0B1D18]/35 px-2.5 py-2"
                      >
                        <span className="font-mono text-[0.54rem] font-semibold tracking-[0.08em] text-[#F0B59C]">
                          {stage.number}
                        </span>
                        <span className="text-[0.72rem] font-semibold text-[#F8F3EA]">{stage.title}</span>
                      </div>
                    ))}
                  </div>

                  <div className="relative mt-4 rounded-xl border border-white/10 bg-[#F8F3EA] p-3 text-[#112B24] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.6)]">
                    <p className="text-[0.44rem] font-bold uppercase tracking-[0.16em] text-[#9A5538]">
                      AIVIZED LAUNCHPAD 2027
                    </p>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <p className="font-serif text-[0.95rem] font-semibold leading-tight">
                        Your participant card
                      </p>
                      <span className="flex-none rounded-full bg-[#112B24] px-2 py-0.5 text-[0.46rem] font-bold uppercase tracking-[0.1em] text-[#F8F3EA]">
                        Free
                      </span>
                    </div>
                    <p className="mt-1.5 border-t border-[#112B24]/10 pt-1.5 text-[0.56rem] text-[#4B5D54]">
                      PNG + PDF · Verified link
                    </p>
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
