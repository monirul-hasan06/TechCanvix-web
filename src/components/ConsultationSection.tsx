"use client";

import React, { useState } from "react";
import {
  Send,
  CheckCircle2,
  Calendar,
  Sparkles,
  Mail,
  Globe,
  Shield,
} from "lucide-react";

const SERVICE_OPTIONS = [
  "Application Modernization",
  "Rapid MVP Development (Low-Code / No-Code)",
  "Web, Mobile & Desktop Development",
  "Custom Software & Database Architecture",
  "Game & E-commerce Development",
  "SEO & B2B Demand Generation",
];

export default function ConsultationSection() {
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0]);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="consultation"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background Radial Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[550px] w-[850px] rounded-full bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/10 blur-[160px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          {/* Left Column: Pitch & Direct Highlights */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Let&apos;s Build Together
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Book Your Strategy{" "}
              <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Consultation
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              Speak directly with a Principal Solutions Architect at{" "}
              <span className="font-semibold text-white">Tech Canvix</span>.
              We&apos;ll review your roadmap, technical bottlenecks, or growth
              targets and deliver an actionable execution plan within 48 hours.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Calendar className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Free 30-Minute Technical & Growth Discovery
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Clear timeline, stack recommendation, and transparent
                    budgeting.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    100% NDA Protected & IP Ownership
                  </h4>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Your architecture, proprietary data, and source code remain
                    strictly yours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Card */}
          <div className="lg:col-span-7">
            <div className="relative rounded-3xl border border-slate-800 bg-slate-900/70 p-8 sm:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.12)]">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/20 text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 text-2xl font-bold text-white">
                    Consultation Request Received!
                  </h3>
                  <p className="mt-2 mx-auto max-w-md text-sm text-slate-300">
                    Thank you,{" "}
                    <span className="font-semibold text-cyan-300">
                      {formData.name || "Partner"}
                    </span>
                    . A Tech Canvix Solutions Architect will reach out regarding{" "}
                    <span className="font-semibold text-white">
                      {selectedService}
                    </span>{" "}
                    within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-6 py-2.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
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
                                ? "border-cyan-400 bg-cyan-500/15 text-white shadow-[0_0_20px_rgba(34,211,238,0.2)]"
                                : "border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200"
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
                        className="block text-xs font-medium text-slate-300 mb-1.5"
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
                        placeholder="Alex Rivera"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium text-slate-300 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        placeholder="alex@company.com"
                        className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-medium text-slate-300 mb-1.5"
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
                      className="w-full rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-6 py-4 text-sm font-semibold text-white shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.6)]"
                  >
                    <span>Book a Consultation</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
