"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Gift, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { siteConfig } from "@/lib/site";

// Edit these values for the next offer. Times are India time.
const CODE = "NEWYEAR50";
const SHOW_FROM = Date.parse("2026-12-20T00:00:00+05:30"); // "coming soon" begins
const START = Date.parse("2026-12-25T00:00:00+05:30"); // offer goes live
const END = Date.parse("2027-01-07T23:59:59+05:30"); // offer ends
const HIDE = END + 7 * 864e5; // "expired" notice stays 7 days
const REPEAT = 6 * 36e5; // popup returns 6 hours after closing
const KEY = `pd-offer:${CODE}:${START}`;

type Phase = "soon" | "live" | "expired";

const COPY = {
  soon: {
    badge: "Coming soon", title: "New Year offer starts 25 December",
    text: "50% off eligible project services, plus a free project consultation.",
    cta: "Remind me on WhatsApp",
    message: `Hi ProjectDuniya, please remind me when the ${CODE} offer starts.`,
    fine: "Valid 25 December 2026 to 7 January 2027 on eligible new orders.", button: "Offer soon",
  },
  live: {
    badge: "Live now", title: "Your New Year offer is live",
    text: "50% off eligible project services, plus a free project consultation.",
    cta: "Claim 50% off on WhatsApp",
    message: `Hi ProjectDuniya, I want to claim 50% off with code ${CODE}. Please share my quote.`,
    fine: "Ends 7 January 2027, 11:59 pm IST. Applies to the final confirmed quote on eligible new orders; scope and availability may affect eligibility.", button: "50% off",
  },
  expired: {
    badge: "Expired", title: "This offer has ended",
    text: "The New Year offer closed on 7 January 2027. You can still ask us for a quote.",
    cta: "Ask for a quote on WhatsApp",
    message: "Hi ProjectDuniya, I would like a quote for my project.",
    fine: `Code ${CODE} is no longer valid.`, button: "Offer ended",
  },
};

const SERVICES = [
  ["Final year projects", "/services/final-year-academic-projects"],
  ["Data and AI", "/services/data-analysis-ai-projects"],
  ["Websites", "/services/website-development-projects"],
  ["Programming", "/services/programming-debugging-projects"],
];

export default function NewYearOffer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [now, setNow] = useState<number | null>(null);
  const [preview, setPreview] = useState<Phase | null>(null);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState("Tap to copy");

  useEffect(() => {
    // Test any stage with ?offer=soon, ?offer=live or ?offer=expired
    const q = new URLSearchParams(window.location.search).get("offer");
    const tick = () => {
      if (q === "soon" || q === "live" || q === "expired") setPreview(q);
      setNow(Date.now());
    };
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

  const active = now !== null && (preview !== null || (now >= SHOW_FROM && now < HIDE));
  const phase: Phase | null = !active ? null : preview ?? (now! < START ? "soon" : now! <= END ? "live" : "expired");

  const show = () => {
    if (!dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    dialog.current.focus();
    setOpen(true);
  };

  const remember = () => {
    if (preview) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ phase, at: Date.now() }));
    } catch {}
  };

  // Open for a new visitor or a new stage; otherwise wait 6 hours after closing.
  useEffect(() => {
    if (!phase || open) return;
    let saved: { phase?: Phase; at?: number } = {};
    try {
      saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    } catch {}
    const seen = !preview && saved.phase === phase;
    if (seen && phase === "expired") return;
    const wait = seen ? (saved.at ?? 0) + REPEAT - Date.now() : 1500;
    const id = setTimeout(show, Math.max(1500, wait));
    return () => clearTimeout(id);
  }, [phase, open, preview]);

  if (!phase) return null;

  const c = COPY[phase];
  const ended = phase === "expired";
  const left = Math.max(0, Math.floor(((phase === "soon" ? START : END) - now!) / 1000));
  const time = [
    ["days", Math.floor(left / 86400)], ["hours", Math.floor(left / 3600) % 24],
    ["min", Math.floor(left / 60) % 60], ["sec", left % 60],
  ] as const;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE);
      setCopied("Copied");
    } catch {
      setCopied("Press and hold to copy");
    }
    setTimeout(() => setCopied("Tap to copy"), 2000);
  };

  return (
    <>
      {!open && (
        <button type="button" onClick={show} aria-haspopup="dialog"
          className={`fixed bottom-24 right-6 z-[60] inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-white shadow-xl ${ended ? "bg-slate-600" : "bg-gradient-to-r from-indigo-600 to-purple-600"}`}>
          <Gift className="h-4 w-4" aria-hidden="true" />
          {c.button}
        </button>
      )}

      <dialog ref={dialog} tabIndex={-1} aria-labelledby="offer-title"
        onClose={() => { remember(); setOpen(false); }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[88dvh] w-[calc(100%-2rem)] max-w-[340px] overflow-y-auto rounded-3xl bg-white p-0 text-center text-slate-900 shadow-2xl outline-none backdrop:bg-slate-950/65 backdrop:backdrop-blur-sm open:grid sm:my-auto sm:w-full sm:max-w-3xl sm:grid-cols-2 sm:rounded-3xl landscape:my-auto landscape:w-full landscape:max-w-3xl landscape:grid-cols-2 landscape:rounded-3xl">

        <div className={`flex flex-col items-center justify-center px-4 py-3.5 text-white sm:px-6 sm:py-8 [@media(max-height:520px)]:py-3 ${ended ? "bg-slate-700" : "bg-gradient-to-br from-indigo-900 via-indigo-600 to-purple-600"}`}>
          <p className={`rounded-full px-4 py-1 text-xs font-bold ${phase === "live" ? "bg-green-200 text-green-950" : "bg-amber-200 text-amber-950"}`}>{c.badge}</p>
          <p className={`mt-3 text-5xl font-extrabold leading-none sm:text-8xl [@media(max-height:520px)]:text-5xl ${ended ? "opacity-50" : ""}`}>
            50%<span className="ml-2 text-2xl text-amber-200">OFF</span>
          </p>
          <h2 id="offer-title" className="mt-3 text-lg font-bold sm:text-2xl [@media(max-height:520px)]:text-lg">{c.title}</h2>
          <p className="mt-2 text-sm leading-6 text-indigo-100 max-sm:portrait:hidden [@media(max-height:700px)]:hidden">{c.text}</p>
        </div>

        <div className="flex flex-col justify-center gap-2.5 border-dashed border-indigo-200 px-4 py-3 sm:px-5 sm:border-l-2 sm:pb-6 sm:pt-14 landscape:border-l-2 [@media(max-height:520px)]:gap-1.5 [@media(max-height:520px)]:pb-2 [@media(max-height:520px)]:pt-12">
          {!ended && (
            <div className="grid grid-cols-4 gap-2" aria-hidden="true">
              {time.map(([label, value]) => (
                <span key={label} className="rounded-xl bg-indigo-50 py-1.5 text-[11px] text-slate-600">
                  <b className="block text-xl tabular-nums text-indigo-900 [@media(max-height:520px)]:text-base">{String(value).padStart(2, "0")}</b>
                  {label}
                </span>
              ))}
            </div>
          )}
          <button type="button" onClick={copy} disabled={ended}
            className="flex items-center justify-between gap-2 rounded-xl border-2 border-dashed border-indigo-300 bg-violet-50 px-4 py-2 disabled:opacity-50">
            <strong className={`text-lg tracking-widest text-indigo-700 ${ended ? "line-through" : ""}`}>{CODE}</strong>
            {!ended && <span className="text-xs text-slate-600">{copied}</span>}
          </button>
          <a href={`${siteConfig.whatsapp}?text=${encodeURIComponent(c.message)}`} target="_blank" rel="noopener noreferrer" onClick={remember}
            className="flex items-center justify-center gap-2 rounded-full bg-green-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-green-800 [@media(max-height:520px)]:py-2">
            <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
            {c.cta}
          </a>
          <nav aria-label="Our services" className="flex flex-wrap justify-center gap-1.5 max-sm:portrait:hidden [@media(max-height:520px)]:hidden">
            {SERVICES.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => dialog.current?.close()}
                className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800 hover:bg-indigo-100">{label}</Link>
            ))}
          </nav>
          <Link href="/pricing" onClick={() => dialog.current?.close()} className="text-sm font-semibold text-indigo-700 underline underline-offset-4">View pricing</Link>
          <p className="text-[11px] leading-4 text-slate-500">{c.fine}</p>
        </div>

        <button type="button" onClick={() => dialog.current?.close()} aria-label="Close offer"
          className="absolute right-3 top-3 rounded-full bg-indigo-50 p-2 text-indigo-800 hover:bg-indigo-100">
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </dialog>
    </>
  );
}
