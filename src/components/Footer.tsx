import React from "react";
import { Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#03050c] py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10">
            <Cpu className="h-4 w-4 text-cyan-400" />
          </div>
          <span className="text-base font-bold tracking-tight text-white">
            Tech{" "}
            <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
              Canvix
            </span>
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
          <a href="#services" className="hover:text-cyan-400 transition-colors">
            Services
          </a>
          <a href="#solutions" className="hover:text-cyan-400 transition-colors">
            Solutions
          </a>
          <a
            href="#architecture"
            className="hover:text-cyan-400 transition-colors"
          >
            Process
          </a>
          <a
            href="#consultation"
            className="hover:text-cyan-400 transition-colors"
          >
            Book a Consultation
          </a>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} Tech Canvix. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
