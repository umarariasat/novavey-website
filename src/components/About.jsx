"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Target,
  Lightbulb,
  BookOpen,
  ArrowRight,
  Compass,
} from "lucide-react";

const values = [
  {
    icon: <Lightbulb size={22} />,
    title: "Curiosity",
    text: "We question the obvious, explore possibilities, and stay open to better ways of solving problems.",
  },
  {
    icon: <Target size={22} />,
    title: "Meaningful Impact",
    text: "We build technology that solves real problems and creates value beyond the screen.",
  },
  {
    icon: <Sparkles size={22} />,
    title: "Bold Thinking",
    text: "We challenge what's already been done and aren't afraid to build something different.",
  },
  {
    icon: <BookOpen size={22} />,
    title: "Learn & Grow",
    text: "We build, teach, and continuously learn as technology and people evolve.",
  },
];

export default function About() {
  return (
    <section
      id="our-story"
      className="relative overflow-hidden bg-white py-28 px-6 text-slate-900 font-sans"
    >
      {/* Light Background Ambient Glow & Calmer Grid */}
      <div className="absolute right-0 top-1/4 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-blue-100 via-indigo-50 to-cyan-50 blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-10 left-10 h-[600px] w-[600px] rounded-full bg-gradient-to-tr from-cyan-100 via-blue-50 to-transparent blur-[140px] pointer-events-none" />
      
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage: `
          linear-gradient(rgba(37,99,235,.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,99,235,.06) 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* ================= Heading ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
            <Compass className="text-blue-600" size={14} />
            <span className="font-mono uppercase tracking-widest">THE NOVAVEY STORY</span>
          </div>

          <h2 className="text-3xl font-black sm:text-5xl md:text-6xl text-slate-900 leading-[1.05]">
            Built From Curiosity.
            <span className="block mt-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              Driven By Possibility.
            </span>
          </h2>
        </motion.div>

        {/* ================= Story, Image & Mission Layout ================= */}
        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Story Text Box (Dominant - 7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-blue-100 bg-white p-8 sm:p-10 backdrop-blur-2xl shadow-xl shadow-blue-500/8"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-600 uppercase tracking-widest">
                  <span className="h-2 w-2 rounded-full bg-blue-600" />
                  Why We Started
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-slate-100 text-slate-700">
                  EST. 2026
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Building Things That Matter
              </h3>

              <p className="mt-5 text-sm sm:text-base text-slate-600 leading-relaxed">
                NovaVey started with a simple belief: technology should not just exist — it should create possibilities.
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                Founded by Malaika and Saad, NovaVey brings together technology, creativity, and learning — building digital solutions while creating opportunities for others to grow with technology.
              </p>

              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
                We are early in our journey, but our ambition is bigger than the company we are today.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-slate-400 block">
                  FOUNDED BY
                </span>
                <span className="text-sm font-bold text-slate-900 mt-0.5 block">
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

          {/* Right Column: Mission Card + Visual Preview Card (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Mission & Vision Card */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="flex-1 flex flex-col justify-between rounded-3xl border border-blue-100 bg-white p-8 backdrop-blur-2xl shadow-lg shadow-blue-500/5"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] font-mono text-blue-600">
                  OUR MISSION
                </p>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  To turn ambitious ideas into technology people can use, trust, and grow with.
                </p>
              </div>

              <div className="my-5 h-px w-full bg-gradient-to-r from-blue-100 via-slate-200 to-transparent" />

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] font-mono text-blue-600">
                  OUR VISION
                </p>
                <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                  To build a technology ecosystem where people can create, learn, and grow with the tools of tomorrow.
                </p>
              </div>
            </motion.div>

            {/* Journey Ahead Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 p-6 text-white shadow-lg flex items-center justify-between group min-h-[140px]"
            >
              {/* Background Glow */}
              <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-blue-500/20 blur-2xl pointer-events-none" />
              
              <div className="relative z-10 space-y-1 max-w-[70%]">
                <span className="text-[10px] font-mono uppercase tracking-widest text-blue-400 font-semibold block">
                  The Journey Ahead
                </span>
                <h4 className="text-base font-bold text-white tracking-wide">
                  Building & Teaching What Comes Next
                </h4>
                <p className="text-xs text-slate-300 font-light">
                  From building digital products to helping people learn and grow.
                </p>
              </div>

              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 border border-white/10 text-blue-400 transition-transform duration-300 group-hover:scale-110">
                <Sparkles size={22} />
              </div>
            </motion.div>
          </div>
        </div>

        {/* ================= Values Grid ================= */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl border border-blue-100 bg-white p-6 sm:p-8 backdrop-blur-2xl transition-all duration-300 hover:border-blue-400 hover:shadow-lg hover:-translate-y-1 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-600 shadow-sm transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>

                <h4 className="mt-5 text-lg font-bold text-slate-900">
                  {item.title}
                </h4>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}