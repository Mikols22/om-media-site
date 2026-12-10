"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import {
  PROMO_FINE_PRINT,
  type PromoPercent,
  SMS_CONSENT_TEXT,
} from "@/content/promo";
import { validatePromoClaimFields } from "@/lib/validation";
import {
  FORM_SUBMITTED_KEY,
  PROMO_SEEN_KEY,
  getFlag,
  markFormSubmitted,
  setFlag,
} from "@/lib/visitorFlags";
import type { PromoClaimResult } from "@/types/submissions";

// Homepage-only first-visit promo. Opens after 10s or 40% scroll, once per
// visitor, and never for someone who has already submitted a form. The
// outcome comes from /api/promo/draw — the card picked is cosmetic.

const OPEN_DELAY_MS = 10_000;
const OPEN_SCROLL_FRACTION = 0.4;
const CARD_COUNT = 3;
const EASE = [0.22, 1, 0.36, 1] as const;

type Phase = "pick" | "drawing" | "flipping" | "form" | "claimed";

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

function useFirstVisitTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (getFlag(PROMO_SEEN_KEY) || getFlag(FORM_SUBMITTED_KEY)) return;

    let fired = false;
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    const trigger = () => {
      if (fired) return;
      fired = true;
      cleanup();
      // Re-check: a form on the page may have been submitted meanwhile.
      if (getFlag(FORM_SUBMITTED_KEY)) return;
      setFlag(PROMO_SEEN_KEY);
      setIsOpen(true);
    };
    function onScroll() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0 && window.scrollY / scrollable >= OPEN_SCROLL_FRACTION) trigger();
    }

    const timer = window.setTimeout(trigger, OPEN_DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, []);

  return [isOpen, () => setIsOpen(false)] as const;
}

function ConsentText() {
  // Renders SMS_CONSENT_TEXT verbatim, with its two policy names linked.
  const [before, rest = ""] = SMS_CONSENT_TEXT.split("Privacy Policy");
  const [middle, after] = rest.split("Terms");
  const linkClass = "underline underline-offset-2 hover:text-white";
  return (
    <>
      {before}
      <a href="/privacy" target="_blank" rel="noopener noreferrer" className={linkClass}>
        Privacy Policy
      </a>
      {middle}
      <a href="/terms" target="_blank" rel="noopener noreferrer" className={linkClass}>
        Terms
      </a>
      {after}
    </>
  );
}

function Card({
  index,
  percent,
  isPicked,
  isDisabled,
  isDimmed,
  reduceMotion,
  onPick,
  onRevealed,
}: {
  index: number;
  percent: PromoPercent | null;
  isPicked: boolean;
  isDisabled: boolean;
  isDimmed: boolean;
  reduceMotion: boolean;
  onPick: () => void;
  onRevealed: () => void;
}) {
  const isFaceUp = isPicked && percent !== null;
  const face = "absolute inset-0 flex flex-col items-center justify-center rounded-xl [backface-visibility:hidden]";

  return (
    <motion.button
      type="button"
      onClick={onPick}
      disabled={isDisabled}
      aria-label={isFaceUp ? `${percent}% off` : `Pick card ${index + 1}`}
      animate={{ opacity: isDimmed ? 0.25 : 1, y: isPicked && !reduceMotion ? -8 : 0 }}
      whileHover={isDisabled || reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.3, ease: EASE }}
      className="aspect-[3/4] w-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-default"
      style={{ perspective: 1000 }}
    >
      <motion.div
        className="relative h-full w-full [transform-style:preserve-3d]"
        initial={false}
        animate={reduceMotion ? {} : { rotateY: isFaceUp ? 180 : 0 }}
        transition={{ duration: 0.8, ease: EASE }}
        onAnimationComplete={() => {
          if (isFaceUp && !reduceMotion) onRevealed();
        }}
      >
        {/* Back */}
        <motion.div
          className={`${face} border border-white/15 bg-zinc-950`}
          animate={reduceMotion ? { opacity: isFaceUp ? 0 : 1 } : {}}
          transition={{ duration: 0.3 }}
          onAnimationComplete={() => {
            if (isFaceUp && reduceMotion) onRevealed();
          }}
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,255,255,0.035) 0 1px, transparent 1px 12px)",
          }}
        >
          <span className="absolute inset-2 rounded-lg border border-white/10" />
          <span className="text-lg font-bold tracking-[0.3em] text-white sm:text-xl">OM</span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-500">Media</span>
        </motion.div>

        {/* Front */}
        <motion.div
          className={`${face} bg-white px-2 text-black`}
          style={reduceMotion ? undefined : { transform: "rotateY(180deg)" }}
          initial={false}
          animate={reduceMotion ? { opacity: isFaceUp ? 1 : 0 } : {}}
          transition={{ duration: 0.3 }}
        >
          {percent !== null && isPicked && (
            <>
              <span className="text-4xl font-bold tracking-tighter sm:text-5xl">{percent}%</span>
              <span className="mt-1 text-xs font-bold uppercase tracking-[0.2em]">Off</span>
            </>
          )}
        </motion.div>
      </motion.div>
    </motion.button>
  );
}

export default function PromoPopup() {
  const [isOpen, close] = useFirstVisitTrigger();

  return (
    <AnimatePresence>
      {isOpen && <PromoDialog onClose={close} />}
    </AnimatePresence>
  );
}

function PromoDialog({ onClose }: { onClose: () => void }) {
  const lenis = useLenis();
  const reduceMotion = useReducedMotion() ?? false;
  const panelRef = useRef<HTMLDivElement>(null);

  const [phase, setPhase] = useState<Phase>("pick");
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [percent, setPercent] = useState<PromoPercent | null>(null);
  const [drawError, setDrawError] = useState<string | null>(null);

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [smsConsent, setSmsConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<PromoClaimResult | null>(null);
  const [copied, setCopied] = useState(false);

  // Scroll lock: Lenis (desktop) must be stopped, not just overflow-hidden;
  // the overflow lock covers touch devices, where Lenis isn't mounted.
  useEffect(() => {
    lenis?.stop();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.body.style.overflow = previousOverflow;
    };
  }, [lenis]);

  // Focus into the dialog on open, back to wherever it was on close.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function trapFocus(event: React.KeyboardEvent) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusable = panelRef.current.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  async function pick(index: number) {
    if (phase !== "pick") return;
    setPickedIndex(index);
    setPhase("drawing");
    setDrawError(null);
    try {
      const response = await fetch("/api/promo/draw", { method: "POST" });
      const data = (await response.json().catch(() => ({}))) as {
        percent?: PromoPercent;
        error?: string;
      };
      if (!response.ok || !data.percent) throw new Error(data.error ?? "Something went wrong.");
      setPercent(data.percent);
      setPhase("flipping");
    } catch (error) {
      setDrawError(error instanceof Error ? error.message : "Something went wrong.");
      setPickedIndex(null);
      setPhase("pick");
    }
  }

  async function claim(event: FormEvent) {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const error = validatePromoClaimFields({
      email: trimmedEmail,
      phone: trimmedPhone,
      smsConsent,
    });
    if (error) {
      setFormError(error);
      return;
    }

    setFormError(null);
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/promo/claim", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          ...(trimmedPhone && { phone: trimmedPhone }),
          smsConsent,
          smsConsentText: smsConsent ? SMS_CONSENT_TEXT : null,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as Partial<PromoClaimResult> & {
        error?: string;
      };
      if (!response.ok || !data.code || !data.expiresAt) {
        throw new Error(data.error ?? "Something went wrong. Please try again.");
      }
      setResult(data as PromoClaimResult);
      markFormSubmitted();
      setPhase("claimed");
    } catch (claimError) {
      setFormError(
        claimError instanceof Error ? claimError.message : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyCode() {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.code);
      setCopied(true);
    } catch {
      // Clipboard blocked — the code is still on screen to copy by hand.
    }
  }

  const inputClass =
    "w-full border-b border-neutral-700 bg-transparent py-3 text-white outline-none transition-colors duration-300 placeholder:text-neutral-600 focus:border-white";
  const fade = {
    initial: { opacity: 0, y: reduceMotion ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, ease: EASE },
  };
  const isRevealed = phase === "form" || phase === "claimed";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="promo-title"
        tabIndex={-1}
        onKeyDown={trapFocus}
        data-lenis-prevent
        initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-black p-6 outline-none sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-white/60 transition-colors duration-200 hover:text-white"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {phase === "claimed" && result ? (
          <motion.div {...fade} className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Your code</p>
            <h2 id="promo-title" className="sr-only">Your promo code</h2>
            <p className="mt-4 font-mono text-3xl font-bold tracking-widest text-white sm:text-4xl">
              {result.code}
            </p>
            <button
              type="button"
              onClick={copyCode}
              className="mt-4 rounded-full border border-white/30 px-5 py-2 text-sm font-medium text-white transition-colors duration-300 hover:border-white"
            >
              {copied ? "Copied" : "Copy code"}
            </button>
            <p className="mt-6 text-neutral-400">
              {result.percent}% off your first photo shoot. Expires{" "}
              {new Date(result.expiresAt).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
              .
            </p>
            <p className="mt-2 text-sm text-neutral-500">
              {result.emailSent
                ? `We've also emailed it to ${email.trim()}.`
                : "Copy it or take a screenshot to keep it handy."}
            </p>
            <Link
              href="/book"
              onClick={onClose}
              className="mt-8 inline-block bg-white px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
            >
              Book a Shoot
            </Link>
            <p className="mt-8 text-xs leading-relaxed text-neutral-600">{PROMO_FINE_PRINT}</p>
          </motion.div>
        ) : (
          <>
            <div className="pr-8">
              <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
                {isRevealed ? "You're in" : "A welcome offer"}
              </p>
              <h2
                id="promo-title"
                className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
                aria-live="polite"
              >
                {isRevealed && percent ? `You got ${percent}% off.` : "Pick a card."}
              </h2>
              <p className="mt-3 text-neutral-400">
                {isRevealed
                  ? "Enter your email and we'll send your code."
                  : "One of these is hiding up to 25% off your first photo shoot with us."}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
              {Array.from({ length: CARD_COUNT }, (_, index) => (
                <Card
                  key={index}
                  index={index}
                  percent={percent}
                  isPicked={pickedIndex === index}
                  isDisabled={phase !== "pick"}
                  isDimmed={pickedIndex !== null && pickedIndex !== index}
                  reduceMotion={reduceMotion}
                  onPick={() => pick(index)}
                  onRevealed={() => setPhase((current) => (current === "flipping" ? "form" : current))}
                />
              ))}
            </div>

            {drawError && (
              <p role="alert" className="mt-6 text-sm text-red-400">
                {drawError} Pick a card to try again.
              </p>
            )}

            {phase === "form" && (
              <motion.form {...fade} onSubmit={claim} noValidate className="mt-8">
                <label className="block">
                  <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">Email</span>
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </label>

                <label className="mt-6 block">
                  <span className="text-xs uppercase tracking-[0.2em] text-neutral-500">
                    Phone <span className="normal-case tracking-normal text-neutral-600">(optional)</span>
                  </span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="(555) 555-5555"
                    className={inputClass}
                  />
                </label>

                <label className="mt-6 flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={smsConsent}
                    onChange={(event) => setSmsConsent(event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-white"
                  />
                  <span className="text-xs leading-relaxed text-neutral-500">
                    <ConsentText />
                  </span>
                </label>

                {formError && (
                  <p role="alert" className="mt-6 text-sm text-red-400">
                    {formError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 w-full bg-white px-9 py-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting ? "Claiming…" : "Claim my code"}
                </button>

                <p className="mt-6 text-xs leading-relaxed text-neutral-600">{PROMO_FINE_PRINT}</p>
              </motion.form>
            )}
          </>
        )}
      </motion.div>
    </motion.div>
  );
}
