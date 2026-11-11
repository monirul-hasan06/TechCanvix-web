"use client";

import React, { useState } from "react";
import { Cpu, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.06] bg-[#040711]/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Brand Logo */}
        <a href="#" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/20 via-indigo-500/15 to-transparent shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300 group-hover:border-cyan-400/60 group-hover:shadow-[0_0_28px_rgba(6,182,212,0.4)]">
            <Cpu className="h-5 w-5 text-cyan-400 transition-transform duration-300 group-hover:scale-110" />
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white">
              Tech{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
                Canvix
              </span>
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
              Next-Gen Agency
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
            Architecture
          </a>
          <a
            href="#about"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-cyan-400"
          >
            About
          </a>
        </nav>

        {/* Header CTA */}
        <div className="hidden items-center gap-4 md:flex">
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
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
              Architecture
            </a>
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

