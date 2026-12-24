"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Image from "next/image";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck, Upload } from "lucide-react";
import { RegistrationSuccess } from "@/components/launchpad/RegistrationSuccess";
import { LEARNING_LEVELS, PRIMARY_SKILLS, REFERRAL_SOURCES } from "@/data/launchpadData";
import type { LaunchpadRegistrationResult } from "@/lib/launchpad/types";

const STORAGE_KEY = "avz_launchpad_registration_v1";
const MAX_PHOTO_BYTES = 3 * 1024 * 1024;
const ALLOWED_PHOTO_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const labelClass = "mb-1.5 block text-sm font-medium text-foreground";
const inputClass =
  "w-full rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus:border-primary focus:ring-2 focus:ring-primary/25 aria-[invalid=true]:border-destructive";
const helperClass = "mt-1.5 text-xs leading-relaxed text-muted-foreground";

function resetTurnstile() {
  if (typeof window === "undefined") return;
  (window as unknown as { turnstile?: { reset?: () => void } }).turnstile?.reset?.();
}

function readStoredRegistration(): LaunchpadRegistrationResult | null {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LaunchpadRegistrationResult>;
    if (
      parsed &&
      typeof parsed.participantId === "string" &&
      typeof parsed.fullName === "string" &&
      typeof parsed.email === "string" &&
      typeof parsed.verificationUrl === "string" &&
      typeof parsed.shareUrl === "string" &&
      typeof parsed.fileNameBase === "string" &&
      typeof parsed.cardPngBase64 === "string" &&
      typeof parsed.cardPdfBase64 === "string" &&
      parsed.emailStatus &&
      typeof parsed.emailStatus.participant === "boolean" &&
      typeof parsed.emailStatus.admin === "boolean"
    ) {
      return parsed as LaunchpadRegistrationResult;
    }
  } catch {
    return null;
  }
  return null;
}

export function RegistrationForm() {
  const [registration, setRegistration] = useState<LaunchpadRegistrationResult | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting">("idle");
  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState<string | undefined>();
  const [photoError, setPhotoError] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState("");
  const photoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = readStoredRegistration();
    if (!stored) return;
    const timer = window.setTimeout(() => setRegistration(stored), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (photoPreview) URL.revokeObjectURL(photoPreview);
    };
  }, [photoPreview]);

  const handlePhotoChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    setPhotoError("");

    if (!file || file.size === 0) {
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }
    if (!ALLOWED_PHOTO_TYPES.includes(file.type)) {
      setPhotoError("Please upload a JPG, PNG, or WebP photo.");
      event.target.value = "";
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }
    if (file.size > MAX_PHOTO_BYTES) {
      setPhotoError("Profile photo must be 3 MB or smaller.");
      event.target.value = "";
      setPhotoPreview(null);
      setPhotoName("");
      return;
    }

    setPhotoName(file.name);
    setPhotoPreview(URL.createObjectURL(file));
  };

  const clearPhoto = () => {
    if (photoInputRef.current) photoInputRef.current.value = "";
    setPhotoPreview(null);
    setPhotoName("");
    setPhotoError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    setError("");
    setErrorField(undefined);
    setPhotoError("");

    const photo = formData.get("profilePhoto");
    if (photo && typeof photo !== "string" && photo.size > 0) {
      if (!ALLOWED_PHOTO_TYPES.includes(photo.type)) {
        setPhotoError("Please upload a JPG, PNG, or WebP photo.");
        return;
      }
      if (photo.size > MAX_PHOTO_BYTES) {
        setPhotoError("Profile photo must be 3 MB or smaller.");
        return;
      }
    } else if (photo && typeof photo !== "string" && photo.size === 0) {
      formData.delete("profilePhoto");
    }

    setStatus("submitting");

    try {
      const res = await fetch("/api/launchpad/register", {
        method: "POST",
        body: formData,
      });
      const result = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        field?: string;
        registration?: LaunchpadRegistrationResult;
      };

      if (!res.ok || !result.ok || !result.registration) {
        const message =
          result.error || "We could not complete your registration. Please check your details and try again.";
        setError(message);
        setErrorField(result.field);
        if (result.field === "profilePhoto") setPhotoError(message);
        resetTurnstile();
        setStatus("idle");
        return;
      }

      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(result.registration));
      } catch {
        // The card is still rendered for this session; email carries the backup copy.
      }

      resetTurnstile();
      form.reset();
      setPhotoPreview(null);
      setPhotoName("");
      setPhotoError("");
      setError("");
      setErrorField(undefined);
      setStatus("idle");
      setRegistration(result.registration);
    } catch {
      setError("Network error. Please check your connection and try again.");
      resetTurnstile();
      setStatus("idle");
    }
  };

  const handleReset = () => {
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage failures.
    }
    setRegistration(null);
    setError("");
    setErrorField(undefined);
    setPhotoError("");
    setPhotoPreview(null);
    setPhotoName("");
    setStatus("idle");
  };

  if (registration) {
    return <RegistrationSuccess data={registration} onReset={handleReset} />;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[1.75rem] border border-border/70 bg-card p-5 shadow-[var(--shadow-lift)] sm:p-7"
    >
      <div className="mb-6">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-primary">Free registration</p>
        <h3 className="mt-2 text-2xl font-semibold text-foreground">Claim your participant card</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Fill in your details and we&apos;ll generate your card instantly, show it on screen, and email you a copy.
        </p>
      </div>

      {error ? (
        <div
          id="launchpad-registration-error"
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/5 p-3.5 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="space-y-5">
        <div>
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            About you
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="fullName" className={labelClass}>
                Full name <span className="text-primary">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                minLength={2}
                maxLength={70}
                autoComplete="name"
                placeholder="Ayesha Khan"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="email" className={labelClass}>
                Email address <span className="text-primary">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                maxLength={200}
                autoComplete="email"
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="whatsapp" className={labelClass}>
                WhatsApp number <span className="text-primary">*</span>
              </label>
              <input
                id="whatsapp"
                name="whatsapp"
                type="tel"
                required
                minLength={7}
                maxLength={20}
                autoComplete="tel"
                placeholder="+92 300 1234567"
                className={inputClass}
              />
              <p className={helperClass}>Include your country code.</p>
            </div>
            <div className="min-w-0">
              <label htmlFor="city" className={labelClass}>
                City <span className="text-primary">*</span>
              </label>
              <input
                id="city"
                name="city"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="address-level2"
                placeholder="Karachi"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="country" className={labelClass}>
                Country <span className="text-primary">*</span>
              </label>
              <input
                id="country"
                name="country"
                type="text"
                required
                minLength={2}
                maxLength={80}
                autoComplete="country-name"
                placeholder="Pakistan"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="institute" className={labelClass}>
                Institute or learning platform <span className="text-primary">*</span>
              </label>
              <input
                id="institute"
                name="institute"
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="University, GIAIC, online course..."
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="learningLevel" className={labelClass}>
                Current learning level <span className="text-primary">*</span>
              </label>
              <select
                id="learningLevel"
                name="learningLevel"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select your level
                </option>
                {LEARNING_LEVELS.map((level) => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="primarySkill" className={labelClass}>
                Primary technical skill <span className="text-primary">*</span>
              </label>
              <select
                id="primarySkill"
                name="primarySkill"
                required
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select your skill
                </option>
                {PRIMARY_SKILLS.map((skill) => (
                  <option key={skill.value} value={skill.value}>
                    {skill.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Optional links
          </p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="min-w-0">
              <label htmlFor="githubUrl" className={labelClass}>
                GitHub profile
              </label>
              <input
                id="githubUrl"
                name="githubUrl"
                type="url"
                maxLength={300}
                placeholder="https://github.com/you"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="linkedinUrl" className={labelClass}>
                LinkedIn profile
              </label>
              <input
                id="linkedinUrl"
                name="linkedinUrl"
                type="url"
                maxLength={300}
                placeholder="https://linkedin.com/in/you"
                className={inputClass}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="portfolioUrl" className={labelClass}>
                Portfolio or website
              </label>
              <input
                id="portfolioUrl"
                name="portfolioUrl"
                type="url"
                maxLength={300}
                placeholder="https://yourwork.com"
                className={inputClass}
              />
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-foreground/60">
            Your goals &amp; card
          </p>
          <div className="space-y-4">
            <div>
              <label htmlFor="reason" className={labelClass}>
                Why do you want to join? <span className="text-primary">*</span>
              </label>
              <textarea
                id="reason"
                name="reason"
                required
                minLength={20}
                maxLength={1000}
                rows={4}
                placeholder="Tell us what you want to learn, build, or validate in the Launchpad."
                className={`${inputClass} min-h-[112px] resize-y`}
                aria-describedby={errorField === "reason" ? "launchpad-registration-error" : undefined}
              />
              <p className={helperClass}>A few sentences is enough (20–1000 characters).</p>
            </div>
            <div>
              <label htmlFor="startupIdea" className={labelClass}>
                Existing product or startup idea <span className="font-normal text-muted-foreground">(optional)</span>
              </label>
              <textarea
                id="startupIdea"
                name="startupIdea"
                maxLength={600}
                rows={3}
                placeholder="No idea yet? That is fine — tell us about a problem you would like to explore."
                className={`${inputClass} min-h-[88px] resize-y`}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0">
                <label htmlFor="referralSource" className={labelClass}>
                  How did you hear about us? <span className="font-normal text-muted-foreground">(optional)</span>
                </label>
                <select
                  id="referralSource"
                  name="referralSource"
                  defaultValue=""
                  className={inputClass}
                >
                  <option value="">Select one</option>
                  {REFERRAL_SOURCES.map((source) => (
                    <option key={source.value} value={source.value}>
                      {source.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="min-w-0">
                <span className={labelClass}>
                  Profile photo <span className="font-normal text-muted-foreground">(optional)</span>
                </span>
                <div className="flex items-start gap-3">
                  <div className="min-w-0 flex-1">
                    <label
                      htmlFor="profilePhoto"
                      className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border surface-warm px-3.5 py-2.5 text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                    >
                      <Upload className="h-4 w-4 shrink-0 text-primary" />
                      <span className="truncate">{photoName || "Choose a photo"}</span>
                    </label>
                    <input
                      ref={photoInputRef}
                      id="profilePhoto"
                      name="profilePhoto"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handlePhotoChange}
                      className="sr-only"
                      aria-describedby="profilePhoto-help"
                    />
                    <p id="profilePhoto-help" className={helperClass}>
                      JPG, PNG, or WebP · max 3 MB. Used on your card; initials used if left blank.
                    </p>
                  </div>
                  {photoPreview ? (
                    <div className="shrink-0 text-center">
                      <Image
                        src={photoPreview}
                        alt="Profile photo preview"
                        width={72}
                        height={88}
                        unoptimized
                        className="h-[88px] w-[72px] rounded-lg border border-border object-cover"
                      />
                      <button
                        type="button"
                        onClick={clearPhoto}
                        className="mt-1 text-[11px] font-medium text-primary hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  ) : null}
                </div>
                {photoError ? (
                  <p id="profilePhoto-error" role="alert" className="mt-2 text-xs text-destructive">
                    {photoError}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/60 pt-5">
          <div className="flex items-start gap-3">
            <input
              id="rulesAccepted"
              name="rulesAccepted"
              type="checkbox"
              required
              className="mt-1 h-4 w-4 shrink-0 rounded border-border accent-[hsl(var(--primary))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            />
            <label htmlFor="rulesAccepted" className="text-sm leading-relaxed text-muted-foreground">
              I have read and agree to the{" "}
              <a href="#rules" className="font-medium text-primary underline underline-offset-2">
                program rules
              </a>{" "}
              and the{" "}
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-2"
              >
                privacy policy
              </a>
              . I confirm the details above are accurate. <span className="text-primary">*</span>
            </label>
          </div>
        </div>

        {TURNSTILE_SITE_KEY ? (
          <div>
            <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="light" />
            <p className={helperClass}>Protected by Cloudflare Turnstile.</p>
          </div>
        ) : null}

        <div className="hidden" aria-hidden="true">
          <input
            id="lp_hp_7f3a"
            name="lp_hp_7f3a"
            type="text"
            tabIndex={-1}
            autoComplete="new-password"
            defaultValue=""
          />
        </div>

        <button type="submit" disabled={status === "submitting"} className="btn-primary w-full px-5 py-3.5 text-sm">
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating your participant card...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Create my participant card
            </>
          )}
        </button>

        <div className="flex flex-col items-center gap-2 text-center">
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Free to join · No payment details · Card delivered by email
          </p>
          <p className="text-[11px] leading-relaxed text-muted-foreground/80">
            We use your details only to process your registration, generate your participant card, and send
            Launchpad-related updates.
          </p>
        </div>
      </div>
    </form>
  );
}
