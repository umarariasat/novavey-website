"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import {
  ShieldCheck,
  Code2,
  Cpu,
  Layers,
  LucideIcon,
  Plus,
} from "lucide-react";
import Image from "next/image";

// Motion variants
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

interface CoreValueProps {
  number: string;
  title: string;
  description: string;
  tags: string[];
  icon: LucideIcon;
}

const coreValuesData: CoreValueProps[] = [
  {
    number: "01",
    title: "ENGINEER WITH INTENT",
    description: "We prioritize fundamentals, thoughtful architecture, and code that remains understandable long after launch.",
    tags: ["ARCHITECTURE", "CODE QUALITY", "LONG-TERM THINKING"],
    icon: Code2,
  },
  {
    number: "02",
    title: "SECURITY IS STRUCTURAL",
    description: "Security is considered from architecture to deployment, not added as a final checklist.",
    tags: ["DEFENSIVE CODE", "THREAT MODELING", "ZERO TRUST"],
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "BUILD FOR WHAT'S NEXT",
    description: "We design systems with enough flexibility to evolve as products, users, and requirements grow.",
    tags: ["SCALABILITY", "FLEXIBILITY", "FUTURE-PROOF"],
    icon: Layers,
  },
];

export default function Founders() {
  const [hoveredValue, setHoveredValue] = useState<number | null>(null);

  return (
    <section
      id="founders"
      className="relative w-full bg-white py-10 sm:py-20 px-3 sm:px-6 md:px-12 text-slate-900 overflow-x-hidden border-t border-slate-100"
    >
      {/* 01 — GIANT BACKGROUND WORD: ARCHITECTS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none flex items-start justify-center pt-6">
        <span className="text-[12vw] sm:text-[14vw] font-black tracking-tighter text-blue-500/[0.05] whitespace-nowrap">
          ARCHITECTS
        </span>
      </div>

      {/* Subtle Ambient Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[250px] sm:w-[500px] h-[250px] sm:h-[500px] bg-blue-50/60 rounded-full blur-[90px] sm:blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto space-y-10 sm:space-y-16">
        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-8 pb-2"
        >
          <motion.div variants={itemVariants} className="space-y-2 sm:space-y-4 max-w-3xl">
            {/* Founder Section Indicator */}
            <div className="inline-flex items-center gap-2 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-blue-700 bg-blue-50/70 border border-blue-100 px-3 py-1.5 sm:px-4 sm:py-2 rounded-md">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-500" />
              </span>

              <span>NOVAVEY / FOUNDERS & ARCHITECTS</span>
            </div>

            <h2 className="text-2xl sm:text-5xl md:text-6xl font-black leading-[1.1] sm:leading-[1.05] tracking-tight text-slate-900">
              Architects of{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </h2>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-slate-600 text-xs sm:text-base max-w-md font-normal leading-relaxed lg:text-right font-mono"
          >
            Meet the people building NovaVey from the inside out. Rooted in strict computer science fundamentals.
          </motion.p>
        </motion.div>


        {/* ================= ASYMMETRIC FOUNDER CARDS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-10 items-start">
          
          {/* ================= SAAD ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="group relative bg-white border border-blue-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 transition-all duration-500 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 shadow-sm overflow-hidden"
          >
            {/* Giant Translucent Background Number */}
            <span className="absolute right-2 -top-4 sm:-right-4 sm:-top-10 text-[7rem] sm:text-[12rem] font-black text-blue-500/[0.035] tracking-tighter select-none pointer-events-none">
              01
            </span>

            <div className="space-y-4 sm:space-y-8 relative z-10">
              {/* Profile Header with Signature Line */}
              <div className="space-y-1 sm:space-y-2">
                <div className="font-mono text-[9px] sm:text-xs font-semibold text-blue-700 tracking-widest uppercase">
                  DIRECTOR
                </div>
                <h3 className="text-2xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] text-slate-950">
                  Saad
                </h3>
                <p className="font-mono text-[9px] sm:text-xs text-blue-600 tracking-tight font-bold">
                  SECURITY • INFRASTRUCTURE • SYSTEMS
                </p>
                <p className="font-mono text-[9px] sm:text-xs text-slate-500 pt-0.5">
                  Bachelor of Computer Science
                </p>
              </div>

              {/* Side-by-side layout forced on both mobile and desktop */}
              <div className="flex flex-row items-start gap-4 sm:gap-8">
                {/* Interactive Portrait */}
                <div className="relative w-[110px] sm:w-[45%] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-sm group/img flex-shrink-0 isolate">
                  <div className="absolute top-1.5 left-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-l-2 border-blue-400 pointer-events-none" />
                  <div className="absolute top-1.5 right-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-r-2 border-blue-400 pointer-events-none" />
                  <div className="absolute bottom-1.5 left-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-l-2 border-blue-400 pointer-events-none" />
                  <div className="absolute bottom-1.5 right-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-r-2 border-blue-400 pointer-events-none" />

                  <motion.div
                    className="absolute left-0 right-0 h-px bg-blue-400/90 shadow-[0_0_12px_rgba(59,130,246,0.9)] z-30 pointer-events-none"
                    initial={{ top: "0%" }}
                    whileHover={{ top: "100%" }}
                    transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
                  />

                  <Image
                    src="/images/saad.png"
                    alt="Saad - Co-Founder"
                    fill
                    sizes="(max-width: 640px) 110px, 45vw"
                    className="object-cover object-top transition-all duration-500 group-hover/img:scale-105"
                    priority
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-2 sm:p-4 z-10">
                    <span className="font-mono text-[8px] sm:text-[10px] font-bold text-blue-400 tracking-widest uppercase">
                      NOVAVEY // 01
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs font-bold text-white tracking-wider">
                      SECURITY
                    </span>
                  </div>
                </div>

                {/* Bio & Domain Expertise */}
                <div className="flex-1 space-y-3 sm:space-y-6 w-full text-left">
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                    Directs Novavey's security posture and infrastructural integrity. Specializes in ethical hacking, secure system architecture, and low-level backend logic.
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      Domain Expertise
                    </h4>
                    <div className="flex flex-wrap justify-start gap-1.5 sm:gap-2">
                      {[
                        "Threat Modeling",
                        "Penetration Testing",
                        "Secure DevOps",
                        "Cloud Security",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[9px] sm:text-xs bg-blue-50/80 text-blue-800 border border-blue-100 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>


          {/* ================= MALAIKA ================= */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="group relative bg-white border border-blue-100 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 transition-all duration-500 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 shadow-sm overflow-hidden"
          >
            {/* Giant Translucent Background Number */}
            <span className="absolute right-2 -top-4 sm:-right-4 sm:-top-10 text-[7rem] sm:text-[12rem] font-black text-blue-500/[0.035] tracking-tighter select-none pointer-events-none">
              02
            </span>

            <div className="space-y-4 sm:space-y-8 relative z-10">
              {/* Profile Header with Signature Line */}
              <div className="space-y-1 sm:space-y-2">
                <div className="font-mono text-[9px] sm:text-xs font-semibold text-blue-700 tracking-widest uppercase">
                  CEO & DIRECTOR
                </div>
                <h3 className="text-2xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] text-slate-950">
                  Malaika
                </h3>
                <p className="font-mono text-[9px] sm:text-xs text-blue-600 tracking-tight font-bold">
                  PRODUCT • ARCHITECTURE • EXPERIENCE
                </p>
                <p className="font-mono text-[9px] sm:text-xs text-slate-500 pt-0.5">
                  Bachelor of Software Engineering
                </p>
              </div>

              {/* Side-by-side layout forced on both mobile and desktop (mirrored order with flex-row-reverse) */}
              <div className="flex flex-row-reverse items-start gap-4 sm:gap-8">
                {/* Interactive Portrait */}
                <div className="relative w-[110px] sm:w-[45%] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border border-slate-200/90 bg-slate-100 shadow-sm group/img flex-shrink-0 isolate">
                  <div className="absolute top-1.5 left-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-l-2 border-blue-400 pointer-events-none" />
                  <div className="absolute top-1.5 right-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-t-2 border-r-2 border-blue-400 pointer-events-none" />
                  <div className="absolute bottom-1.5 left-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-l-2 border-blue-400 pointer-events-none" />
                  <div className="absolute bottom-1.5 right-1.5 z-20 w-2 h-2 sm:w-3 sm:h-3 border-b-2 border-r-2 border-blue-400 pointer-events-none" />

                  <motion.div
                    className="absolute left-0 right-0 h-px bg-blue-400/90 shadow-[0_0_12px_rgba(59,130,246,0.9)] z-30 pointer-events-none"
                    initial={{ top: "0%" }}
                    whileHover={{ top: "100%" }}
                    transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
                  />

                  <Image
                    src="/images/malaika.jpg"
                    alt="Malaika - Co-Founder"
                    fill
                    sizes="(max-width: 640px) 110px, 45vw"
                    className="object-cover object-top transition-all duration-500 group-hover/img:scale-105"
                    priority
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent flex flex-col justify-end p-2 sm:p-4 z-10">
                    <span className="font-mono text-[8px] sm:text-[10px] font-bold text-blue-400 tracking-widest uppercase">
                      NOVAVEY // 02
                    </span>
                    <span className="font-mono text-[10px] sm:text-xs font-bold text-white tracking-wider">
                      ENGINEERING
                    </span>
                  </div>
                </div>

                {/* Bio & Domain Expertise */}
                <div className="flex-1 space-y-3 sm:space-y-6 w-full text-left">
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                    Drives technical vision and company product development. Translates complex business requirements into elegant, high-performance web applications.
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                      Domain Expertise
                    </h4>
                    <div className="flex flex-wrap justify-start gap-1.5 sm:gap-2">
                      {[
                        "Full-Stack Dev",
                        "System Design",
                        "React/Next.js",
                        "Performance",
                      ].map((skill) => (
                        <span
                          key={skill}
                          className="font-mono text-[9px] sm:text-xs bg-blue-50/80 text-blue-800 border border-blue-100 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </motion.div>

        </div>


        {/* ================= "BUILT BY..." EDITORIAL STATEMENT ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="relative"
        >
          {/* Background technical word */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
            <span className="text-[14vw] md:text-[13vw] font-black tracking-[-0.08em] text-blue-600/[0.05] whitespace-nowrap">
              BUILD
            </span>
          </div>

          <div className="relative z-10">
            {/* Top technical line */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8"
            >
              <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-blue-600">
                03
              </span>

              <div className="h-px flex-1 bg-slate-200" />

              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-slate-400">
                THE NOVAVEY APPROACH
              </span>
            </motion.div>

            {/* Main statement */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_0.6fr] gap-5 lg:gap-16 items-end">
              <motion.div variants={itemVariants}>
                <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.2em] text-blue-600 mb-2 sm:mb-4">
                  BUILT WITH INTENT
                </p>

                <h3 className="text-2xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[-0.045em] leading-[1.1] sm:leading-[0.98] text-slate-950">
                  We don't just
                  <br className="hidden sm:inline" />
                  <span className="ml-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
                    build software.
                  </span>
                </h3>
              </motion.div>

              {/* Technical statement */}
              <motion.div
                variants={itemVariants}
                className="space-y-3 sm:space-y-5 lg:pb-1"
              >
                <div className="border-l-2 border-blue-500 pl-3 sm:pl-5">
                  <p className="text-slate-700 text-xs sm:text-base leading-relaxed">
                    We design the systems behind the experience — from architecture
                    and security to performance and every interaction in between.
                  </p>
                </div>

                <div className="flex flex-wrap gap-x-3 sm:gap-x-6 gap-y-1.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-slate-400">
                  <span>Architecture</span>
                  <span>Security</span>
                  <span>Performance</span>
                  <span>Experience</span>
                </div>
              </motion.div>
            </div>

            {/* Bottom architectural line */}
            <motion.div
              variants={itemVariants}
              className="mt-4 sm:mt-6 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
            >
              <div className="hidden sm:block h-px w-12 bg-blue-500" />

              <span className="font-mono text-[9px] sm:text-[10px] text-slate-400 tracking-widest">
                EVERY DETAIL HAS A PURPOSE
              </span>

              <div className="hidden sm:block h-px flex-1 bg-slate-200" />

              <span className="font-mono text-[9px] sm:text-[10px] text-blue-500">
                NVY / 2026
              </span>
            </motion.div>
          </div>
        </motion.div>


        {/* ================= CORE VALUES / ENGINEERING PHILOSOPHY ================= */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={containerVariants}
          className="relative isolate overflow-hidden space-y-5 sm:space-y-8 bg-white"
        >
          <motion.div
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="
              pointer-events-none
              absolute
              right-[-120px]
              top-1/2
              z-0
              h-[250px]
              w-[320px]
              -translate-y-1/2
              opacity-20
              sm:opacity-30
              sm:right-[-150px]
              sm:h-[560px]
              sm:w-[850px]
              md:right-[-120px]
              md:h-[620px]
              md:w-[950px]
              lg:right-[-80px]
              lg:h-[700px]
              lg:w-[1100px]
            "
          >
            <Image
              src="/images/image copy.png"
              alt=""
              fill
              priority
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 950px, 1100px"
              className="select-none object-contain object-right opacity-30"
            />

            <div className="absolute inset-y-0 left-0 z-10 w-[30%] bg-gradient-to-r from-white via-white/70 to-transparent" />
            <div className="absolute left-0 right-0 top-0 z-10 h-[18%] bg-gradient-to-b from-white via-white/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 z-10 h-[18%] bg-gradient-to-t from-white via-white/40 to-transparent" />
            <div className="absolute inset-y-0 right-0 z-10 w-[10%] bg-gradient-to-l from-white/40 to-transparent" />
          </motion.div>

          <div className="pointer-events-none absolute inset-0 z-[1] opacity-[0.025] bg-[linear-gradient(to_right,#2563eb_1px,transparent_1px),linear-gradient(to_bottom,#2563eb_1px,transparent_1px)] bg-[size:40px_40px]" />

          {/* ================= SECTION CONTENT ================= */}
          <div className="relative z-20 flex flex-col gap-2 sm:gap-6 border-b border-slate-200 pb-4 sm:pb-8 md:flex-row md:items-end md:justify-between">
            <div className="space-y-1 sm:space-y-3">
              <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-blue-700">
                03 / ENGINEERING PHILOSOPHY
              </span>

              <h3 className="text-xl sm:text-4xl md:text-5xl font-black tracking-[-0.03em] text-slate-950">
                HOW WE BUILD.
              </h3>
            </div>

            <p className="max-w-md font-mono text-xs sm:text-sm leading-relaxed text-slate-500 md:text-right">
              The principles behind every system, interface, and decision we make at NovaVey.
            </p>
          </div>

          {/* ================= PHILOSOPHY CARDS ================= */}
        <motion.div
  variants={itemVariants}
  className="
    relative
    z-30
    mt-3
    grid
    grid-cols-1
    border
    border-slate-200
    bg-white/45
    backdrop-blur-[1px]

    sm:mt-6
    md:grid-cols-3
  "
>
  {coreValuesData.map((value, index) => {
    const isHovered = hoveredValue === index;

    return (
      <div
        key={index}
        onMouseEnter={() => setHoveredValue(index)}
        onMouseLeave={() => setHoveredValue(null)}
        onClick={() =>
          setHoveredValue(hoveredValue === index ? null : index)
        }
        className={`
          group
          relative
          min-h-[205px]
          cursor-pointer
          overflow-hidden
          border-slate-200
          p-3
          transition-all
          duration-300
          hover:bg-white/70
          border-b

          sm:min-h-[340px]
          sm:p-7

          md:min-h-[360px]
          md:border-b-0

          ${index !== 2 ? "md:border-r" : ""}
        `}
      >
        {/* ACTIVE BLUE LINE */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{
            scaleY: isHovered ? 1 : 0,
          }}
          transition={{ duration: 0.3 }}
          className="
            absolute
            bottom-0
            left-0
            top-0
            z-20
            w-[2px]
            origin-top
            bg-blue-600

            sm:w-[3px]
          "
        />

        {/* =====================================================
            CARD HEADER
        ===================================================== */}

        <div
          className="
            relative
            z-10
            flex
            items-start
            justify-between
            gap-2
          "
        >
          <div
            className="
              flex
              min-w-0
              items-center
              gap-1.5

              sm:gap-3
            "
          >
            {/* ICON */}

            <div
              className="
                flex
                h-7
                w-7
                shrink-0
                items-center
                justify-center
                border
                border-blue-100
                bg-blue-50/95
                text-blue-700
                transition-transform
                duration-300
                group-hover:scale-105

                sm:h-11
                sm:w-11
              "
            >
              <value.icon
                size={14}
                className="
                  sm:h-[22px]
                  sm:w-[22px]
                "
                strokeWidth={1.5}
              />
            </div>

            {/* PRINCIPLE LABEL */}

            <span
              className="
                truncate
                font-mono
                text-[7px]
                uppercase
                tracking-[0.1em]
                text-slate-400

                sm:text-[10px]
                sm:tracking-widest
              "
            >
              Principle
            </span>
          </div>

          {/* NUMBER */}

          <span
            className="
              shrink-0
              font-mono
              text-[10px]
              font-bold
              text-blue-600

              sm:text-sm
            "
          >
            {value.number}
          </span>
        </div>

        {/* =====================================================
            MAIN CONTENT
        ===================================================== */}

        <div
          className="
            relative
            z-10
            mt-5
            space-y-1.5
            pb-11

            sm:mt-14
            sm:space-y-5
            sm:pb-0
          "
        >
          <h4
            className="
              text-[15px]
              font-black
              leading-tight
              tracking-[-0.025em]
              text-slate-950

              sm:text-2xl
            "
          >
            {value.title}
          </h4>

          <p
            className="
              font-mono
              text-[10px]
              leading-[1.45]
              text-slate-600

              sm:text-sm
              sm:leading-7
            "
          >
            {value.description}
          </p>
        </div>

        {/* =====================================================
            BOTTOM INTERACTION
        ===================================================== */}

        <div
          className="
            absolute
            bottom-3
            left-3
            right-3
            z-20

            sm:bottom-7
            sm:left-7
            sm:right-7
          "
        >
          <div
            className="
              border-t
              border-slate-200
              pt-2

              sm:pt-4
            "
          >
            <AnimatePresence mode="wait">
              {isHovered ? (
                <motion.div
                  key="active"
                  initial={{
                    opacity: 0,
                    y: 6,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: -6,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="
                    flex
                    flex-wrap
                    gap-1

                    sm:gap-1.5
                  "
                >
                  {value.tags.map((tag) => (
                    <span
                      key={tag}
                      className="
                        border
                        border-blue-100
                        bg-blue-50
                        px-1.5
                        py-0.5
                        font-mono
                        text-[7px]
                        font-bold
                        tracking-wide
                        text-blue-700

                        sm:px-2.5
                        sm:py-1
                        sm:text-[9px]
                      "
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="idle"
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  className="
                    flex
                    items-center
                    justify-between
                  "
                >
                  <span
                    className="
                      font-mono
                      text-[7px]
                      uppercase
                      tracking-[0.08em]
                      text-slate-400
                      transition-colors
                      group-hover:text-blue-600

                      sm:text-[10px]
                      sm:tracking-widest
                    "
                  >
                    Inspect principle
                  </span>

                  <Plus
                    size={11}
                    className="
                      text-slate-400
                      transition-all
                      duration-300
                      group-hover:rotate-90
                      group-hover:text-blue-600

                      sm:h-[14px]
                      sm:w-[14px]
                    "
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* =====================================================
            BACKGROUND NUMBER
        ===================================================== */}

        <span
          className="
            pointer-events-none
            absolute
            bottom-8
            right-3
            select-none
            text-5xl
            font-black
            tracking-tighter
            text-blue-600/[0.025]

            sm:bottom-16
            sm:right-6
            sm:text-7xl
          "
        >
          {value.number}
        </span>
      </div>
    );
  })}
</motion.div>
        </motion.div>

      </div>
    </section>
  );
}