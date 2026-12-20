"use client";

import React, { useEffect, useState } from "react";
import { getAllServices } from "@/data/services";
import { OFFICIAL_EMAIL } from "@/data/site";
import {
  Send,
  CheckCircle2,
  Sparkles,
  Mail,
  Shield,
  ExternalLink,
  Loader2,
} from "lucide-react";

const SERVICE_OPTIONS = getAllServices().map((service) => service.title);

export default function ConsultationSection() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("service");
    if (requested && SERVICE_OPTIONS.includes(requested)) {
      setSelectedService(requested);
    }
  }, []);

  const buildMailtoLink = () => {
    const subject = encodeURIComponent(
      `[Tech Canvix Consultation] ${selectedService} - ${formData.name || "New Inquiry"}`
    );
    const body = encodeURIComponent(
      `Hello Tech Canvix Team,\n\nI would like to book a consultation.\n\nName: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || "N/A"}\nService Needed: ${selectedService}\n\nProject Details:\n${formData.message || "Looking forward to discussing our project."}\n`
    );
    return `mailto:${OFFICIAL_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          service: selectedService,
          message: formData.message,
        }),
      });

      if (!response.ok) {
        throw new Error("Could not dispatch automatic notification.");
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Automatic notification failed. Use the direct email button below to send your request manually."
      );
      setSubmitted(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="consultation"
      className="relative scroll-mt-28 py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[850px] rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/10 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Pitch & Direct Reachout Channels */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Let&apos;s Build Together
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Book Your Strategy{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-300 dark:to-indigo-400 bg-clip-text text-transparent">
                Consultation
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Reach out to{" "}
              <span className="font-semibold text-slate-900 dark:text-white">
                Tech Canvix
              </span>
              . Every inquiry submitted here automatically notifies our team at{" "}
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="font-semibold text-cyan-700 dark:text-cyan-300 underline decoration-cyan-500/40 hover:text-cyan-600 dark:hover:text-cyan-200 break-all"
              >
                {OFFICIAL_EMAIL}
              </a>{" "}
              so we can respond with an actionable roadmap within 24 hours.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-200 dark:border-white/10 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Direct Gmail Notification
                  </h4>
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="mt-0.5 block text-xs text-cyan-700 dark:text-cyan-300 hover:underline break-all"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <svg
                    className="h-5 w-5 fill-current"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Official Facebook Page
                  </h4>
                  <a
                    href="https://web.facebook.com/techcanvix"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-xs text-blue-600 dark:text-blue-300 hover:underline"
                  >
                    <span>web.facebook.com/techcanvix</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                    Free 30-Minute Architecture & Growth Audit
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    100% NDA protected • Clear timeline & transparent quote.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/70 p-8 sm:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.12)]">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-500/40 bg-cyan-500/15 text-cyan-600 dark:text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">
                    Notification Dispatched to Tech Canvix!
                  </h3>
                  <p className="mt-2 mx-auto max-w-md text-sm text-slate-600 dark:text-slate-300">
                    Thank you,{" "}
                    <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                      {formData.name || "Partner"}
                    </span>
                    . Your request for{" "}
                    <span className="font-semibold text-slate-900 dark:text-white">
                      {selectedService}
                    </span>{" "}
                    has been sent to{" "}
                    <span className="font-semibold text-cyan-700 dark:text-cyan-300 break-all">
                      {OFFICIAL_EMAIL}
                    </span>
                    .
                  </p>
                  {errorMsg && (
                    <p className="mt-3 text-xs text-amber-600 dark:text-amber-300/90 max-w-md mx-auto">
                      {errorMsg}
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildMailtoLink()}
                      className="inline-flex max-w-full items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.35)] hover:opacity-95"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      <span className="min-w-0 text-left leading-snug">
                        Open in email
                        <span className="mt-0.5 block text-[10px] font-medium break-all opacity-90">
                          {OFFICIAL_EMAIL}
                        </span>
                      </span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/70 px-5 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {errorMsg && (
                    <p
                      role="alert"
                      className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-700 dark:text-amber-300"
                    >
                      {errorMsg} You can also use the Direct Email button below.
                    </p>
                  )}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
                      Select Primary Focus Area
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_OPTIONS.map((option) => {
                        const active = selectedService === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setSelectedService(option)}
                            className={`text-left rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-all duration-200 ${
                              active
                                ? "border-cyan-500 dark:border-cyan-400 bg-cyan-500/15 text-slate-900 dark:text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                                : "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 text-slate-600 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:text-slate-900 dark:hover:text-slate-200"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your Name"
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                      >
                        Your Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Company / Startup Name (Optional)
                    </label>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Your Organization"
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Project Goals & Timeline
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us about your MVP idea, legacy system modernization goals, or B2B growth targets..."
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:border-cyan-500 dark:focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 inline-flex min-w-0 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span className="min-w-0 break-all">Sending to {OFFICIAL_EMAIL}...</span>
                        </>
                      ) : (
                        <>
                          <span>Book a Consultation</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>

                    <a
                      href={buildMailtoLink()}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700/90 bg-slate-100 dark:bg-slate-950/80 px-5 py-4 text-xs font-semibold text-slate-700 dark:text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-cyan-700 dark:hover:text-cyan-300"
                      title={`Email ${OFFICIAL_EMAIL} directly`}
                    >
                      <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                      <span>Direct Email</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
