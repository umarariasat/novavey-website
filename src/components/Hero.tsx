"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Code2,
  Shield,
  CalendarDays,
  Layers,
  Zap,
  ArrowRight,
} from "lucide-react";

// Company Metadata Object
export const techHouse = {
  brand: "NovaVey Tech",
  founded: 2026,
  focus: "Technology & Innovation",
  founders: ["Malaika", "Saad"],
};

export default function Hero() {
  return (
    <section className="relative w-full min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-white text-slate-900 py-12 sm:py-20 lg:py-28">
      {/* Light Grid Pattern with Pixel Touch */}
      <div
        className="absolute inset-0 opacity-[0.3]"
        style={{
          backgroundImage: `
          linear-gradient(rgba(0,82,255,.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,82,255,.05) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Primary Brand Blue Ambient Glows */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-1/2 top-1/2 h-[500px] w-[500px] sm:h-[600px] sm:w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[160px] pointer-events-none"
      />

      <motion.h2
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
        className="pointer-events-none absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap text-[90px] font-black tracking-[16px] bg-gradient-to-r from-[#0A1128]/5 via-[#0052FF]/10 to-[#2563EB]/5 bg-clip-text text-transparent sm:text-[180px] md:text-[220px] lg:text-[260px]"
        style={{
          filter: "drop-shadow(0px 10px 25px rgba(0, 82, 255, 0.08))",
        }}
      >
        NOVAVEY
      </motion.h2>

      {/* Top & Bottom Soft Vignette Transitions */}
      <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent z-10 pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left Column: Headline & Content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="inline-flex w-fit items-center gap-2 rounded-md bg-blue-50/80 border-l-2 border-[#0052FF] py-1 pl-3 pr-3.5 text-xs font-mono font-bold tracking-wider text-[#0A1128] uppercase"
            >
              <span className="text-[10px] text-[#0052FF]">●</span>
              <span>EST. 2026 • TECHNOLOGY &amp; INNOVATION</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-4 max-w-4xl text-4xl font-black tracking-tight leading-[1.1] text-[#0A1128] sm:text-5xl lg:text-[3.75rem]"
            >
              Turning Ideas Into
              <span className="block bg-gradient-to-r from-[#0A1128] via-[#0052FF] to-[#2563EB] bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg leading-relaxed font-normal"
            >
              NovaVey Tech builds modern digital products, software solutions, and
              learning experiences that help businesses and ambitious creators
              turn ideas into meaningful results.
            </motion.p>

            {/* Small capability line */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-4 flex flex-wrap items-center gap-2 text-xs font-mono font-semibold tracking-wide text-slate-500"
            >
              <span className="text-[#0052FF]">WEB</span>
              <span>•</span>
              <span className="text-[#0052FF]">SOFTWARE</span>
              <span>•</span>
              <span className="text-[#0052FF]">AI</span>
              <span>•</span>
              <span className="text-[#0052FF]">EDUCATION</span>
            </motion.div>

            {/* CTA Button Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-7 flex flex-wrap gap-4 items-center"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0052FF] px-7 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/25 transition-all hover:bg-blue-700 hover:scale-105 hover:shadow-blue-500/40"
              >
                Start a Project <ArrowRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-7 py-3 text-sm font-bold text-[#0A1128] backdrop-blur-md transition-all hover:bg-blue-50 hover:border-blue-300 hover:text-[#0052FF]"
              >
                Explore What We Do
              </a>
            </motion.div>

            {/* Metrics Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-8 flex w-full max-w-xl flex-col sm:flex-row items-center justify-between gap-5 rounded-3xl border border-blue-100 bg-white/90 p-5 backdrop-blur-xl shadow-xl shadow-blue-500/5"
            >
              {[
                { value: "2026", label: "Founded", icon: CalendarDays },
                { value: "3+", label: "Core Services", icon: Layers },
                { value: "∞", label: "Possibilities", icon: CalendarDays },
              ].map((item, index) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3.5 w-full sm:w-auto">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#0052FF] border border-blue-100">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-[#0A1128]">{item.value}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">
                        {item.label}
                      </p>
                    </div>
                    {index !== 2 && (
                      <div className="hidden sm:block ml-auto h-8 w-px bg-slate-200" />
                    )}
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Right Column: Hero Graphic & Floating Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative flex items-center justify-center py-4 min-h-[380px] sm:min-h-[460px]"
          >
            {/* Center Outer Rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute h-[340px] w-[340px] sm:h-[400px] sm:w-[400px] rounded-full border border-blue-200/40 pointer-events-none"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
              className="absolute h-[420px] w-[420px] sm:h-[480px] sm:w-[480px] rounded-full border border-blue-300/20 pointer-events-none"
            />

            {/* Laptop Image */}
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [-0.5, 0.5, -0.5] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative z-20"
            >
              <Image
                src="/images/laptop.png"
                alt="NovaVey Tech Digital Solutions"
                width={520}
                height={520}
                priority
                className="object-contain drop-shadow-[0_20px_40px_rgba(0,82,255,0.16)] max-w-full h-auto"
              />
            </motion.div>

            {/* FLOATING CARD 1: Code Window */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-0 hidden w-64 rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-2xl p-3.5 shadow-xl shadow-blue-500/10 lg:block z-30"
            >
              <div className="mb-2.5 flex gap-1.5">
                <div className="h-2 w-2 rounded-full bg-red-400" />
                <div className="h-2 w-2 rounded-full bg-amber-400" />
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-[10px] font-mono text-[#0052FF] font-semibold">const novaVey = {"{"}</p>
              <p className="mt-0.5 text-[10px] font-mono text-slate-700">
                company: <span className="text-emerald-600 font-medium">&quot;{techHouse.brand}&quot;</span>,
              </p>
              <p className="mt-0.5 text-[10px] font-mono text-slate-700">
                founded: <span className="text-indigo-600 font-medium">{techHouse.founded}</span>,
              </p>
              <p className="mt-0.5 text-[10px] font-mono text-slate-700">
                focus: <span className="text-[#0052FF] font-medium">&quot;{techHouse.focus}&quot;</span>,
              </p>
              <p className="mt-0.5 text-[10px] font-mono text-slate-700">
                founders: <span className="text-amber-600 font-medium">[&quot;Malaika&quot;, &quot;Saad&quot;]</span>
              </p>
              <p className="mt-0.5 text-[10px] font-mono text-[#0052FF] font-semibold">{"}"}</p>
            </motion.div>

            {/* FLOATING CARD 2: Smart Development Card */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 top-8 hidden rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-xl p-3.5 shadow-xl shadow-blue-500/10 lg:block z-30"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-2 text-[#0052FF]">
                  <Code2 size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#0A1128]">Smart Development</h3>
                  <p className="text-[10px] text-slate-500">Modern tech stack</p>
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD 3: Initializing Technology Widget */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 bottom-2 hidden w-56 rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-2xl p-3.5 shadow-xl shadow-blue-500/10 lg:block z-30 overflow-hidden"
            >
              <div className="relative">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-slate-400">System State</p>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <h3 className="text-xs font-mono font-bold text-[#0A1128]">Initializing Tech</h3>
                      <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[8px] font-bold text-[#0052FF] border border-blue-200">
                        Live
                      </span>
                    </div>
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-50 text-[#0052FF]">
                    <Zap size={16} />
                  </div>
                </div>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 2 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#0052FF] to-blue-400"
                  />
                </div>
              </div>
            </motion.div>

            {/* FLOATING CARD 4: Secure Cloud */}
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-0 bottom-6 hidden rounded-2xl border border-blue-100 bg-white/95 backdrop-blur-xl p-3.5 shadow-xl shadow-blue-500/10 lg:block z-30"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-2 text-[#0052FF]">
                  <Shield size={18} />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-[#0A1128]">Security First</h3>
                  <p className="text-[10px] text-slate-500">Built with safety</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 6, 0], opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 pointer-events-none"
      >
        <ChevronDown size={22} className="text-blue-600" />
      </motion.div>
    </section>
  );
}