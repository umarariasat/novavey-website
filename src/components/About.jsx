"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Brain,
  Hammer,
  BookOpen,
  Sparkles,
} from "lucide-react";

const values = [
  {
    icon: <Brain size={17} />,
    title: "Stay Curious",
    text: "We ask questions before reaching for answers. Curiosity keeps us experimenting, learning, and finding better paths.",
  },
  {
    icon: <Hammer size={17} />,
    title: "Build for Reality",
    text: "Ideas matter only when they survive contact with real users, real constraints, and real problems.",
  },
  {
    icon: <BookOpen size={17} />,
    title: "Learn by Doing",
    text: "We believe capability comes from practice — building, breaking, improving, and trying again.",
  },
  {
    icon: <Sparkles size={17} />,
    title: "Leave Things Better",
    text: "Every product, lesson, and collaboration should create something useful for the people who come after us.",
  },
];

const operatingPrinciples = [
  {
    number: "01",
    title: "EXPLORE",
    text: "Question assumptions. Follow curiosity. Find the problem worth solving.",
  },
  {
    number: "02",
    title: "BUILD",
    text: "Turn ideas into working software, experiments, and products.",
  },
  {
    number: "03",
    title: "SHARE",
    text: "Document what we learn. Help others build faster. Create opportunities.",
  },
];

export default function About() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-slate-900 font-sans"
    >
      {/* ================= Interactive / Animated Background System ================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Floating Pulsing Glow Orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute right-[-10%] top-[15%] h-[350px] w-[350px] sm:h-[550px] sm:w-[550px] rounded-full bg-gradient-to-br from-blue-200/50 via-indigo-100/40 to-cyan-100/30 blur-[130px]"
        />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.25, 0.45, 0.25],
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute left-[-10%] bottom-[10%] h-[350px] w-[350px] sm:h-[550px] sm:w-[550px] rounded-full bg-gradient-to-tr from-cyan-200/40 via-blue-100/30 to-transparent blur-[130px]"
        />

        {/* Subtle Drifting Grid Overlay */}
        <motion.div
          animate={{
            backgroundPosition: ["0px 0px", "40px 40px"],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(37,99,235,.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(37,99,235,.07) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Ambient Floating Particle Sparks */}
        <motion.div
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 left-1/4 h-2 w-2 rounded-full bg-blue-500 blur-[1px]"
        />
        <motion.div
          animate={{
            y: [20, -20, 20],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-2/3 right-1/4 h-2.5 w-2.5 rounded-full bg-indigo-500 blur-[1px]"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ================= Heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 sm:px-4 sm:py-1.5 text-[11px] sm:text-xs font-semibold text-blue-700 shadow-sm">
            <Compass className="text-blue-600 animate-spin-slow" size={14} />
            <span className="font-mono uppercase tracking-widest">THE NOVAVEY STORY // 01</span>
          </div>

          <h2
            className="
              text-2xl
              font-black
              leading-[1.15]
              tracking-[-0.035em]
              text-slate-900
              sm:text-4xl
              md:text-5xl
            "
          >
            We Started With a Simple Question.

            <span
              className="
                mt-2
                block
                text-lg
                font-medium
                leading-[1.25]
                tracking-[-0.02em]
                text-blue-600
                sm:text-2xl
                md:text-3xl
              "
            >
              What could we build if technology, curiosity, and learning
              became one journey?
            </span>
          </h2>
        </motion.div>

        {/* ================= Story & Founder Note Layout ================= */}
        <div className="mt-10 sm:mt-12 grid lg:grid-cols-12 gap-6 sm:gap-7 items-stretch">
          {/* Story Text Box (Dominant - 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{ y: -3 }}
            className="
              lg:col-span-7
              flex flex-col justify-between
              rounded-2xl sm:rounded-[1.75rem]
              border border-slate-200
              bg-white/90
              p-5 sm:p-9
              shadow-[0_20px_50px_-35px_rgba(15,23,42,0.3)]
              transition-shadow duration-300
              hover:shadow-[0_25px_60px_-30px_rgba(37,99,235,0.2)]
            "
          >
            <div>
              <div className="flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-2 text-[11px] sm:text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                  <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                  Why NovaVey Exists
                </div>
                <span className="inline-flex items-center px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold bg-slate-100 text-slate-700">
                  EST. 2026
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 leading-snug">
                We didn't start with a giant roadmap. We started with curiosity.
              </h3>

              <p className="mt-4 sm:mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                NovaVey began with a simple idea: technology becomes meaningful when people can use it to solve problems, create opportunities, and build something of their own.
              </p>

              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded by Malaika and Saad, NovaVey brings together software, AI, creative technology, and practical learning — not as separate directions, but as parts of the same journey.
              </p>

              <p className="mt-3.5 sm:mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We're still early. That's intentional. We're building the foundation first: products worth using, ideas worth exploring, and a culture where people are encouraged to learn by doing.
              </p>
            </div>

            <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                  FOUNDED BY
                </span>
                <span className="text-xs sm:text-sm font-bold text-slate-900 mt-0.5 block">
                  Malaika × Saad
                </span>
              </div>
              <a
                href="#founders"
                className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors group"
              >
                <span>Meet the Founders</span>
                <ArrowRight className="transition-transform duration-300 group-hover:translate-x-1" size={14} />
              </a>
            </div>
          </motion.div>

          {/* Right Column: What We Believe Card + Journey Ahead Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
            {/* What We Believe Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              whileHover={{ y: -3 }}
              className="
                flex-1
                flex
                flex-col
                justify-between
                rounded-2xl sm:rounded-3xl
                border
                border-slate-200
                bg-white/90
                p-5 sm:p-8
                backdrop-blur-xl
                shadow-sm
                space-y-5 sm:space-y-6
                transition-shadow duration-300
                hover:shadow-[0_20px_50px_-30px_rgba(37,99,235,0.15)]
              "
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] font-mono text-blue-600">
                  WHAT WE BELIEVE
                </p>
              </div>

              <div className="space-y-3.5 sm:space-y-4">
                <div>
                  <h4 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-slate-400">Technology</h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    The best technology disappears into the experience. It should feel useful, not complicated.
                  </p>
                </div>
                <div className="h-px w-full bg-slate-100" />
                <div>
                  <h4 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-slate-400">People</h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Capability grows when people are given the freedom to experiment, fail, and build.
                  </p>
                </div>
                <div className="h-px w-full bg-slate-100" />
                <div>
                  <h4 className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-slate-400">Progress</h4>
                  <p className="mt-1 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    We don't measure progress by how much we announce. We measure it by what actually exists.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Journey Ahead Card */}
            <motion.a
              href="#vision"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.01, y: -2 }}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-5 sm:p-6 text-white shadow-lg flex items-center justify-between group min-h-[120px] sm:min-h-[140px]"
            >
              {/* Background Glow */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.4, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute right-0 top-0 h-28 w-28 sm:h-32 sm:w-32 rounded-full bg-blue-500/30 blur-2xl pointer-events-none"
              />
              
              <div className="relative z-10 space-y-1 max-w-[72%] sm:max-w-[70%]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 font-semibold block">
                  Still early. Already building.
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
                  Explore Our Direction
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-300 font-light leading-relaxed">
                  Products, experiments, learning systems, and ideas are already taking shape.
                </p>
              </div>

              <div className="relative z-10 flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl sm:rounded-2xl bg-white/10 border border-white/10 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                <ArrowRight size={20} className="sm:w-[22px] sm:h-[22px]" />
              </div>
            </motion.a>
          </div>
        </div>

      {/* ================= NOVAVEY OPERATING SYSTEM ================= */}
<motion.div
  initial={{ opacity: 0, y: 25 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.7 }}
  viewport={{ once: true }}
  className="mt-10 sm:mt-12"
>
  {/* Section Header */}
  <div className="mb-5 flex flex-col gap-2 sm:mb-6 sm:flex-row sm:items-end sm:justify-between">
    <div>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blue-600" />

        <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-blue-600 sm:text-[10px]">
          NOVAVEY / OPERATING SYSTEM
        </span>
      </div>

      <h3 className="text-xl font-black tracking-[-0.025em] text-slate-900 sm:text-2xl md:text-3xl">
        How we turn curiosity into{" "}
        <span className="text-blue-600">useful work.</span>
      </h3>
    </div>

    <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-slate-400">
      03 PRINCIPLES / ALWAYS ACTIVE
    </span>
  </div>

  {/* Operating Principles */}
  <div className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white/70 backdrop-blur-sm md:grid-cols-3">
    {operatingPrinciples.map((item, index) => (
      <motion.div
        key={item.number}
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.45,
          delay: index * 0.08,
        }}
        viewport={{ once: true }}
        whileHover={{ backgroundColor: "rgba(239,246,255,0.45)" }}
        className={`
          group relative p-4 transition-colors duration-300
          sm:p-5
          ${
            index !== 0
              ? "border-t border-slate-200 md:border-l md:border-t-0"
              : ""
          }
        `}
      >
        {/* Technical number */}
        <div className="mb-5 flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-blue-600">
            {item.number}
          </span>

          <span className="font-mono text-[7px] uppercase tracking-widest text-slate-300 transition-colors group-hover:text-blue-400">
            0{index + 1} / CORE
          </span>
        </div>

        {/* Principle */}
        <h4 className="text-sm font-black tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-base">
          {item.title}
        </h4>

        <p className="mt-2 max-w-xs text-[11px] leading-5 text-slate-500 sm:text-xs">
          {item.text}
        </p>

        {/* Bottom technical line */}
        <div className="mt-5 flex items-center gap-2">
          <div className="h-px w-8 bg-blue-200 transition-all duration-300 group-hover:w-12 group-hover:bg-blue-500" />

          <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-slate-300">
            ACTIVE
          </span>
        </div>

        {/* Background number */}
        <span className="pointer-events-none absolute -right-1 -top-3 font-mono text-[64px] font-black leading-none tracking-[-0.08em] text-blue-600/[0.035] transition-all duration-300 group-hover:text-blue-600/[0.07]">
          {item.number}
        </span>
      </motion.div>
    ))}
  </div>

  {/* ================= VALUES / SIGNALS ================= */}
  <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
    {values.map((item, index) => (
      <motion.div
        key={item.title}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{
          duration: 0.4,
          delay: 0.1 + index * 0.06,
        }}
        viewport={{ once: true }}
        whileHover={{ backgroundColor: "rgba(255,255,255,0.95)" }}
        className="group bg-white/75 p-3.5 transition-colors duration-300 sm:p-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
            {item.icon}
          </div>

          <span className="font-mono text-[7px] font-bold tracking-widest text-slate-300">
            0{index + 1}
          </span>
        </div>

        <h4 className="mt-3 text-xs font-black tracking-tight text-slate-900 transition-colors group-hover:text-blue-600 sm:text-sm">
          {item.title}
        </h4>

        <p className="mt-1.5 line-clamp-2 text-[10px] leading-4 text-slate-400 sm:text-[11px]">
          {item.text}
        </p>
      </motion.div>
    ))}
  </div>

  {/* Bottom System Status */}
  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
    <div className="flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />

      <span className="font-mono text-[7px] font-bold uppercase tracking-[0.18em] text-slate-400 sm:text-[8px]">
        PRINCIPLES ONLINE
      </span>
    </div>

    <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-slate-300 sm:text-[8px]">
      CURIOUS → BUILD → SHARE
    </span>
  </div>
</motion.div>
      </div>
    </section>
  );
}