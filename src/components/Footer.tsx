"use client";

import Link from "next/link";
import {
  Mail,
  ShieldCheck,
  Globe,
  Instagram,
  Linkedin,
} from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-white text-slate-800 font-sans border-t border-slate-200">
      {/* Background Precision Grid & Clean Glow */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
          linear-gradient(rgba(37, 99, 235, 0.2) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37, 99, 235, 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "32px 32px",
        }}
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-gradient-to-t from-blue-500/5 via-indigo-500/5 to-transparent blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 sm:pt-20 pb-12 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 sm:gap-12 pb-16 border-b border-slate-200">
          
          {/* Brand & Mission Column */}
          <div className="sm:col-span-2 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-md bg-blue-50 border-l-2 border-blue-600 py-1 pl-3 pr-3.5 text-xs font-mono font-bold tracking-wider text-blue-700 uppercase">
              <span className="text-[10px] text-blue-500">[SYS_OK]</span>
              <span>NOVAVEY_TECH</span>
            </div>

            <h3 className="text-xl font-black text-slate-900 tracking-tight font-mono">
              NOVAVEY TECH
            </h3>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm">
              Engineering high-performance web applications, robust mobile systems, and scalable AI infrastructure for modern enterprises.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="text-[11px] font-mono text-slate-500">All Core Systems Operational</span>
            </div>
          </div>

          {/* Navigation Links: Solutions */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600">
              // Solutions
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="#services" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Web Development
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Mobile App Systems
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Artificial Intelligence
                </Link>
              </li>
              <li>
                <Link href="#services" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Cloud & DevOps
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation Links: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600">
              // Navigation
            </h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="#services" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Core Services
                </Link>
              </li>
              <li>
                <Link href="#vision" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Vision & System
                </Link>
              </li>
              <li>
                <a href="mailto:Novaveytech1@gmail.com" className="text-slate-600 hover:text-slate-900 transition flex items-center gap-1.5 group">
                  <span className="text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0">›</span> Direct Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Secure Connect Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-blue-600">
              // Connect
            </h4>
            <div className="flex flex-col space-y-3">
              <a
                href="mailto:Novaveytech1@gmail.com"
                className="inline-flex items-center gap-2 text-xs font-mono text-slate-700 hover:text-slate-900 transition bg-slate-50 border border-slate-200 px-3.5 py-2.5 rounded-xl w-fit shadow-xs truncate max-w-full"
              >
                <Mail size={14} className="text-blue-600 shrink-0" />
                <span className="truncate">Novaveytech1@gmail.com</span>
              </a>

              <div className="flex items-center gap-2 pt-2">
                <a
                  href="https://www.linkedin.com/in/malaika-aamir-50248a294"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-blue-600/50 transition shadow-xs shrink-0"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://www.instagram.com/novaveytech"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Profile"
                  className="h-9 w-9 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-blue-600/50 transition shadow-xs shrink-0"
                >
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 text-center sm:text-left">
          <div>
            © {currentYear} NovaVey Tech. All rights reserved.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3 text-[11px]">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-blue-600 shrink-0" /> Secure Node
            </span>
            <span className="hidden sm:inline">•</span>
            <span>Engineered with Precision</span>
          </div>
        </div>

      </div>
    </footer>
  );
}