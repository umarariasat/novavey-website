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
       
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
       {/* ================= SECTION HEADER ================= */}
<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="mx-auto max-w-3xl space-y-4 text-center mb-16 sm:mb-20"
>
  {/* System Status Label */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.6 }}
    viewport={{ once: true }}
    className="
      mx-auto
      inline-flex
      w-fit
      items-center
      gap-2
      rounded-md
      border-l-2
      border-[#0052FF]
      bg-blue-50/80
      py-1
      pl-3
      pr-3.5
      text-[10px]
      sm:text-xs
      font-mono
      font-bold
      uppercase
      tracking-wider
      text-[#0A1128]
    "
  >
    <span className="text-[9px] sm:text-[10px] text-[#0052FF]">
      [STORY_01]
    </span>

    <span>NOVAVEY_ORIGIN</span>
  </motion.div>

  {/* Main Heading */}
  <h2
    className="
      mt-4
      text-3xl
      sm:text-4xl
      md:text-5xl
      font-black
      tracking-tight
      text-[#0A1128]
      leading-[1.1]
    "
  >
    We started with a{" "}
    <span className="bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-600 bg-clip-text text-transparent">
      simple question.
    </span>
  </h2>

  {/* Description */}
  <p
    className="
      mx-auto
      mt-3
      max-w-2xl
      text-xs
      sm:text-sm
      md:text-base
      leading-relaxed
      text-slate-600
    "
  >
    What could we build if technology, curiosity, and learning
    became one journey?
  </p>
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

        {/* ================= How We Think Section ================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mt-12 sm:mt-14"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-blue-600">
                HOW WE THINK
              </span>

              <h3 className="mt-2 text-xl sm:text-2xl md:text-3xl font-black tracking-tight text-slate-900">
                Learn it. Build it. Make it useful.
              </h3>
            </div>

            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-slate-500">
              A simple loop that shapes how we approach products, technology,
              and learning.
            </p>
          </div>

          <div className="mt-6 sm:mt-8 grid md:grid-cols-3">
            {operatingPrinciples.map((item, index) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, x: index === 0 ? -15 : index === 2 ? 15 : 0 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                className={`
                  relative py-5 md:py-6 px-0 md:px-8 transition-all duration-300 rounded-xl hover:bg-blue-50/40
                  ${
                    index !== 0
                      ? "border-t border-blue-100 md:border-l md:border-t-0"
                      : ""
                  }
                `}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] font-bold tracking-widest text-blue-500">
                    {item.number}
                  </span>

                  <div className="h-px w-6 bg-blue-200" />

                  <span className="font-mono text-[10px] font-bold tracking-[0.18em] text-slate-400">
                    {item.title}
                  </span>
                </div>

                <p className="mt-3 max-w-sm text-[13px] leading-6 text-slate-500">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ================= Values Grid ================= */}
        <div className="mt-12 sm:mt-14 border-t border-blue-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
                duration: 0.5,
              }}
              viewport={{ once: true }}
              whileHover={{ y: -3, backgroundColor: "rgba(239, 246, 255, 0.4)" }}
              className={`
                group p-4 sm:p-5 rounded-2xl transition-all duration-300
                ${
                  index !== 0
                    ? "border-t sm:border-t-0 border-blue-100 lg:border-l lg:border-t-0"
                    : ""
                }
                ${index === 1 ? "sm:border-t-0" : ""}
                ${index > 1 ? "border-t border-blue-100" : ""}
              `}
            >
              <div className="flex items-center justify-between">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white">
                  {item.icon}
                </div>

                <span className="font-mono text-[10px] font-bold tracking-widest text-slate-300">
                  0{index + 1}
                </span>
              </div>

              <h4 className="mt-4 text-base font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                {item.title}
              </h4>

              <p className="mt-2 text-xs sm:text-sm leading-6 text-slate-500">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}