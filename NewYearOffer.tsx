"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Gift, X, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const STORAGE_KEY = "projectduniya-newyear-2027-last-closed-v2";
const SIX_HOURS = 6 * 60 * 60 * 1000;

// Campaign runs from 1–7 January 2027 (local visitor time).
// In `npm run dev`, keep it visible so the popup can be tested before launch.
function isCampaignActive() {
  if (process.env.NODE_ENV !== "production") return true;
  const now = new Date();
  const start = new Date(2027, 0, 1, 0, 0, 0, 0);
  const end = new Date(2027, 0, 8, 0, 0, 0, 0);
  return now >= start && now < end;
}

export default function NewYearOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleNextPopup = useCallback((closedAt: number) => {
    clearTimer();
    const remaining = Math.max(0, closedAt + SIX_HOURS - Date.now());
    timerRef.current = setTimeout(() => {
      if (isCampaignActive()) setIsOpen(true);
    }, remaining);
  }, [clearTimer]);

  useEffect(() => {
    const active = isCampaignActive();
    setIsActive(active);
    if (!active) return;

    try {
      const lastClosed = Number(window.localStorage.getItem(STORAGE_KEY) || 0);
      if (!lastClosed || Date.now() - lastClosed >= SIX_HOURS) {
        setIsOpen(true);
      } else {
        scheduleNextPopup(lastClosed);
      }
    } catch {
      // If storage is unavailable, still show the first-visit offer.
      setIsOpen(true);
    }

    return clearTimer;
  }, [clearTimer, scheduleNextPopup]);

  const closePopup = () => {
    setIsOpen(false);
    const closedAt = Date.now();
    try {
      window.localStorage.setItem(STORAGE_KEY, String(closedAt));
    } catch {
      // The manual Offer button remains available if storage is blocked.
    }
    scheduleNextPopup(closedAt);
  };

  const reopenPopup = () => {
    clearTimer();
    setIsOpen(true);
  };

  if (!isActive) return null;

  const whatsappHref = `${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hi ProjectDuniya! I want to claim the NEWYEAR30 offer for 30% off eligible project services. Please share the discounted quote."
  )}`;

  return (
    <>
      <button
        type="button"
        onClick={reopenPopup}
        aria-label="Open New Year offer"
        className="fixed bottom-24 right-6 z-[60] inline-flex items-center gap-2 rounded-full bg-[#f59e0b] px-5 py-3 text-sm font-bold text-slate-950 shadow-xl transition hover:-translate-y-1 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
      >
        <Gift className="h-4 w-4" aria-hidden="true" />
        Offer
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-2 backdrop-blur-sm sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePopup();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-year-offer-title"
            aria-describedby="new-year-offer-description"
            className="relative my-auto max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-amber-300/40 bg-slate-950 text-white shadow-2xl sm:max-h-[calc(100dvh-2rem)] sm:rounded-3xl"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-700/60 via-slate-950 to-slate-950" aria-hidden="true" />
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close offer"
              className="sticky right-3 top-3 z-20 float-right mr-3 mt-3 rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:absolute sm:right-4 sm:top-4 sm:mr-0 sm:mt-0"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative clear-both px-4 pb-5 pt-2 text-center [overflow-wrap:anywhere] sm:px-8 sm:pb-7 sm:pt-9 md:px-10">
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20 sm:mb-4 sm:h-14 sm:w-14 sm:rounded-2xl">
                <Gift className="h-7 w-7" aria-hidden="true" />
              </div>
              <p className="mb-2 inline-flex max-w-full items-center justify-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-300/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-amber-200 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                New Year Special · 1–7 January
              </p>
              <h2 id="new-year-offer-title" className="mt-2 text-[clamp(1.55rem,6vw,2.5rem)] font-extrabold leading-[1.12] sm:mt-3">
                Make 2027 Your <span className="text-amber-300">Breakthrough Year!</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6" id="new-year-offer-description">
                Get a fresh start on your academic or technical project with a special New Year discount.
              </p>

              <div className="my-4 rounded-xl border border-amber-300/40 bg-white/[0.06] px-3 py-4 sm:my-6 sm:rounded-2xl sm:px-5 sm:py-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Enjoy</p>
                <p className="mt-1 text-[clamp(3rem,13vw,4.5rem)] font-black leading-none tracking-tight text-amber-300">30% OFF</p>
                <p className="mt-2 text-sm font-medium text-white">eligible project services</p>
                <p className="mt-1 text-xs text-slate-300">＋ Free project consultation</p>
              </div>

              <div className="mb-4 sm:mb-5">
                <p className="text-xs text-slate-300">Use this offer code when requesting your quote</p>
                <div className="mx-auto mt-2 inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-dashed border-amber-300/70 bg-amber-300/10 px-4 py-3 sm:gap-3 sm:px-5">
                  <span className="break-all text-base font-extrabold tracking-[0.12em] text-amber-200 sm:text-xl sm:tracking-[0.16em]">NEWYEAR30</span>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-amber-400 px-4 py-3 text-sm font-bold leading-tight text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:bg-amber-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:px-6 sm:py-3.5 sm:text-base"
              >
                Claim Your New Year Offer
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-[10px] leading-4 text-slate-400 sm:mt-4 sm:text-[11px] sm:leading-5">
                Valid 1–7 January 2027 on eligible new orders. Discount applies to the final confirmed quote; project scope and availability may affect eligibility.
              </p>
              <Link href="/pricing" onClick={closePopup} className="mt-2 inline-block py-1 text-xs font-semibold text-amber-200 underline underline-offset-4 hover:text-white sm:mt-3">
                View pricing and services
              </Link>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
