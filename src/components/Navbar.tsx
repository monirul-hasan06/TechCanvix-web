"use client";

import React, { useState } from "react";
import { Menu, X, ArrowUpRight, Mail } from "lucide-react";
import TechCanvixLogo from "./TechCanvixLogo";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#040711]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Logo */}
        <a href="#" className="group flex items-center gap-3">
          <TechCanvixLogo size={42} />
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white">
              Tech{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Canvix
              </span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Next-Gen Tech Agency
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <a
            href="#services"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            Services
          </a>
          <a
            href="#solutions"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            Solutions
          </a>
          <a
            href="#architecture"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            Process
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            About Us
          </a>
        </nav>

        {/* Header Social + CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://web.facebook.com/techcanvix"
            target="_blank"
            rel="noopener noreferrer"
            title="Tech Canvix on Facebook"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-blue-400/50 hover:bg-blue-500/15 hover:text-blue-400"
          >
            <svg
              className="h-4 w-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
            </svg>
          </a>

          <a
            href="mailto:techcanvix@gmail.com"
            title="Email techcanvix@gmail.com"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-300"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href="#consultation"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-cyan-400/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white hover:shadow-[0_0_24px_rgba(34,211,238,0.3)]"
          >
            <span>Book a Consultation</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/5 hover:text-white md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#040711]/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col space-y-4">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400"
            >
              Services
            </a>
            <a
              href="#solutions"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400"
            >
              Solutions
            </a>
            <a
              href="#architecture"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400"
            >
              Process
            </a>
            <a
              href="#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-slate-300 hover:text-cyan-400"
            >
              About Us
            </a>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://web.facebook.com/techcanvix"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-blue-400 hover:underline"
              >
                Facebook Page
              </a>
              <span className="text-slate-600">•</span>
              <a
                href="mailto:techcanvix@gmail.com"
                className="text-xs font-medium text-cyan-400 hover:underline"
              >
                techcanvix@gmail.com
              </a>
            </div>
            <a
              href="#consultation"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.35)]"
            >
              Book a Consultation
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
