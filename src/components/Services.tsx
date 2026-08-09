"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Terminal,
  Cpu,
  Database,
  CloudRain,
  Layers,
  ShieldCheck,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

type ServiceDetail = {
  num: string;
  title: string;
  category: string;
  desc: string;
  stack: string[];
};

const services: ServiceDetail[] = [
  {
    num: "01",
    title: "WEB DEVELOPMENT",
    category: "WEB & SAAS",
    desc: "We build fast, responsive websites, SaaS platforms, and custom web applications that turn complex ideas into clear, intuitive digital experiences.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    num: "02",
    title: "MOBILE DEVELOPMENT",
    category: "MOBILE PRODUCTS",
    desc: "From startup MVPs to production-ready apps, we create reliable mobile experiences for iOS and Android with thoughtful interfaces and smooth performance.",
    stack: ["Flutter", "Dart", "Firebase", "REST APIs"],
  },
  {
    num: "03",
    title: "AI & AUTOMATION",
    category: "AI SOLUTIONS",
    desc: "We integrate practical AI into products and workflows — from intelligent assistants and document processing to automated operations and data-driven experiences.",
    stack: ["Python", "LLMs", "OpenAI", "LangChain"],
  },
  {
    num: "04",
    title: "BACKEND ENGINEERING",
    category: "APIs & DATA",
    desc: "We design the systems behind your product — secure APIs, databases, authentication, and business logic built to stay reliable as your application grows.",
    stack: ["Node.js", "PostgreSQL", "REST APIs", "Authentication"],
  },
  {
    num: "05",
    title: "CLOUD & DEVOPS",
    category: "CLOUD & DELIVERY",
    desc: "We take products from development to production with dependable hosting, automated deployments, monitoring, and infrastructure that is ready to scale.",
    stack: ["Vercel", "AWS", "Docker", "CI/CD"],
  },
  {
    num: "06",
    title: "SECURITY & RELIABILITY",
    category: "SECURE BY DESIGN",
    desc: "Security is considered from the beginning — protecting accounts, APIs, data, and application infrastructure without compromising the user experience.",
    stack: ["OAuth", "JWT", "Encryption", "Security Reviews"],
  },
];

const processSteps = [
  {
    num: "01",
    title: "DISCOVER",
    desc: "We understand your idea, users, business goals, and technical requirements before defining the solution.",
  },
  {
    num: "02",
    title: "PLAN",
    desc: "We turn the requirements into a clear product roadmap, system architecture, technology stack, and delivery plan.",
  },
  {
    num: "03",
    title: "BUILD",
    desc: "We design and develop the product in focused iterations, keeping you involved throughout the process.",
  },
  {
    num: "04",
    title: "LAUNCH & GROW",
    desc: "We deploy, test, optimize, and continue improving your product as your users, business, and requirements evolve.",
  },
];

export default function Services() {
  const [activeService, setActiveService] = useState<ServiceDetail>(services[0]);
  const [activeProcess, setActiveProcess] = useState(0);

  return (
    <section id="services" className="relative overflow-hidden bg-white py-28 text-slate-900 font-sans">
      
      {/* Background Grid & Ambient Glows */}
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          backgroundImage: `
          linear-gradient(rgba(37, 99, 235, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37, 99, 235, 0.06) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-gradient-to-tr from-blue-100 via-indigo-50 to-sky-50 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* ================= SECTION HEADER ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-20"
        >
          {/* System Status Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="inline-flex w-fit items-center gap-2 rounded-md bg-blue-50/80 border-l-2 border-[#0052FF] py-1 pl-3 pr-3.5 text-xs font-mono font-bold tracking-wider text-[#0A1128] uppercase mx-auto"
          >
            <span className="text-[10px] text-[#0052FF]">[SYS_OK]</span>
            <span>NOVAVEY_TECH_HOUSE</span>
          </motion.div>

          {/* Main Heading */}
          <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0A1128] leading-[1.1]">
            We engineer what{" "}
            <span className="bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              comes next.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Web platforms, intelligent systems, mobile products, and infrastructure —
            designed to work together from the start.
          </p>
        </motion.div>
 
        {/* ================= SERVICE EXPERIENCE ================= */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-36">

          {/* ================= AI FACE — LARGE AMBIENT INTELLIGENCE VISUAL ================= */}
          <div className="block lg:absolute lg:right-[-12%] lg:top-[-8%] w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[700px] lg:h-[700px] mx-auto lg:mx-0 my-8 lg:my-0 pointer-events-none z-0">
            {/* Large ambient glow */}
            <div className="absolute inset-[-120px] rounded-full bg-blue-500/[0.08] blur-[140px]" />
            <div className="absolute inset-[-40px] rounded-full bg-gradient-to-br from-blue-500/[0.10] via-indigo-500/[0.05] to-sky-400/[0.04] blur-[70px]" />

            {/* Outer technical orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 55,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[10px] rounded-full border border-blue-500/[0.12]"
            />

            {/* Dashed inner orbit */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                duration: 80,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[55px] rounded-full border border-dashed border-indigo-500/[0.14]"
            />

            {/* Third subtle orbit */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                duration: 100,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute inset-[105px] rounded-full border border-sky-500/[0.08]"
            />

            {/* ================= AI FACE ================= */}
            <motion.div
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.025, 1],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-[5px] flex items-center justify-center"
            >
              <Image
                src="/images/ai-face.png"
                alt="NovaVey AI Intelligence"
                width={800}
                height={800}
                priority
                className="w-full h-full object-contain opacity-[0.52] contrast-125 brightness-95"
              />
            </motion.div>

            {/* Face glow */}
            <div className="absolute inset-[100px] rounded-full bg-blue-500/[0.06] blur-[90px]" />

            {/* ================= DATA POINTS ================= */}
            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [0.8, 1.2, 0.8],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-[22%] left-[8%] h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_18px_rgba(37,99,235,0.9)]"
            />

            <motion.div
              animate={{
                opacity: [0.2, 1, 0.2],
                scale: [0.8, 1.3, 0.8],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.8,
              }}
              className="absolute bottom-[25%] right-[7%] h-2 w-2 rounded-full bg-indigo-500 shadow-[0_0_18px_rgba(79,70,229,0.9)]"
            />

            <motion.div
              animate={{
                opacity: [0.2, 0.9, 0.2],
              }}
              transition={{
                duration: 3.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1.2,
              }}
              className="absolute top-[48%] right-[1%] h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
            />

            <motion.div
              animate={{
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5,
              }}
              className="absolute bottom-[18%] left-[18%] h-1.5 w-1.5 rounded-full bg-blue-400"
            />
          </div>

          {/* ================= SERVICE LIST ================= */}
          <div className="lg:col-span-8 relative z-10">
            <div className="border-t border-slate-200">
              {services.map((srv) => {
                const isActive = activeService.num === srv.num;

                return (
                  <motion.div
                    key={srv.num}
                    onMouseEnter={() => setActiveService(srv)}
                    onClick={() => setActiveService(srv)}
                    initial={false}
                    className={`group relative cursor-pointer border-b transition-all duration-300 ${
                      isActive
                        ? "border-blue-600 bg-blue-50/20 pl-4"
                        : "border-slate-200 pl-0 hover:border-slate-300"
                    }`}
                  >
                    {/* Service header */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 py-8">
                      <div className="flex items-baseline gap-6">
                        <span
                          className={`font-mono text-xs font-bold tracking-wider transition-colors ${
                            isActive ? "text-blue-600" : "text-slate-400"
                          }`}
                        >
                          {srv.num}
                        </span>

                        <h3
                          className={`text-2xl sm:text-3xl font-extrabold tracking-tight transition-all duration-300 ${
                            isActive
                              ? "text-[#0A1128] translate-x-2"
                              : "text-slate-500 group-hover:text-slate-900"
                          }`}
                        >
                          {srv.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[9px] uppercase tracking-widest transition-colors ${
                            isActive ? "text-blue-600" : "text-slate-400"
                          }`}
                        >
                          {srv.category}
                        </span>

                        {isActive && (
                          <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-widest text-emerald-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            ACTIVE
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Expanded information */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{
                            opacity: 0,
                            height: 0,
                            y: -8,
                          }}
                          animate={{
                            opacity: 1,
                            height: "auto",
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            height: 0,
                            y: -8,
                          }}
                          transition={{
                            duration: 0.35,
                            ease: "easeOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-8 pl-12 pr-4">
                            <p className="max-w-2xl text-sm sm:text-base text-slate-600 font-light leading-relaxed mb-5">
                              {srv.desc}
                            </p>

                            {/* Stack */}
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="mr-1 font-mono text-[9px] uppercase tracking-widest text-slate-400">
                                STACK
                              </span>

                              {srv.stack?.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-blue-100 bg-blue-50/70 px-2.5 py-1 font-mono text-[10px] font-medium text-blue-700"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= SYSTEM ARCHITECTURE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-32 py-20 border-t border-b border-slate-200 relative overflow-hidden"
        >
          {/* Subtle blueprint background */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.35]"
            style={{
              backgroundImage: "radial-gradient(#2563eb 0.7px, transparent 0.7px)",
              backgroundSize: "28px 28px",
            }}
          />

          <div className="relative z-10">
            {/* ================= ENGINEERING HEADER ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-20 mb-20 items-end">
              {/* LEFT — Editorial Heading */}
              <motion.div
                initial={{ opacity: 0, x: -25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:col-span-8"
              >
                {/* System Label */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="mb-6 inline-flex items-center gap-2 font-mono text-[10px] font-bold tracking-[0.2em] text-slate-500 uppercase"
                >
                  <span className="text-[#0052FF]">[SYS_ARCH]</span>
                  <span className="h-px w-8 bg-blue-200" />
                  <span>NOVAVEY ENGINEERING</span>
                </motion.div>

                {/* Main Heading */}
                <h3 className="max-w-4xl text-4xl sm:text-5xl md:text-6xl font-black tracking-[-0.04em] text-[#0A1128] leading-[0.95]">
                  Built as a system.
                  <span className="block mt-2 bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-500 bg-clip-text text-transparent">
                    Designed to scale.
                  </span>
                </h3>

                {/* Description */}
                <p className="mt-7 max-w-2xl text-sm sm:text-base text-slate-600 font-light leading-7">
                  Every NovaVey product is designed as a connected technical system — from the interface users see to the infrastructure running behind it.
                </p>
              </motion.div>

              {/* RIGHT — Technical Composition */}
              <motion.div
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="lg:col-span-4"
              >
                <div className="relative min-h-[190px] border-l border-slate-200 pl-7">
                  {/* Vertical blue accent */}
                  <div className="absolute left-[-1px] top-0 h-16 w-[2px] bg-gradient-to-b from-[#0052FF] to-transparent" />

                  {/* Large architectural number */}
                  <div className="font-mono text-[72px] sm:text-[90px] font-black leading-none tracking-[-0.08em] text-blue-600/10">
                    04
                  </div>

                  {/* Overlay label */}
                  <div className="absolute left-7 top-8">
                    <span className="font-mono text-[9px] tracking-[0.2em] text-blue-600 uppercase">
                      SYSTEM LAYERS
                    </span>

                    <div className="mt-4 space-y-2">
                      {["EXPERIENCE", "INTELLIGENCE", "DATA", "INFRASTRUCTURE"].map((layer, index) => (
                        <motion.div
                          key={layer}
                          initial={{ opacity: 0, x: 10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{
                            delay: 0.15 + index * 0.08,
                            duration: 0.4,
                          }}
                          className="flex items-center gap-3"
                        >
                          <span className="font-mono text-[9px] text-slate-400">
                            0{index + 1}
                          </span>
                          <span className="font-mono text-[10px] font-bold tracking-wider text-slate-700">
                            {layer}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom technical metadata */}
                  <div className="absolute bottom-0 left-7 right-0 flex items-center justify-between border-t border-slate-200 pt-3">
                    <span className="font-mono text-[8px] tracking-widest text-slate-400">
                      ARCHITECTURE / 2026
                    </span>
                    <span className="font-mono text-[8px] tracking-widest text-blue-600">
                      MODULAR
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* ================= ARCHITECTURE ================= */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* ================= LEFT EXPLANATION ================= */}
              <div className="lg:col-span-4 space-y-6">
                <div>
                  <span className="font-mono text-[10px] tracking-widest text-blue-600">
                    SYSTEM OVERVIEW
                  </span>
                  <h4 className="mt-2 text-xl sm:text-2xl font-black text-slate-900">
                    One foundation.
                    <span className="block text-slate-400">Multiple capabilities.</span>
                  </h4>
                </div>

                <p className="text-sm text-slate-600 font-light leading-relaxed">
                  Our architecture keeps the experience layer, application logic, intelligence, data, and infrastructure connected without creating unnecessary complexity.
                </p>

                {/* Architecture principles */}
                <div className="space-y-3">
                  {[
                    {
                      num: "01",
                      title: "Clean separation",
                      desc: "Each layer has a clear responsibility.",
                    },
                    {
                      num: "02",
                      title: "API-driven",
                      desc: "Systems communicate through reliable interfaces.",
                    },
                    {
                      num: "03",
                      title: "Ready to evolve",
                      desc: "New features can grow without rebuilding the core.",
                    },
                  ].map((item) => (
                    <div key={item.num} className="flex gap-3 py-3 border-b border-slate-200">
                      <span className="font-mono text-[9px] font-bold text-blue-600 pt-1">
                        {item.num}
                      </span>
                      <div>
                        <h5 className="text-xs font-bold text-slate-900">{item.title}</h5>
                        <p className="mt-1 text-[11px] text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ================= RIGHT ARCHITECTURE MAP ================= */}
              <div className="lg:col-span-8">
                <div className="relative rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-sm p-6 sm:p-8 overflow-hidden">
                  {/* Blueprint grid */}
                  <div
                    className="absolute inset-0 pointer-events-none opacity-[0.4]"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(37,99,235,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.04) 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  {/* Small top label */}
                  <div className="relative z-10 flex items-center justify-between mb-7">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                      <span className="font-mono text-[9px] font-bold tracking-widest text-slate-500">
                        NOVAVEY SYSTEM MAP
                      </span>
                    </div>
                    <span className="font-mono text-[9px] text-slate-400">v1.0 / ACTIVE</span>
                  </div>

                  {/* ================= FLOW ================= */}
                  <div className="relative z-10 space-y-3">
                    {/* EXPERIENCE */}
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-blue-200 bg-white px-4 py-4 transition-all hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/5"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                          <Terminal size={16} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] text-blue-600">01</span>
                            <span className="font-mono text-xs font-bold text-slate-900">
                              EXPERIENCE
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400">Web · Mobile · Interfaces</p>
                        </div>
                      </div>

                      <div className="hidden sm:flex gap-1.5">
                        {["Next.js", "React", "Flutter"].map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-slate-50 border border-slate-200 px-2 py-1 font-mono text-[8px] text-slate-500"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    {/* connector */}
                    <div className="flex justify-center">
                      <div className="h-5 w-px bg-blue-300" />
                    </div>

                    {/* CORE */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      className="relative rounded-xl bg-slate-950 px-5 py-5 text-white border border-blue-600 shadow-lg shadow-blue-600/10 overflow-hidden"
                    >
                      <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-blue-600/10 blur-2xl" />

                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/20 border border-blue-500/30">
                            <Cpu size={16} className="text-blue-400" />
                          </div>
                          <div>
                            <span className="font-mono text-[8px] tracking-widest text-blue-400">
                              02 / CORE
                            </span>
                            <h4 className="font-mono text-xs font-black tracking-wider">
                              NOVAVEY ENGINE
                            </h4>
                          </div>
                        </div>

                        <span className="hidden sm:block font-mono text-[8px] text-slate-500">
                          LOGIC · SERVICES · WORKFLOWS
                        </span>
                      </div>
                    </motion.div>

                    {/* Branch connector */}
                    <div className="relative h-7">
                      <div className="absolute left-1/2 top-0 h-3.5 w-px bg-blue-300" />
                      <div className="absolute left-[25%] right-[25%] top-3.5 h-px bg-blue-300" />
                      <div className="absolute left-[25%] top-3.5 h-3.5 w-px bg-blue-300" />
                      <div className="absolute right-[25%] top-3.5 h-3.5 w-px bg-blue-300" />
                    </div>

                    {/* INTELLIGENCE + DATA */}
                    <div className="grid grid-cols-2 gap-3">
                      <motion.div
                        whileHover={{ y: -3 }}
                        className="rounded-xl border border-indigo-200 bg-white p-4 transition-all hover:border-indigo-500 hover:shadow-md"
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                            <Cpu size={14} />
                          </div>
                          <div>
                            <span className="font-mono text-[8px] text-indigo-600">03A</span>
                            <h4 className="font-mono text-[10px] font-bold text-slate-900">
                              INTELLIGENCE
                            </h4>
                          </div>
                        </div>
                        <p className="mt-3 text-[10px] text-slate-500">AI · Python · Automation</p>
                      </motion.div>

                      <motion.div
                        whileHover={{ y: -3 }}
                        className="rounded-xl border border-blue-200 bg-white p-4 transition-all hover:border-blue-500 hover:shadow-md"
                      >
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                            <Database size={14} />
                          </div>
                          <div>
                            <span className="font-mono text-[8px] text-blue-600">03B</span>
                            <h4 className="font-mono text-[10px] font-bold text-slate-900">
                              DATA & API
                            </h4>
                          </div>
                        </div>
                        <p className="mt-3 text-[10px] text-slate-500">Node.js · PostgreSQL · REST</p>
                      </motion.div>
                    </div>

                    {/* connector */}
                    <div className="flex justify-center">
                      <div className="h-5 w-px bg-sky-300" />
                    </div>

                    {/* INFRASTRUCTURE */}
                    <motion.div
                      whileHover={{ x: 4 }}
                      className="group flex items-center justify-between gap-4 rounded-xl border border-sky-200 bg-white px-4 py-4 transition-all hover:border-sky-500 hover:shadow-md"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                          <CloudRain size={16} />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[9px] text-sky-600">04</span>
                            <span className="font-mono text-xs font-bold text-slate-900">
                              INFRASTRUCTURE
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400">Deployment · Scaling · Reliability</p>
                        </div>
                      </div>

                      <div className="hidden sm:flex gap-1.5">
                        {["AWS", "Docker", "Vercel", "CI/CD"].map((tech) => (
                          <span
                            key={tech}
                            className="rounded bg-sky-50 border border-sky-100 px-2 py-1 font-mono text-[8px] text-sky-600"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ================= INTERACTIVE PROCESS CONSOLE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-24"
        >
          {/* Header */}
          <div className="flex items-end justify-between mb-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-md bg-blue-50/80 border-l-2 border-[#0052FF] py-1 pl-3 pr-3.5 text-[10px] font-mono font-bold tracking-wider text-[#0A1128] uppercase">
                <span className="text-[#0052FF]">[FLOW]</span>
                <span>NOVAVEY_PROCESS</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-[#0A1128]">
                From idea to reality.
              </h3>
            </div>

            <span className="hidden md:block font-mono text-[10px] text-slate-400">
              PROCESS::ACTIVE
            </span>
          </div>

          {/* Console */}
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            {/* Left Navigation */}
            <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50/60 p-3">
              <div className="space-y-1">
                {processSteps.map((step, index) => {
                  const isActive = activeProcess === index;

                  return (
                    <button
                      key={step.title}
                      onClick={() => setActiveProcess(index)}
                      onMouseEnter={() => setActiveProcess(index)}
                      className={`relative w-full text-left px-4 py-4 rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-slate-900 text-white shadow-md"
                          : "text-slate-500 hover:bg-white hover:text-slate-900"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`font-mono text-[10px] font-bold ${
                            isActive ? "text-blue-400" : "text-slate-400"
                          }`}
                        >
                          {step.num}
                        </span>

                        <span className="font-mono text-xs font-bold tracking-wider">
                          {step.title}
                        </span>

                        {isActive && (
                          <motion.span
                            layoutId="active-dot"
                            className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                          />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Detail Panel */}
            <div className="lg:col-span-8 relative min-h-[250px] p-7 sm:p-10 overflow-hidden">
              {/* Background Grid */}
              <div
                className="absolute inset-0 opacity-[0.35] pointer-events-none"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              {/* Ambient Glow */}
              <div className="absolute -right-24 -top-24 w-64 h-64 bg-blue-500/10 blur-[90px] rounded-full" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProcess}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.3 }}
                  className="relative z-10 h-full flex flex-col justify-between"
                >
                  {/* System Label */}
                  <div className="flex items-center justify-between mb-10">
                    <span className="font-mono text-[10px] tracking-widest text-blue-600 font-bold">
                      PHASE_{processSteps[activeProcess].num}
                    </span>

                    <span className="font-mono text-[9px] text-slate-400">
                      0{activeProcess + 1} / 04
                    </span>
                  </div>

                  {/* Main Content */}
                  <div>
                    <h4 className="text-3xl sm:text-4xl font-black tracking-tight text-[#0A1128] mb-4">
                      {processSteps[activeProcess].title}
                    </h4>

                    <p className="text-base sm:text-lg text-slate-600 font-light leading-relaxed max-w-xl">
                      {processSteps[activeProcess].desc}
                    </p>
                  </div>

                  {/* Footer Metadata */}
                  <div className="mt-12 pt-6 border-t border-slate-200/80 flex items-center justify-between">
                    <span className="font-mono text-[9px] text-slate-400 tracking-wider">
                      NOVAVEY ITERATIVE WORKFLOW
                    </span>

                    <span className="font-mono text-[9px] font-bold text-blue-600">
                      STATUS: READY
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}