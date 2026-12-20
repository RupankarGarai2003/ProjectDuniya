
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Gift, X, Sparkles, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/site";

const STORAGE_KEY = "projectduniya-newyear-2027-last-closed-v3";
const SIX_HOURS = 6 * 60 * 60 * 1000;

// Campaign promotion: 20 December 2026 – 7 January 2027.
// Offer redemption: 25 December 2026 – 7 January 2027.
function isCampaignActive() {
  const now = new Date();

  const start = new Date(2026, 11, 20, 0, 0, 0);
  const end = new Date(2027, 0, 8, 0, 0, 0);

  return now >= start && now < end;
}

function isOfferLive() {
  const now = new Date();

  const start = new Date(2026, 11, 25, 0, 0, 0);
  const end = new Date(2027, 0, 8, 0, 0, 0);

  return now >= start && now < end;
}

export default function NewYearOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [offerLive, setOfferLive] = useState(false);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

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

      if (
        !lastClosed ||
        Date.now() - lastClosed >= SIX_HOURS
      ) {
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
      // Offer button remains available.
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
        className="fixed bottom-24 right-6 z-[60] inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-500/30 transition hover:-translate-y-1 hover:from-indigo-700 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
      >
        <Gift className="h-4 w-4" aria-hidden="true" />
        Offer
      </button>

      {/* New Year Popup */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/65 p-3 backdrop-blur-md sm:p-5"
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
            className="relative my-auto max-h-[calc(100dvh-1rem)] w-full max-w-2xl overflow-x-hidden overflow-y-auto overscroll-contain rounded-[28px] border border-white/80 bg-white text-slate-900 shadow-[0_30px_100px_-25px_rgba(30,27,75,0.55)] ring-1 ring-indigo-200/70 sm:max-h-[calc(100dvh-1.5rem)] sm:rounded-[32px]"
          >
            {/* Premium Background */}
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(129,140,248,0.18),transparent_55%),linear-gradient(145deg,#ffffff_0%,#fafaff_55%,#f5f3ff_100%)]"
              aria-hidden="true"
            />

            {/* Gradient Top Border */}
            <div
              className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500"
              aria-hidden="true"
            />

            {/* Close Button */}
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close offer"
              className="absolute right-4 top-4 z-20 rounded-full border border-indigo-100 bg-white/90 p-2.5 text-slate-500 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative px-5 pb-6 pt-8 text-center [overflow-wrap:anywhere] sm:px-9 sm:pb-8 sm:pt-9">

              {/* Gift Icon */}
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 text-white shadow-lg shadow-indigo-500/30 ring-4 ring-indigo-100">
                <Gift className="h-7 w-7" aria-hidden="true" />
              </div>

              {/* Campaign Badge */}
              <p className="mb-3 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-indigo-200 bg-white/90 px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-indigo-700 shadow-sm sm:text-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />

                {offerLive
                  ? "NEW YEAR SPECIAL · OFFER LIVE"
                  : "NEW YEAR SPECIAL · STARTS 25 DECEMBER"}
              </p>

              {/* Main Heading */}
              <h2
                id="new-year-offer-title"
                className="mt-3 text-[clamp(1.8rem,5vw,2.8rem)] font-extrabold leading-[1.08] tracking-tight text-slate-950"
              >
                {offerLive
                  ? "Make 2027 Your "
                  : "Something Special Is "}

                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 bg-clip-text text-transparent">
                  {offerLive
                    ? "Breakthrough Year!"
                    : "Coming Soon!"}
                </span>
              </h2>

              {/* Description */}
              <p
                id="new-year-offer-description"
                className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base"
              >
                {offerLive
                  ? "Get a fresh start on your academic or technical project with an exclusive New Year discount."
                  : "Get ready for an exciting New Year celebration! Enjoy an exclusive discount on eligible academic and technical project services."}
              </p>

              {/* Discount Card */}
              <div className="relative my-6 overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-violet-50 px-5 py-6 shadow-inner sm:px-8">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.28em] text-indigo-700">
                  {offerLive
                    ? "Exclusive New Year Benefit"
                    : "Your New Year Reward"}
                </p>

                <p className="mt-2 bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 bg-clip-text text-[clamp(3.5rem,11vw,5.5rem)] font-black leading-none tracking-[-0.06em] text-transparent">
                  50% OFF
                </p>

                <p className="mt-2 text-base font-bold text-slate-900">
                  eligible project services
                </p>

                <p className="mt-1 text-sm text-slate-600">
                  ＋ Free project consultation
                </p>
              </div>

              {/* Coupon Code */}
              <div className="mb-5">
                <p className="text-xs font-medium text-slate-500">
                  {offerLive
                    ? "Use this offer code when requesting your quote"
                    : "Remember this exclusive New Year offer code"}
                </p>

                <div className="mx-auto mt-2 inline-flex max-w-full items-center justify-center gap-3 rounded-xl border border-dashed border-indigo-300 bg-white px-5 py-3 shadow-sm">
                  <span className="break-all text-xl font-extrabold tracking-[0.16em] text-indigo-700">
                    NEWYEAR50
                  </span>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-indigo-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-indigo-500/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-500"
              >
                {offerLive
                  ? "Claim Your New Year Offer"
                  : "Notify Me When It Starts"}

                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Validity */}
              <p className="mx-auto mt-4 max-w-xl text-[11px] leading-5 text-slate-500">
                {offerLive
                  ? "Valid 25 December 2026 – 7 January 2027 on eligible new orders. Discount applies to the final confirmed quote; project scope and availability may affect eligibility."
                  : "Coming 25 December 2026. Offer valid until 7 January 2027 on eligible new orders. Save your code and get ready!"}
              </p>

              {/* Pricing Link */}
              <Link
                href="/pricing"
                onClick={closePopup}
                className="mt-3 inline-block text-xs font-bold text-indigo-700 underline decoration-indigo-300 underline-offset-4 transition hover:text-purple-700"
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
