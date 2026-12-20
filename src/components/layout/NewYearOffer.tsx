
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Gift, X, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const STORAGE_KEY = "projectduniya-newyear-2027-last-closed-v3";
const SIX_HOURS = 6 * 60 * 60 * 1000;

// Promotion: 20 December 2026 – 7 January 2027.
// Discount redemption: 25 December 2026 – 7 January 2027.
function isCampaignActive() {
  const now = new Date();
  const start = new Date(2026, 11, 20, 0, 0, 0, 0);
  const end = new Date(2027, 0, 8, 0, 0, 0, 0);

  return now >= start && now < end;
}

function isOfferLive() {
  const now = new Date();
  const start = new Date(2026, 11, 25, 0, 0, 0, 0);
  const end = new Date(2027, 0, 8, 0, 0, 0, 0);

  return now >= start && now < end;
}

export default function NewYearOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [offerLive, setOfferLive] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleNextPopup = useCallback(
    (closedAt: number) => {
      clearTimer();

      const remaining = Math.max(
        0,
        closedAt + SIX_HOURS - Date.now()
      );

      timerRef.current = setTimeout(() => {
        if (isCampaignActive()) {
          setOfferLive(isOfferLive());
          setIsOpen(true);
        }
      }, remaining);
    },
    [clearTimer]
  );

  useEffect(() => {
    const active = isCampaignActive();

    setIsActive(active);
    setOfferLive(isOfferLive());

    if (!active) return;

    try {
      const lastClosed = Number(
        window.localStorage.getItem(STORAGE_KEY) || 0
      );

      if (!lastClosed || Date.now() - lastClosed >= SIX_HOURS) {
        setIsOpen(true);
      } else {
        scheduleNextPopup(lastClosed);
      }
    } catch {
      setIsOpen(true);
    }

    return clearTimer;
  }, [clearTimer, scheduleNextPopup]);

  const closePopup = () => {
    setIsOpen(false);

    const closedAt = Date.now();

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        String(closedAt)
      );
    } catch {
      // Manual Offer button remains available.
    }

    scheduleNextPopup(closedAt);
  };

  const reopenPopup = () => {
    clearTimer();
    setOfferLive(isOfferLive());
    setIsOpen(true);
  };

  if (!isActive) return null;

  const whatsappMessage = offerLive
    ? "Hi ProjectDuniya! I want to claim the NEWYEAR50 offer for 50% off eligible project services. Please share the discounted quote."
    : "Hi ProjectDuniya! I am interested in your upcoming New Year offer of 50% OFF starting 25 December 2026. Please notify me when it goes live.";

  const whatsappHref = `${siteConfig.whatsapp}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <>
      {/* Floating Offer Button */}
      <button
        type="button"
        onClick={reopenPopup}
        aria-label="Open New Year offer"
        className="fixed bottom-24 right-6 z-[60] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-500/25 transition hover:-translate-y-1 hover:from-indigo-700 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
      >
        <Gift className="h-4 w-4" aria-hidden="true" />
        Offer
      </button>

      {/* Offer Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/55 p-2 backdrop-blur-sm sm:p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closePopup();
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="new-year-offer-title"
            aria-describedby="new-year-offer-description"
            className="relative my-auto max-h-[calc(100dvh-1rem)] w-full max-w-3xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-indigo-200 bg-white text-slate-900 shadow-2xl sm:max-h-[calc(100dvh-1.5rem)] sm:overflow-y-auto sm:rounded-3xl [@media(min-width:700px)_and_(max-height:900px)]:overflow-y-hidden"
          >
            {/* Background */}
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-100 via-white to-white"
              aria-hidden="true"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close offer"
              className="absolute right-3 top-3 z-20 rounded-full bg-indigo-50 p-2 text-indigo-700 transition hover:bg-indigo-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 sm:right-4 sm:top-4"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative px-4 pb-4 pt-5 text-center [overflow-wrap:anywhere] sm:px-8 sm:pb-5 sm:pt-6 md:px-10 [@media(min-width:700px)_and_(max-height:900px)]:px-8 [@media(min-width:700px)_and_(max-height:900px)]:pb-3 [@media(min-width:700px)_and_(max-height:900px)]:pt-4">

              {/* Gift Icon */}
              <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25 sm:mb-3 sm:h-12 sm:w-12 sm:rounded-2xl [@media(min-width:700px)_and_(max-height:900px)]:mb-2 [@media(min-width:700px)_and_(max-height:900px)]:h-9 [@media(min-width:700px)_and_(max-height:900px)]:w-9">
                <Gift className="h-7 w-7" aria-hidden="true" />
              </div>

              {/* Campaign Badge */}
              <p className="mb-2 inline-flex max-w-full items-center justify-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-indigo-700 sm:gap-2 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {offerLive
                  ? "New Year Special · Offer Live"
                  : "New Year Special · Starts 25 December"}
              </p>

              {/* Heading */}
              <h2
                id="new-year-offer-title"
                className="mt-2 text-[clamp(1.55rem,5vw,2.35rem)] font-extrabold leading-[1.08] sm:mt-2 [@media(min-width:700px)_and_(max-height:900px)]:text-[2rem]"
              >
                {offerLive ? "Make 2027 Your " : "Something Special Is "}
                <span className="text-purple-700">
                  {offerLive ? "Breakthrough Year!" : "Coming Soon!"}
                </span>
              </h2>

              {/* Description */}
              <p
                id="new-year-offer-description"
                className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-600 sm:text-sm sm:leading-5 [@media(min-width:700px)_and_(max-height:900px)]:mt-1"
              >
                {offerLive
                  ? "Get a fresh start on your academic or technical project with an exclusive New Year discount."
                  : "Get ready for an exciting New Year! Enjoy an exclusive 50% discount on eligible academic and technical project services starting 25 December."}
              </p>

              {/* Discount Card */}
              <div className="my-3 rounded-xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 px-3 py-3 sm:my-4 sm:rounded-2xl sm:px-5 sm:py-4 [@media(min-width:700px)_and_(max-height:900px)]:my-3 [@media(min-width:700px)_and_(max-height:900px)]:py-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-700">
                  {offerLive ? "Enjoy" : "Coming Soon"}
                </p>

                <p className="mt-1 text-[clamp(2.8rem,10vw,4rem)] font-black leading-none tracking-tight text-purple-700 [@media(min-width:700px)_and_(max-height:900px)]:text-[3.25rem]">
                  50% OFF
                </p>

                <p className="mt-1 text-sm font-medium text-slate-900 [@media(min-width:700px)_and_(max-height:900px)]:text-xs">
                  eligible project services
                </p>

                <p className="mt-1 text-xs text-slate-600 [@media(min-width:700px)_and_(max-height:900px)]:text-[11px]">
                  ＋ Free project consultation
                </p>
              </div>

              {/* Coupon Code */}
              <div className="mb-3 sm:mb-4 [@media(min-width:700px)_and_(max-height:900px)]:mb-2">
                <p className="text-xs text-slate-600">
                  {offerLive
                    ? "Use this offer code when requesting your quote"
                    : "Remember your exclusive New Year offer code"}
                </p>

                <div className="mx-auto mt-1 inline-flex max-w-full items-center justify-center gap-2 rounded-xl border border-dashed border-indigo-300 bg-white px-4 py-2 sm:gap-3 sm:px-5 [@media(min-width:700px)_and_(max-height:900px)]:py-1.5">
                  <span className="break-all text-base font-extrabold tracking-[0.12em] text-indigo-700 sm:text-xl sm:tracking-[0.16em]">
                    NEWYEAR50
                  </span>
                </div>
              </div>

              {/* Claim Offer Button */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-sm font-bold leading-tight text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:from-indigo-700 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500 sm:px-6 sm:py-3 sm:text-base [@media(min-width:700px)_and_(max-height:900px)]:min-h-10 [@media(min-width:700px)_and_(max-height:900px)]:py-2"
              >
                {offerLive
                  ? "Claim Your New Year Offer"
                  : "Notify Me When It Starts"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Validity */}
              <p className="mt-2 text-[10px] leading-4 text-slate-500 sm:mt-3 sm:text-[11px] sm:leading-4 [@media(min-width:700px)_and_(max-height:900px)]:mt-1 [@media(min-width:700px)_and_(max-height:900px)]:text-[10px] [@media(min-width:700px)_and_(max-height:900px)]:leading-3">
                {offerLive
                  ? "Valid 25 December 2026 – 7 January 2027 on eligible new orders. Discount applies to the final confirmed quote; project scope and availability may affect eligibility."
                  : "Coming 25 December 2026. Offer valid until 7 January 2027 on eligible new orders."}
              </p>

              {/* Pricing Link */}
              <Link
                href="/pricing"
                onClick={closePopup}
                className="mt-1 inline-block py-1 text-xs font-semibold text-indigo-700 underline underline-offset-4 hover:text-purple-800 sm:mt-2 [@media(min-width:700px)_and_(max-height:900px)]:mt-0"
              >
                View pricing and services
              </Link>

            </div>
          </section>
        </div>
      )}
    </>
  );
}
