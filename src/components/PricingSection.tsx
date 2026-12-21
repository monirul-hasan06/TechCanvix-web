"use client";

import React, { useMemo, useState } from "react";
import { Check, Mail } from "lucide-react";
import { OFFICIAL_EMAIL } from "@/data/site";
import {
  PRICE_CATEGORIES,
  allPriceItems,
  formatMoney,
  type PriceItem,
} from "@/data/pricing";

type Currency = "bdt" | "usd";

function priceOf(item: PriceItem, currency: Currency) {
  return currency === "bdt" ? item.bdt : item.usd;
}

function totalLabel(items: PriceItem[], currency: Currency) {
  const once = items.filter((item) => !item.monthly).reduce((sum, item) => sum + priceOf(item, currency), 0);
  const monthly = items.filter((item) => item.monthly).reduce((sum, item) => sum + priceOf(item, currency), 0);
  const parts = [];
  if (once > 0 || monthly === 0) parts.push(formatMoney(once, currency));
  if (monthly > 0) parts.push(formatMoney(monthly, currency, true));
  return parts.join(" + ");
}

function mailtoHref(subject: string, body: string) {
  return `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function PricingSection() {
  const [currency, setCurrency] = useState<Currency>("usd");
  const [selectedNames, setSelectedNames] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const catalog = allPriceItems();
  const selected = useMemo(
    () => selectedNames.map((itemName) => catalog.find((item) => item.name === itemName)).filter((item): item is PriceItem => Boolean(item)),
    [catalog, selectedNames]
  );
  const otherCurrency: Currency = currency === "usd" ? "bdt" : "usd";
  const estimate = totalLabel(selected, currency);
  const estimateAlt = totalLabel(selected, otherCurrency);

  const emailDraft = useMemo(() => {
    const subject = `[TechCanvix] Project inquiry — ${estimate || "No services yet"}`;
    const body = [
      "Hello TechCanvix team,",
      "",
      "Selected services:",
      ...(selected.length
        ? selected.map(
            (item) =>
              `- ${item.name} (${formatMoney(priceOf(item, currency), currency, item.monthly)} / ${formatMoney(priceOf(item, otherCurrency), otherCurrency, item.monthly)})`
          )
        : ["- None yet"]),
      "",
      `Estimated total: ${estimate || "n/a"}${estimateAlt ? ` (${estimateAlt})` : ""}`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${phone || "Not provided"}`,
      "",
      "Project details:",
      message,
    ].join("\n");
    return { subject, body };
  }, [currency, email, estimate, estimateAlt, message, name, otherCurrency, phone, selected]);

  const toggle = (itemName: string) => {
    setSubmitted(false);
    setSelectedNames((current) =>
      current.includes(itemName) ? current.filter((entry) => entry !== itemName) : [...current, itemName]
    );
  };

  const scrollToForm = () => {
    document.getElementById("service-request")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setErrorMsg(null);
    if (selected.length === 0) {
      setErrorMsg("Add at least one service to the quote before sending.");
      return;
    }

    const payload = {
      name,
      email,
      phone: phone || "Not provided",
      _replyto: email,
      _subject: emailDraft.subject,
      _template: "table",
      _captcha: "false",
      "Selected services": selected.map((item) => item.name).join(", "),
      "Estimated total": estimate,
      message,
    };

    setIsSubmitting(true);
    let failed = false;
    const reveal = window.setTimeout(() => {
      if (failed) return;
      setIsSubmitting(false);
      setSubmitted(true);
    }, 900);

    void fetch(`https://formsubmit.co/ajax/${OFFICIAL_EMAIL}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    })
      .then(async (response) => {
        const result = await response.json().catch(() => null);
        const providerMessage = typeof result?.message === "string" ? result.message : "";
        if (!response.ok || result?.success === false || result?.success === "false") {
          failed = true;
          window.clearTimeout(reveal);
          setIsSubmitting(false);
          setSubmitted(false);
          setErrorMsg(
            /activat/i.test(providerMessage)
              ? `FormSubmit sent a one-time activation link to ${OFFICIAL_EMAIL}. Open that email, click Activate Form, then send this inquiry again.`
              : "The form could not send your inquiry automatically. Please use Send via Email App so the same details reach our inbox."
          );
        }
      })
      .catch(() => {
        failed = true;
        window.clearTimeout(reveal);
        setIsSubmitting(false);
        setSubmitted(false);
        setErrorMsg(
          "The form could not send your inquiry automatically. Please use Send via Email App so the same details reach our inbox."
        );
      });
  };

  return (
    <section id="services" className="relative scroll-mt-28 overflow-hidden border-t border-slate-200 py-24 dark:border-white/[0.06] sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-24 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-emerald-500/10 blur-[150px] dark:bg-[#1eff2e]/5" />
      </div>

      <div className={`mx-auto max-w-7xl px-6 lg:px-8 ${selected.length > 0 ? "pb-28" : ""}`}>
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
            Services & Pricing
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Browse, select, and{" "}
            <span className="bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
              request a quote
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Starting prices for students, small businesses, and startups. Extra pages or custom work are quoted separately.
          </p>
          <div className="mt-6 flex flex-col items-center gap-2">
            <div className="inline-flex rounded-full border border-slate-200 bg-white/80 p-1 dark:border-white/10 dark:bg-white/[0.03]">
              {(["usd", "bdt"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={currency === option}
                  onClick={() => setCurrency(option)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    currency === option
                      ? "bg-emerald-500 text-slate-950"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {option === "bdt" ? "৳ BDT" : "$ USD"}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 space-y-14">
          {PRICE_CATEGORIES.map((category) => (
            <div key={category.id} id={category.id} className="scroll-mt-28">
              <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white sm:text-xl">{category.title}</h3>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.items.map((item) => {
                  const isSelected = selectedNames.includes(item.name);
                  return (
                    <article
                      key={item.name}
                      className={`flex flex-col rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300 ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/80 shadow-[0_0_24px_rgba(30,255,46,0.12)] dark:border-[#1eff2e]/70 dark:bg-[#071911]"
                          : "border-slate-200/90 bg-white/85 hover:-translate-y-0.5 hover:border-emerald-400 dark:border-emerald-950/90 dark:bg-[#06130d]/60 dark:hover:border-[#1eff2e]/40"
                      }`}
                    >
                      <p className="text-[11px] font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">Starting from</p>
                      <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        {formatMoney(priceOf(item, currency), currency, item.monthly)}
                      </p>
                      <p className="mt-0.5 text-xs font-normal text-slate-400/60 dark:text-slate-500">
                        {formatMoney(priceOf(item, otherCurrency), otherCurrency, item.monthly)}
                      </p>
                      <h4 className="mt-4 text-base font-bold text-slate-900 dark:text-white">{item.name}</h4>
                      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.detail}</p>
                      <button
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggle(item.name)}
                        className={`mt-5 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                          isSelected
                            ? "bg-emerald-500 text-slate-950"
                            : "border border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-700 dark:border-white/15 dark:text-slate-200 dark:hover:text-[#4dff69]"
                        }`}
                      >
                        {isSelected && <Check className="h-4 w-4" />}
                        {isSelected ? "Selected" : "Add to Quote"}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <form
          id="service-request"
          onSubmit={handleSubmit}
          className="mt-16 scroll-mt-28 rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-[0_0_40px_rgba(5,214,108,0.08)] backdrop-blur-xl dark:border-emerald-950/90 dark:bg-[#06130d]/80 sm:p-8"
        >
          {isSubmitting ? (
            <div className="flex flex-col items-center py-12 text-center">
              <div className="relative h-14 w-14">
                <span className="absolute inset-0 rounded-full border-2 border-emerald-500/20" />
                <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#16db2b]" />
                <span className="absolute inset-[7px] animate-pulse rounded-full bg-emerald-400/25" />
              </div>
              <p className="mt-5 text-lg font-semibold tracking-tight text-slate-900 dark:text-white">Sending your request</p>
              <p className="mt-1 text-sm text-slate-500">This only takes a moment.</p>
            </div>
          ) : submitted ? (
            <div className="py-2 sm:py-4">
              <div className="relative h-14 w-14">
                <span className="absolute inset-0 rounded-full bg-[#1eff2e]/40 motion-reduce:hidden animate-success-ring" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#16db2b] via-[#05c46b] to-[#00938a] text-slate-950 shadow-[0_0_32px_rgba(30,255,46,0.35)] motion-reduce:animate-none animate-success-pop">
                  <Check className="h-7 w-7" strokeWidth={2.75} />
                </div>
              </div>
              <div className="motion-reduce:animate-none animate-success-rise">
              <h3 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Request received</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Thanks{name ? `, ${name}` : ""}. Your inquiry is with the TechCanvix team. We will contact you at{" "}
                <span className="font-semibold text-slate-900 dark:text-white">{email}</span>.
              </p>
              </div>
              <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.06] p-5 motion-reduce:animate-none animate-success-rise-late dark:bg-[#04140c]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-700 dark:text-[#4dff69]">Your quote</p>
                <ul className="mt-3 divide-y divide-emerald-500/15">
                  {selected.map((item) => (
                    <li key={item.name} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                      <span className="text-slate-800 dark:text-slate-100">{item.name}</span>
                      <span className="shrink-0 text-right">
                        <span className="block font-semibold text-slate-900 dark:text-white">
                          {formatMoney(priceOf(item, currency), currency, item.monthly)}
                        </span>
                        <span className="text-[11px] font-normal text-slate-400/70 dark:text-slate-500">
                          {formatMoney(priceOf(item, otherCurrency), otherCurrency, item.monthly)}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-1 flex items-center justify-between gap-4 border-t border-emerald-500/20 pt-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Estimated total</span>
                  <span className="text-right">
                    <span className="block text-2xl font-bold tracking-tight text-slate-900 dark:text-white">{estimate}</span>
                    <span className="text-xs font-normal text-slate-400/70 dark:text-slate-500">{estimateAlt}</span>
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">Project inquiry</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {selected.length === 0
              ? "Add one or more services, then send the quote request."
              : `${selected.length} selected · Estimated total ${estimate} (${estimateAlt}). We email ${OFFICIAL_EMAIL} and then contact you.`}
          </p>

          {selected.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-2">
              {selected.map((item) => (
                <li key={item.name}>
                  <button
                    type="button"
                    onClick={() => toggle(item.name)}
                    className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-[#4dff69]"
                  >
                    {item.name}
                    <span className="ml-1.5" aria-hidden="true">×</span>
                    <span className="sr-only">Remove {item.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}

            <div className="mt-6 space-y-4">
              {errorMsg && (
                <p role="alert" className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300">
                  {errorMsg}
                </p>
              )}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-name" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">Full name *</label>
                  <input id="quote-name" required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white" />
                </div>
                <div>
                  <label htmlFor="quote-email" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">Email address *</label>
                  <input id="quote-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@email.com" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white" />
                </div>
              </div>
              <div>
                <label htmlFor="quote-phone" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">Phone / WhatsApp</label>
                <input id="quote-phone" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Optional" className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white" />
              </div>
              <div>
                <label htmlFor="quote-message" className="mb-1.5 block text-xs font-medium text-slate-700 dark:text-slate-300">Project details *</label>
                <textarea id="quote-message" required rows={4} value={message} onChange={(event) => setMessage(event.target.value)} placeholder="What you need, and when you want it." className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-slate-800 dark:bg-slate-950/80 dark:text-white" />
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="submit" disabled={isSubmitting} className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] px-6 py-3.5 text-sm font-semibold text-slate-950 disabled:opacity-70">
                  Send inquiry
                </button>
                <a href={mailtoHref(emailDraft.subject, emailDraft.body)} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-5 py-3.5 text-sm font-semibold text-slate-700 hover:border-emerald-500 dark:border-white/10 dark:text-slate-200">
                  <Mail className="h-4 w-4" />
                  Send via Email App
                </a>
              </div>
            </div>
            </>
          )}
        </form>
      </div>

      {selected.length > 0 && !submitted && !isSubmitting && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 px-4 py-3 backdrop-blur-xl dark:border-white/10 dark:bg-[#040711]/90">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{selected.length} selected</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Estimated total {estimate}{" "}
                <span className="text-[11px] font-normal text-slate-400/60 dark:text-slate-500">({estimateAlt})</span>
              </p>
            </div>
            <button type="button" onClick={scrollToForm} className="rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950">
              Request Quote
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
