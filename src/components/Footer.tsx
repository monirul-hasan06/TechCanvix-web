import React from "react";
import { Mail, MapPin, ExternalLink } from "lucide-react";
import TechCanvixLogo from "./TechCanvixLogo";
import { OFFICIAL_EMAIL } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/[0.08] bg-slate-100 dark:bg-[#03050c] pt-16 pb-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-12 border-b border-slate-200 dark:border-white/[0.06]">
          {/* Col 1: Brand Info */}
          <div className="md:col-span-5">
            <a href="/" className="group inline-flex items-center gap-3">
              <TechCanvixLogo size={40} />
              <span className="text-xl font-bold tracking-tight text-[#032b22] dark:text-white">
                Tech
                <span className="bg-gradient-to-r from-[#16e032] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
                  Canvix
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Accelerating startups and enterprises with rapid No-Code MVPs,
              Application Modernization, scalable custom software, and B2B
              demand generation engines.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href="https://web.facebook.com/techcanvix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-700 dark:text-blue-300 transition-colors hover:border-blue-500 hover:text-blue-900 dark:hover:text-white"
              >
                <svg
                  className="h-3.5 w-3.5 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Facebook</span>
                <ExternalLink className="h-3 w-3" />
              </a>

              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="inline-flex max-w-full items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 transition-colors hover:border-cyan-500 hover:text-cyan-900 dark:hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" />
                <span className="break-all">{OFFICIAL_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href="/services"
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="/#solutions"
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Startup & Enterprise Tracks
                </a>
              </li>
              <li>
                <a
                  href="/#architecture"
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Engineering Process
                </a>
              </li>
              <li>
                <a
                  href="/#about"
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  About Tech Canvix
                </a>
              </li>
              <li>
                <a
                  href="/#consultation"
                  className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Book a Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact */}
          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-900 dark:text-white">
              Reach Out Directly
            </h4>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="break-all text-slate-900 dark:text-slate-200 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors font-medium"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span>Mirpur, Dhaka, Bangladesh (Global Delivery)</span>
              </p>
              <p className="text-xs text-slate-500 pt-1">
                Have a project in mind? Submit the consultation form above or
                email us directly — notifications go straight to our inbox.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Tech Canvix. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a
              href="https://web.facebook.com/techcanvix"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
            >
              facebook.com/techcanvix
            </a>
            <span>•</span>
            <a
              href={`mailto:${OFFICIAL_EMAIL}`}
              className="break-all text-center hover:text-slate-800 dark:hover:text-slate-300 transition-colors"
            >
              {OFFICIAL_EMAIL}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
