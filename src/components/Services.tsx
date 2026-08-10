"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  Cpu,
  Database,
  CloudRain,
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
  className="mx-auto mb-8 max-w-3xl space-y-3 text-center sm:mb-10"
>
  {/* System Status Label */}
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.6 }}
    className="mx-auto inline-flex w-fit items-center gap-2 rounded-md border-l-2 border-[#0052FF] bg-blue-50/80 py-1 pl-3 pr-3.5 font-mono text-xs font-bold uppercase tracking-wider text-[#0A1128]"
  >
    <span className="text-[10px] text-[#0052FF]">[SYS_OK]</span>
    <span>NOVAVEY_TECH_HOUSE</span>
  </motion.div>

  {/* Main Heading */}
  <h2 className="mt-3 text-3xl font-black leading-[1.1] tracking-tight text-[#0A1128] sm:text-4xl md:text-5xl">
    We engineer what{" "}
    <span className="bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-600 bg-clip-text text-transparent">
      comes next.
    </span>
  </h2>

  {/* Description */}
  <p className="mx-auto mt-2 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-sm md:text-base">
    Web platforms, intelligent systems, mobile products, and infrastructure —
    designed to work together from the start.
  </p>
</motion.div>


{/* =========================================================
    SERVICE EXPERIENCE
========================================================= */}

<div className="relative w-full max-w-full overflow-hidden">

  {/* =========================================================
      AI FACE — RIGHT AMBIENT INTELLIGENCE VISUAL

      Visible on mobile + desktop
  ========================================================= */}

  <div
    className="
      pointer-events-none
      absolute
      right-[-40px]
      top-[80px]
      z-0
      flex
      h-[330px]
      w-[330px]
      items-center
      justify-center
      opacity-40
      sm:right-[-60px]
      sm:top-[70px]
      sm:h-[400px]
      sm:w-[400px]
      sm:opacity-45
      lg:right-[-70px]
      lg:top-[40px]
      lg:h-[620px]
      lg:w-[620px]
      lg:opacity-100
      xl:right-[-90px]
      xl:h-[720px]
      xl:w-[720px]
    "
  >

    {/* ================= AMBIENT GLOW ================= */}

    <div
      className="
        absolute
        inset-[-70px]
        rounded-full
        bg-blue-500/[0.07]
        blur-[100px]
        sm:inset-[-90px]
        sm:blur-[120px]
        lg:inset-[-100px]
        lg:blur-[130px]
      "
    />

    <div
      className="
        absolute
        inset-[-20px]
        rounded-full
        bg-gradient-to-br
        from-blue-500/[0.09]
        via-indigo-500/[0.05]
        to-sky-400/[0.03]
        blur-[50px]
        sm:blur-[60px]
        lg:blur-[70px]
      "
    />


    {/* ================= OUTER TECHNICAL ORBIT ================= */}

    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 55,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-[10px]
        rounded-full
        border
        border-blue-500/[0.12]
        sm:inset-[15px]
        lg:inset-[20px]
      "
    />


    {/* ================= DASHED INNER ORBIT ================= */}

    <motion.div
      animate={{ rotate: -360 }}
      transition={{
        duration: 80,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-[45px]
        rounded-full
        border
        border-dashed
        border-indigo-500/[0.14]
        sm:inset-[55px]
        lg:inset-[70px]
      "
    />


    {/* ================= THIRD SUBTLE ORBIT ================= */}

    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        duration: 100,
        repeat: Infinity,
        ease: "linear",
      }}
      className="
        absolute
        inset-[80px]
        rounded-full
        border
        border-sky-500/[0.08]
        sm:inset-[95px]
        lg:inset-[120px]
      "
    />


    {/* =========================================================
        AI FACE

    ========================================================= */}

    <motion.div
      animate={{
        y: [0, -8, 0],
        scale: [1, 1.025, 1],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="
        absolute
        inset-[35px]
        z-10
        flex
        items-center
        justify-center
        sm:inset-[45px]
        lg:inset-[55px]
      "
    >
      <Image
        src="/images/ai-face.png"
        alt="NovaVey AI Intelligence"
        width={1500}
        height={1500}
        priority
        className="
          h-full
          w-full
          object-contain
          opacity-[0.52]
          contrast-125
          brightness-95
        "
      />
    </motion.div>


    {/* ================= FACE GLOW ================= */}

    <div
      className="
        absolute
        inset-[80px]
        rounded-full
        bg-blue-500/[0.06]
        blur-[60px]
        sm:inset-[100px]
        sm:blur-[75px]
        lg:inset-[140px]
        lg:blur-[90px]
      "
    />


    {/* ================= DATA POINT 01 ================= */}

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
      className="
        absolute
        left-[12%]
        top-[25%]
        h-1.5
        w-1.5
        rounded-full
        bg-blue-500
        shadow-[0_0_14px_rgba(37,99,235,0.9)]
        sm:h-2
        sm:w-2
        sm:shadow-[0_0_18px_rgba(37,99,235,0.9)]
      "
    />


    {/* ================= DATA POINT 02 ================= */}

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
      className="
        absolute
        bottom-[25%]
        right-[10%]
        h-1.5
        w-1.5
        rounded-full
        bg-indigo-500
        shadow-[0_0_14px_rgba(79,70,229,0.9)]
        sm:h-2
        sm:w-2
        sm:shadow-[0_0_18px_rgba(79,70,229,0.9)]
      "
    />


    {/* ================= DATA POINT 03 ================= */}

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
      className="
        absolute
        right-[5%]
        top-[48%]
        h-1.5
        w-1.5
        rounded-full
        bg-sky-400
        shadow-[0_0_12px_rgba(56,189,248,0.8)]
      "
    />


    {/* ================= DATA POINT 04 ================= */}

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
      className="
        absolute
        bottom-[18%]
        left-[18%]
        h-1.5
        w-1.5
        rounded-full
        bg-blue-400
      "
    />

  </div>


  {/* =========================================================
      SERVICE LIST

      Desktop:
      Left side with AI visual on right

      Mobile:
      Full width
      AI visual remains visible in background
  ========================================================= */}

  <div
    className="
      relative
      z-20
      w-full
      max-w-5xl
      border-t
      border-slate-200
      lg:pr-72
    "
  >

    {services.map((srv) => {
      const isActive = activeService.num === srv.num;

      return (
        <motion.div
          key={srv.num}
          onMouseEnter={() => setActiveService(srv)}
          onClick={() => setActiveService(srv)}
          initial={false}
          className={`
            group
            relative
            w-full
            min-w-0
            cursor-pointer
            border-b
            border-l-2
            transition-all
            duration-300
            ${
              isActive
                ? "border-blue-600 bg-blue-50/20"
                : "border-slate-200 border-l-transparent hover:border-slate-300"
            }
          `}
        >

          {/* =================================================
              SERVICE HEADER
          ================================================= */}

          <div
            className="
              flex
              w-full
              min-w-0
              flex-col
              justify-between
              gap-2
              px-0
              py-5
              sm:flex-row
              sm:items-baseline
              sm:gap-4
              sm:py-7
            "
          >

            {/* ================= NUMBER + TITLE ================= */}

            <div
              className="
                flex
                min-w-0
                max-w-full
                items-baseline
                gap-3
                sm:gap-6
              "
            >

              <span
                className={`
                  shrink-0
                  font-mono
                  text-[10px]
                  font-bold
                  tracking-wider
                  sm:text-xs
                  ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-400"
                  }
                `}
              >
                {srv.num}
              </span>


              <h3
                className={`
                  min-w-0
                  max-w-full
                  break-words
                  text-lg
                  font-extrabold
                  leading-tight
                  tracking-tight
                  transition-all
                  duration-300
                  sm:text-2xl
                  md:text-3xl
                  ${
                    isActive
                      ? "translate-x-1 text-[#0A1128] sm:translate-x-2"
                      : "text-slate-500 group-hover:text-slate-900"
                  }
                `}
              >
                {srv.title}
              </h3>

            </div>


            {/* ================= CATEGORY ================= */}

            <div
              className="
                flex
                min-w-0
                flex-wrap
                items-center
                gap-2
                pl-7
                sm:gap-3
                sm:pl-0
              "
            >

              <span
                className={`
                  max-w-full
                  break-words
                  font-mono
                  text-[8px]
                  uppercase
                  tracking-widest
                  transition-colors
                  sm:text-[9px]
                  ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-400"
                  }
                `}
              >
                {srv.category}
              </span>


              {isActive && (
                <span
                  className="
                    flex
                    shrink-0
                    items-center
                    gap-1.5
                    font-mono
                    text-[8px]
                    uppercase
                    tracking-widest
                    text-emerald-500
                    sm:text-[9px]
                  "
                >
                  <span
                    className="
                      h-1.5
                      w-1.5
                      animate-pulse
                      rounded-full
                      bg-emerald-500
                    "
                  />

                  ACTIVE
                </span>
              )}

            </div>

          </div>


          {/* =================================================
              EXPANDED SERVICE INFORMATION
          ================================================= */}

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
                className="w-full min-w-0 overflow-hidden"
              >

                <div
                  className="
                    w-full
                    min-w-0
                    pb-5
                    pl-7
                    pr-3
                    sm:pb-7
                    sm:pl-12
                    sm:pr-4
                  "
                >

                  <p
                    className="
                      mb-4
                      w-full
                      max-w-2xl
                      break-words
                      text-xs
                      font-light
                      leading-5
                      text-slate-600
                      sm:mb-5
                      sm:text-base
                      sm:leading-relaxed
                    "
                  >
                    {srv.desc}
                  </p>


                  {/* ================= STACK ================= */}

                  <div
                    className="
                      flex
                      w-full
                      min-w-0
                      flex-wrap
                      items-center
                      gap-1.5
                      sm:gap-2
                    "
                  >

                    <span
                      className="
                        mr-1
                        shrink-0
                        font-mono
                        text-[8px]
                        uppercase
                        tracking-widest
                        text-slate-400
                        sm:text-[9px]
                      "
                    >
                      STACK
                    </span>


                    {srv.stack?.map((tech) => (
                      <span
                        key={tech}
                        className="
                          max-w-full
                          break-words
                          rounded-md
                          border
                          border-blue-100
                          bg-blue-50/70
                          px-2
                          py-1
                          font-mono
                          text-[9px]
                          font-medium
                          text-blue-700
                          sm:px-2.5
                          sm:text-[10px]
                        "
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



        {/* ================= SYSTEM ARCHITECTURE ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
className="mb-12 py-12 border-t border-b border-slate-200 relative overflow-hidden"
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

                  {/* Bottom Map Info */}
                  <div className="relative z-10 mt-7 flex items-center justify-between border-t border-slate-200 pt-4">
                    <span className="font-mono text-[9px] text-slate-400">
                      STACK: FULL-STACK & CLOUD INTEGRATED
                    </span>
                    <span className="font-mono text-[9px] font-bold text-blue-600">
                      SECURE & SCALABLE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>


{/* =========================================================
    DELIVERY PROCESS
========================================================= */}

<motion.div
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration: 0.8 }}
  className="
    relative
    mx-auto
    w-full
    max-w-6xl
    overflow-hidden
  "
>
  {/* =========================================================
      TECHNICAL BACKGROUND
  ========================================================= */}

  {/* Blueprint Grid */}
  <div
    className="
      pointer-events-none
      absolute
      inset-0
      opacity-[0.35]
      sm:opacity-[0.45]
    "
    style={{
      backgroundImage: `
        linear-gradient(rgba(37,99,235,0.055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(37,99,235,0.055) 1px, transparent 1px)
      `,
      backgroundSize: "36px 36px",
    }}
  />

  {/* Fine Dot Grid */}
  <div
    className="
      pointer-events-none
      absolute
      inset-0
      opacity-[0.2]
      sm:opacity-[0.3]
    "
    style={{
      backgroundImage:
        "radial-gradient(rgba(37,99,235,0.18) 0.7px, transparent 0.7px)",
      backgroundSize: "18px 18px",
    }}
  />

  {/* Central Glow */}
  <div
    className="
      pointer-events-none
      absolute
      left-1/2
      top-[35%]
      h-[260px]
      w-[260px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-blue-500/[0.055]
      blur-[90px]
      sm:h-[420px]
      sm:w-[420px]
      sm:blur-[120px]
      md:h-[600px]
      md:w-[600px]
    "
  />

  {/* Left Glow */}
  <div
    className="
      pointer-events-none
      absolute
      -left-[220px]
      top-[20%]
      h-[300px]
      w-[300px]
      rounded-full
      bg-indigo-500/[0.035]
      blur-[90px]
      sm:-left-[180px]
      sm:h-[400px]
      sm:w-[400px]
      sm:blur-[110px]
    "
  />

  {/* Right Glow */}
  <div
    className="
      pointer-events-none
      absolute
      -right-[220px]
      bottom-[10%]
      h-[300px]
      w-[300px]
      rounded-full
      bg-sky-400/[0.04]
      blur-[100px]
      sm:-right-[180px]
      sm:h-[400px]
      sm:w-[400px]
      sm:blur-[120px]
    "
  />

  {/* =========================================================
      ARCHITECTURAL FRAME
  ========================================================= */}

  <div
    className="
      pointer-events-none
      absolute
      inset-x-0
      top-0
      h-px
      bg-gradient-to-r
      from-transparent
      via-blue-200
      to-transparent
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      inset-x-0
      bottom-0
      h-px
      bg-gradient-to-r
      from-transparent
      via-blue-100
      to-transparent
    "
  />

  {/* Desktop Vertical Lines */}
  <div
    className="
      pointer-events-none
      absolute
      left-[8%]
      top-0
      hidden
      h-full
      w-px
      bg-blue-100/50
      lg:block
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      right-[8%]
      top-0
      hidden
      h-full
      w-px
      bg-blue-100/50
      lg:block
    "
  />

  {/* Corner Markers */}

  <div
    className="
      pointer-events-none
      absolute
      left-0
      top-0
      h-6
      w-6
      border-l
      border-t
      border-blue-300/50
      sm:h-8
      sm:w-8
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      right-0
      top-0
      h-6
      w-6
      border-r
      border-t
      border-blue-300/50
      sm:h-8
      sm:w-8
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      bottom-0
      left-0
      h-6
      w-6
      border-b
      border-l
      border-blue-300/50
      sm:h-8
      sm:w-8
    "
  />

  <div
    className="
      pointer-events-none
      absolute
      bottom-0
      right-0
      h-6
      w-6
      border-b
      border-r
      border-blue-300/50
      sm:h-8
      sm:w-8
    "
  />

  {/* =========================================================
      CONTENT
  ========================================================= */}

  <div
    className="
      relative
      z-10
      px-3
      py-8
      sm:px-6
      sm:py-10
      md:px-8
      md:py-12
    "
  >
    {/* =========================================================
        HEADER
    ========================================================= */}

    <div
      className="
        mx-auto
        mb-8
        max-w-2xl
        text-center
        sm:mb-10
        md:mb-12
      "
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="
          mb-3
          inline-flex
          items-center
          gap-2
        "
      >
        <span
          className="
            font-mono
            text-[8px]
            font-bold
            tracking-[0.16em]
            text-blue-600
            sm:text-[10px]
            sm:tracking-[0.18em]
          "
        >
          [DELIVERY_METHODOLOGY]
        </span>

        <span
          className="
            hidden
            h-px
            w-6
            bg-blue-200
            sm:block
          "
        />

        <span
          className="
            hidden
            font-mono
            text-[8px]
            tracking-widest
            text-slate-400
            sm:block
          "
        >
          NOVAVEY PROCESS
        </span>
      </motion.div>

      <h3
        className="
          text-2xl
          font-black
          tracking-[-0.035em]
          text-[#0A1128]
          sm:text-3xl
          md:text-4xl
        "
      >
        How we build{" "}

        <span
          className="
            bg-gradient-to-r
            from-blue-600
            via-indigo-600
            to-sky-500
            bg-clip-text
            text-transparent
          "
        >
          together.
        </span>
      </h3>

      <p
        className="
          mx-auto
          mt-2
          max-w-xl
          px-2
          text-[10px]
          font-light
          leading-relaxed
          text-slate-500
          sm:mt-3
          sm:px-0
          sm:text-sm
        "
      >
        A clear, predictable process from your initial idea to deployment
        and ongoing growth.
      </p>
    </div>

    {/* =========================================================
        PROCESS GRID

  
    ========================================================= */}

    <div
      className="
        grid
        grid-cols-2
        gap-2.5
        sm:grid-cols-2
        sm:gap-4
        lg:grid-cols-4
        lg:gap-5
      "
    >
      {processSteps.map((step, idx) => {
        const isCurrent = activeProcess === idx;

        return (
          <motion.div
            key={step.num}

            /* =================================================
               HOVER SELECTS — MOBILE + DESKTOP
            ================================================= */

            onMouseEnter={() => {
              setActiveProcess(idx);
            }}

            /* =================================================
               CLICK / TAP ALSO SELECTS
            ================================================= */

            onClick={() => {
              setActiveProcess(idx);
            }}

            initial={{
              opacity: 0,
              y: 20,
            }}

            whileInView={{
              opacity: 1,
              y: 0,
            }}

            viewport={{
              once: true,
              amount: 0.1,
            }}

            whileHover={{
              y: -3,
            }}

            whileTap={{
              scale: 0.98,
            }}

            transition={{
              duration: 0.2,
            }}

            className={`
              group
              relative
              min-h-[215px]
              w-full
              min-w-0
              cursor-pointer
              overflow-hidden
              border
              bg-white/65
              p-3
              backdrop-blur-md
              transition-all
              duration-300

              sm:min-h-[215px]
              sm:p-5

              lg:min-h-[225px]

              ${
                isCurrent
                  ? "border-blue-400 shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/10"
                  : "border-slate-200/80 hover:border-blue-200 hover:bg-white/80 hover:shadow-lg"
              }
            `}
          >
            {/* =================================================
                ACTIVE CARD GLOW
            ================================================= */}

            {isCurrent && (
              <motion.div
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                className="
                  pointer-events-none
                  absolute
                  -right-12
                  -top-12
                  h-28
                  w-28
                  rounded-full
                  bg-blue-500/[0.08]
                  blur-3xl
                  sm:-right-16
                  sm:-top-16
                  sm:h-40
                  sm:w-40
                "
              />
            )}

            {/* =================================================
                ACTIVE SIDE LINE
            ================================================= */}

            <motion.div
              initial={false}
              animate={{
                scaleY: isCurrent ? 1 : 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                absolute
                bottom-0
                left-0
                top-0
                w-[2px]
                origin-top
                bg-blue-600
              "
            />

            {/* =================================================
                BACKGROUND NUMBER
            ================================================= */}

            <span
              className={`
                pointer-events-none
                absolute
                -right-1
                -top-3
                select-none
                font-mono
                text-[48px]
                font-black
                leading-none
                tracking-[-0.08em]
                transition-all
                duration-300

                sm:-top-4
                sm:text-[80px]

                ${
                  isCurrent
                    ? "text-blue-600/[0.07]"
                    : "text-slate-900/[0.025]"
                }
              `}
            >
              {step.num}
            </span>

            {/* =================================================
                STEP HEADER
            ================================================= */}

            <div
              className="
                relative
                z-10
                mb-5
                flex
                items-center
                justify-between
                sm:mb-8
              "
            >
              <span
                className={`
                  font-mono
                  text-[9px]
                  font-black
                  tracking-[0.12em]

                  sm:text-[11px]
                  sm:tracking-[0.15em]

                  ${
                    isCurrent
                      ? "text-blue-600"
                      : "text-slate-400"
                  }
                `}
              >
                {step.num}
              </span>

              <span
                className={`
                  h-1.5
                  w-1.5
                  shrink-0
                  rounded-full
                  transition-all
                  duration-300

                  ${
                    isCurrent
                      ? "animate-pulse bg-blue-600 shadow-[0_0_12px_rgba(37,99,235,0.7)]"
                      : "bg-slate-200"
                  }
                `}
              />
            </div>

            {/* =================================================
                CONTENT
            ================================================= */}

            <div
              className="
                relative
                z-10
                min-w-0
              "
            >
              {/* Phase Label */}

              <div
                className="
                  mb-2
                  flex
                  min-w-0
                  items-center
                  gap-1.5
                  sm:gap-2
                "
              >
                <span
                  className="
                    h-px
                    w-4
                    shrink-0
                    bg-blue-200
                    transition-all
                    duration-300
                    group-hover:w-6
                    sm:w-5
                    sm:group-hover:w-8
                  "
                />

                <span
                  className={`
                    min-w-0
                    truncate
                    font-mono
                    text-[6px]
                    font-bold
                    uppercase
                    tracking-[0.12em]

                    sm:text-[8px]
                    sm:tracking-[0.16em]

                    ${
                      isCurrent
                        ? "text-blue-600"
                        : "text-slate-400"
                    }
                  `}
                >
                  Phase {step.num}
                </span>
              </div>

              {/* Title */}

              <h4
                className={`
                  break-words
                  text-[13px]
                  font-black
                  leading-tight
                  tracking-[-0.02em]
                  transition-colors

                  sm:text-lg

                  ${
                    isCurrent
                      ? "text-[#0A1128]"
                      : "text-slate-800"
                  }
                `}
              >
                {step.title}
              </h4>

              {/* Description */}

              <p
                className="
                  mt-2
                  max-w-sm
                  break-words
                  text-[9px]
                  font-light
                  leading-[1.55]
                  text-slate-500

                  sm:text-xs
                  sm:leading-relaxed
                "
              >
                {step.desc}
              </p>
            </div>

            {/* =================================================
                BOTTOM METADATA
            ================================================= */}

            <div
              className="
                absolute
                bottom-0
                left-3
                right-3
                flex
                min-w-0
                items-center
                justify-between
                gap-1
                border-t
                border-slate-100
                py-2.5

                sm:left-5
                sm:right-5
                sm:py-3
              "
            >
              <span
                className="
                  min-w-0
                  truncate
                  font-mono
                  text-[5.5px]
                  uppercase
                  tracking-[0.1em]
                  text-slate-400

                  sm:text-[8px]
                  sm:tracking-[0.16em]
                "
              >
                NOVAVEY / {step.num}
              </span>

              <AnimatePresence mode="wait">
                {isCurrent ? (
                  <motion.span
                    key="selected"
                    initial={{
                      opacity: 0,
                      x: 5,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    exit={{
                      opacity: 0,
                      x: -5,
                    }}
                    className="
                      flex
                      shrink-0
                      items-center
                      gap-1
                      font-mono
                      text-[5.5px]
                      font-bold
                      uppercase
                      tracking-[0.1em]
                      text-blue-600

                      sm:gap-1.5
                      sm:text-[8px]
                      sm:tracking-[0.15em]
                    "
                  >
                    <span
                      className="
                        h-1
                        w-1
                        rounded-full
                        bg-blue-600
                      "
                    />

                    SELECTED
                  </motion.span>
                ) : (
                  <motion.span
                    key="ready"
                    initial={{
                      opacity: 0,
                    }}
                    animate={{
                      opacity: 1,
                    }}
                    className="
                      shrink-0
                      font-mono
                      text-[5.5px]
                      uppercase
                      tracking-[0.1em]
                      text-slate-300

                      sm:text-[8px]
                      sm:tracking-[0.15em]
                    "
                  >
                    READY
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* =================================================
                ACTIVE BOTTOM INDICATOR
            ================================================= */}

            <motion.div
              initial={false}
              animate={{
                opacity: isCurrent ? 1 : 0,
                scaleX: isCurrent ? 1 : 0,
              }}
              transition={{
                duration: 0.3,
              }}
              className="
                absolute
                bottom-0
                left-0
                right-0
                h-[2px]
                origin-left
                bg-blue-600
              "
            />
          </motion.div>
        );
      })}
    </div>

    {/* =========================================================
        PROCESS FOOTER
    ========================================================= */}

    <div
      className="
        mt-6
        flex
        items-center
        justify-center
        gap-2
        sm:mt-7
        sm:gap-3
      "
    >
      <span
        className="
          h-px
          w-6
          bg-slate-200
          sm:w-12
        "
      />

      <span
        className="
          whitespace-nowrap
          font-mono
          text-[6px]
          uppercase
          tracking-[0.14em]
          text-slate-400

          sm:text-[8px]
          sm:tracking-[0.2em]
        "
      >
        IDEA → STRATEGY → BUILD → GROW
      </span>

      <span
        className="
          h-px
          w-6
          bg-slate-200
          sm:w-12
        "
      />
    </div>
  </div>
</motion.div>

      </div>
    </section>
  );
}