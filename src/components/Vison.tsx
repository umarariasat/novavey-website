"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type TabKey = "build" | "empower" | "connect" | "reach";

type ContentItem = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
};

type Tab = {
  key: TabKey;
  number: string;
  title: string;
  label: string;
};

const contentMap: Record<TabKey, ContentItem> = {
  build: {
    number: "01",
    title: "BUILD",
    subtitle: "Turning ambitious ideas into real technology.",
    description:
      "We engineer products, intelligent systems, and digital experiences designed to solve meaningful problems — not fill another corner of the internet.",
    tags: [
      "PRODUCT ENGINEERING",
      "AI SYSTEMS",
      "DIGITAL PRODUCTS",
    ],
  },

  empower: {
    number: "02",
    title: "EMPOWER",
    subtitle: "Turning potential into technical capability.",
    description:
      "We move beyond passive learning. Our goal is to cultivate people who can think critically, build independently, and turn knowledge into execution.",
    tags: [
      "TECHNICAL GROWTH",
      "MENTORSHIP",
      "REAL-WORLD EXECUTION",
    ],
  },

  connect: {
    number: "03",
    title: "CONNECT",
    subtitle: "Where talent, ideas, and opportunity converge.",
    description:
      "We are creating an ecosystem where students, developers, mentors, founders, and companies can exchange knowledge, collaborate, and create momentum together.",
    tags: [
      "TALENT NETWORK",
      "COLLABORATION",
      "ECOSYSTEM",
    ],
  },

  reach: {
    number: "04",
    title: "REACH",
    subtitle: "Building beyond the boundaries of our beginning.",
    description:
      "NovaVey is designed to evolve — from an emerging team into products, partnerships, research, and opportunities with a much larger global footprint.",
    tags: [
      "GLOBAL EXPANSION",
      "R&D",
      "STRATEGIC PARTNERSHIPS",
    ],
  },
};

const tabs: Tab[] = [
  {
    key: "build",
    number: "01",
    title: "BUILD",
    label: "Technology",
  },
  {
    key: "empower",
    number: "02",
    title: "EMPOWER",
    label: "Capability",
  },
  {
    key: "connect",
    number: "03",
    title: "CONNECT",
    label: "Ecosystem",
  },
  {
    key: "reach",
    number: "04",
    title: "REACH",
    label: "Expansion",
  },
];

export default function Vision() {
  const [activeTab, setActiveTab] = useState<TabKey>("build");
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);

  const current = contentMap[activeTab];

  // =====================================================
  // AUTO CHANGE TABS
  // =====================================================

  useEffect(() => {
    const timer = setTimeout(() => {
      const currentIndex = tabs.findIndex(
        (tab) => tab.key === activeTab
      );

      const nextIndex = (currentIndex + 1) % tabs.length;

      setActiveTab(tabs[nextIndex].key);
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [activeTab]);

  // =====================================================
  // TYPING EFFECT
  // =====================================================

  useEffect(() => {
    const text = contentMap[activeTab].subtitle;

    setDisplayText("");
    setIsTyping(true);

    let index = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const typeNextCharacter = () => {
      if (index < text.length) {
        index += 1;

        setDisplayText(text.slice(0, index));

        timer = setTimeout(typeNextCharacter, 40);
      } else {
        setIsTyping(false);
      }
    };

    typeNextCharacter();

    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [activeTab]);

  return (
    <section className="relative overflow-hidden py-12 sm:py-20 px-4 sm:px-6">
      {/* =====================================================
          BACKGROUND GRID
      ===================================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          opacity-[0.18]
        "
        style={{
          backgroundImage: `
            linear-gradient(
              rgba(0,82,255,0.035) 1px,
              transparent 1px
            ),
            linear-gradient(
              90deg,
              rgba(0,82,255,0.035) 1px,
              transparent 1px
            )
          `,
          backgroundSize: "40px 40px sm:56px sm:56px",
        }}
      />

      {/* =====================================================
          TECHNOLOGY LINE — RIGHT SIDE (Hidden on small mobile)
      ===================================================== */}

      <motion.div
        aria-hidden="true"
        initial={{
          opacity: 0,
          x: 100,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          scale: 1,
        }}
        transition={{
          duration: 1.4,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
        }}
        className="
          pointer-events-none
          absolute
          right-[-140px]
          top-[5%]
          z-0
          hidden
          h-[700px]
          w-[700px]
          lg:block
        "
      >
        <div
          aria-hidden="true"
          className="
            absolute
            inset-[15%]
            rounded-full
            bg-blue-500/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            h-full
            w-full
            bg-[#0052FF]
            opacity-[0.22]
          "
          style={{
            maskImage: "url('/images/tech.png')",
            WebkitMaskImage: "url('/images/tech.png')",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskSize: "contain",
            WebkitMaskSize: "contain",
          }}
        />
      </motion.div>

      {/* =====================================================
          TECHNOLOGY LINE — LEFT / OPPOSITE SIDE (Hidden on small mobile)
      ===================================================== */}

      <motion.div
        aria-hidden="true"
        initial={{
          opacity: 0,
          x: -100,
          scale: 0.88,
          rotate: 180,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          scale: 1,
          rotate: 180,
        }}
        transition={{
          duration: 1.6,
          delay: 0.15,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
        }}
        className="
          pointer-events-none
          absolute
          left-[-180px]
          bottom-[3%]
          z-0
          hidden
          h-[560px]
          w-[560px]
          lg:block
        "
      >
        <div
          aria-hidden="true"
          className="
            absolute
            inset-[18%]
            rounded-full
            bg-blue-500/8
            blur-3xl
          "
        />

        <div
          className="
            relative
            h-full
            w-full
            bg-[#0052FF]
            opacity-[0.20]
          "
          style={{
            maskImage: "url('/images/tech.png')",
            WebkitMaskImage: "url('/images/tech.png')",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskSize: "contain",
            WebkitMaskSize: "contain",
          }}
        />
      </motion.div>

      {/* =====================================================
          HEADER SECTION
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 18,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.65,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
        }}
        className="relative z-10 mx-auto mb-8 sm:mb-10 max-w-4xl"
      >
        <div className="flex items-center justify-between border-b border-blue-100 pb-3 sm:pb-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="font-mono text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.18em] text-[#0052FF]">
              [NOVAVEY_TECH]
            </span>

            <span className="h-3.5 w-px bg-blue-200" />

            <span className="font-mono text-[8px] sm:text-[10px] font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-slate-400">
              Vision & Future
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden font-mono text-[9px] font-medium uppercase tracking-widest text-slate-400 sm:block">
              2026+
            </span>

            <span className="flex items-center gap-1.5 font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-[#0052FF]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0052FF]" />
              ACTIVE
            </span>
          </div>
        </div>

        <div className="mt-5 sm:mt-7">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0A1128]">
            We're Not Done{" "}
            <span className="bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              Building.
            </span>
          </h2>

          <p className="mt-2.5 sm:mt-3 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-slate-600">
            The beginning is only the first version. We're building technology,
            capability, connections, and opportunities for what's next.
          </p>
        </div>
      </motion.div>

      {/* =====================================================
          MONITOR
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
          scale: 0.99,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
        viewport={{
          once: true,
        }}
        className="
          relative
          z-10
          mx-auto
          max-w-4xl
        "
      >
        <div
          className="
            pointer-events-none
            absolute
            -bottom-8
            left-1/2
            h-20
            w-[60%]
            -translate-x-1/2
            rounded-full
            bg-blue-500/10
            blur-3xl
          "
        />

        <div
          className="
            relative
            rounded-2xl
            sm:rounded-[2rem]
            border
            border-blue-200
            bg-blue-50/40
            p-1
            sm:p-2.5
            shadow-[0_25px_60px_-25px_rgba(15,23,42,0.25)]
          "
        >
          <div
            className="
              overflow-hidden
              rounded-xl
              sm:rounded-[1.6rem]
              border
              border-blue-100
              bg-white
            "
          >
            {/* =================================================
                TOP BAR
            ================================================= */}

            <div
              className="
                flex
                h-10
                sm:h-12
                items-center
                justify-between
                border-b
                border-blue-100
                px-3
                sm:px-6
              "
            >
              <div className="flex items-center gap-2 sm:gap-2.5">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-200" />
                  <span className="h-2 w-2 rounded-full bg-blue-300" />
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                </div>

                <div className="h-3.5 w-px bg-blue-100" />

                <span className="font-mono text-[9px] sm:text-[9px] font-bold tracking-[0.18em] text-blue-500">
                  NOVAVEY
                </span>
              </div>

              <span className="font-mono text-[8px] sm:text-[9px] font-medium tracking-widest text-blue-300">
                VISION / 01
              </span>
            </div>

            {/* =================================================
                SCREEN CONTENT
            ================================================= */}

            <div
              className="
                relative
                px-4
                py-5
                sm:px-8
                sm:py-9
                md:px-10
              "
            >
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -right-32
                  top-10
                  h-72
                  w-72
                  rounded-full
                  bg-blue-500/10
                  blur-3xl
                "
              />

              {/* =================================================
                  MAIN STATEMENT
              ================================================= */}

              <div className="relative z-10 mb-6 sm:mb-7">
                <div className="mb-2 sm:mb-3 flex items-center gap-2 font-mono text-[8px] sm:text-[9px] font-bold tracking-[0.18em] text-slate-400">
                  <span className="text-[#0052FF]">+</span>
                  <span>NOVAVEY / DIRECTION</span>
                </div>

                <div className="min-h-[48px] sm:min-h-[58px] max-w-3xl">
                  <h3 className="text-xl sm:text-3xl md:text-4xl font-black leading-[1.12] sm:leading-[1.08] tracking-[-0.035em] text-slate-950">
                    {displayText}

                    {isTyping && (
                      <motion.span
                        animate={{
                          opacity: [1, 0, 1],
                        }}
                        transition={{
                          duration: 0.75,
                          repeat: Infinity,
                        }}
                        className="
                          ml-1
                          inline-block
                          h-[0.8em]
                          w-[2px]
                          translate-y-[2px]
                          rounded-full
                          bg-[#0052FF]
                        "
                      />
                    )}
                  </h3>
                </div>
              </div>

              <div className="relative z-10 mb-4 sm:mb-5 h-px w-full bg-blue-100" />

              {/* =================================================
                  PILLARS (Responsive Grid: 2 cols on mobile, 4 on desktop)
              ================================================= */}

              <div className="relative z-20 grid grid-cols-2 gap-2 sm:gap-2.5 lg:grid-cols-4">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.key;

                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setActiveTab(tab.key)}
                      className={`
                        group
                        relative
                        min-h-[105px]
                        sm:min-h-[120px]
                        overflow-hidden
                        rounded-xl
                        border
                        p-3
                        sm:p-4
                        text-left
                        transition-all
                        duration-300
                        ${
                          isActive
                            ? "border-blue-500 bg-blue-50 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/20"
                            : "border-blue-200 bg-white hover:border-blue-400 hover:bg-blue-50/50"
                        }
                      `}
                    >
                      <motion.div
                        initial={false}
                        animate={{
                          width: isActive ? "100%" : "0%",
                        }}
                        transition={{
                          duration: 0.3,
                        }}
                        className="absolute left-0 top-0 h-[3px] bg-[#0052FF]"
                      />

                      <div className="flex items-center justify-between">
                        <span
                          className={
                            isActive
                              ? "font-mono text-[9px] font-bold tracking-widest text-[#0052FF]"
                              : "font-mono text-[9px] font-bold tracking-widest text-blue-400"
                          }
                        >
                          {tab.number}
                        </span>

                        <span
                          className={
                            isActive
                              ? "text-xs sm:text-sm text-[#0052FF]"
                              : "text-xs sm:text-sm text-blue-400 transition-transform group-hover:translate-x-1"
                          }
                        >
                          →
                        </span>
                      </div>

                      <div className="mt-3 sm:mt-5">
                        <div
                          className={
                            isActive
                              ? "text-xs font-black tracking-tight text-blue-700 sm:text-sm"
                              : "text-xs font-black tracking-tight text-blue-600 sm:text-sm"
                          }
                        >
                          {tab.title}
                        </div>

                        <div
                          className={
                            isActive
                              ? "mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-medium text-blue-500"
                              : "mt-0.5 sm:mt-1 text-[9px] sm:text-[10px] font-medium text-blue-400"
                          }
                        >
                          {tab.label}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* =================================================
                  ACTIVE CONTENT
              ================================================= */}

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{
                    opacity: 0,
                    y: 8,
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
                    duration: 0.25,
                  }}
                  className="
                    relative
                    z-10
                    mt-4
                    sm:mt-5
                    border-t
                    border-blue-100
                    pt-4
                    sm:pt-5
                  "
                >
                  <div className="grid gap-4 sm:gap-5 md:grid-cols-[1fr_auto] md:items-end">
                    <div className="max-w-xl">
                      <div className="mb-1.5 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0052FF]" />

                        <span className="font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.16em] text-[#0052FF]">
                          {current.number} / {current.title}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base md:text-lg font-black tracking-tight text-slate-950">
                        {current.subtitle}
                      </h4>

                      <p className="mt-1.5 sm:mt-2 text-xs leading-5 sm:leading-6 text-slate-500 sm:text-sm">
                        {current.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 md:max-w-[260px] md:justify-end">
                      {current.tags.map((tag) => (
                        <span
                          key={tag}
                          className="
                            rounded-full
                            border
                            border-blue-200
                            bg-blue-50
                            px-2 sm:px-2.5
                            py-0.5 sm:py-1
                            font-mono
                            text-[8px]
                            font-bold
                            tracking-wider
                            text-blue-600
                          "
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* =================================================
                BOTTOM METADATA
            ================================================= */}

            <div
              className="
                flex
                items-center
                justify-between
                border-t
                border-blue-100
                px-3
                sm:px-6
                py-2
                sm:py-2.5
              "
            >
              <span className="font-mono text-[7px] sm:text-[8px] font-medium tracking-widest text-blue-300">
                NOVAVEY / FUTURE SYSTEM
              </span>

              <span className="flex items-center gap-1.5 font-mono text-[7px] sm:text-[8px] font-bold tracking-widest text-[#0052FF]">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0052FF]" />
                IN PROGRESS
              </span>
            </div>
          </div>
        </div>

        {/* =====================================================
            MONITOR STAND (Hidden or scaled down on very small screens if necessary)
        ===================================================== */}

        <div className="relative z-0 flex flex-col items-center">
          <div className="h-7 sm:h-9 w-12 sm:w-16 bg-gradient-to-b from-blue-100 to-blue-200 shadow-sm" />
          <div className="h-2 w-24 sm:w-32 md:w-44 rounded-full bg-blue-300 shadow-[0_5px_15px_-5px_rgba(37,99,235,0.35)]" />
        </div>
      </motion.div>

      {/* =====================================================
          CLOSING
      ===================================================== */}

      <motion.div
        initial={{
          opacity: 0,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.65,
        }}
        viewport={{
          once: true,
        }}
        className="
          relative
          z-10
          mx-auto
          mt-8
          sm:mt-10
          max-w-2xl
          text-center
          px-2
        "
      >
        <p className="text-base sm:text-lg md:text-xl font-black tracking-tight text-slate-800">
          The roadmap is bigger than the beginning.
        </p>

        <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
          And we're building toward it, one system at a time.
        </p>

        <div className="mx-auto mt-3 sm:mt-4 h-1 w-8 sm:w-9 rounded-full bg-[#0052FF]" />
      </motion.div>
    </section>
  );
}