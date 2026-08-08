"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  ShieldAlert,
  Briefcase,
  Award,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Clock,
  Terminal,
  CheckCircle2,
  ShieldCheck,
  Cpu,
  Layers,
  Sparkles,
  Zap,
  MessageCircle,
  GraduationCap,
  Laptop,
  Rocket,
  Users,
} from "lucide-react";

interface CourseCategory {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  gradient: string;
  glowColor: string;
  duration: string;
  description: string;
  techStack: string[];
  deliverables: string[];
  metrics: { label: string; value: string }[];
  codeSnippet: string;
  architecturePoints: string[];
  ctaText: string;
}

const coursesData: CourseCategory[] = [
  {
    id: "web-development",
    step: "01",
    title: "Web Development",
    subtitle: "Core Course Track",
    icon: <Code2 className="w-5 h-5" />,
    gradient: "from-blue-600 via-indigo-600 to-blue-700",
    glowColor: "rgba(37, 99, 235, 0.35)",
    duration: "Comprehensive Course",
    description:
      "Learn how modern websites are built, how front-end layouts are structured, and how to create engaging, interactive user interfaces from scratch.",
    techStack: ["HTML5 / CSS3", "JavaScript (ES6+)", "React / Next.js", "Tailwind CSS"],
    deliverables: [
      "Modern Responsive Websites",
      "Dynamic User Interface Projects",
    ],
    metrics: [
      { label: "Skill Level", value: "Beginner to Pro" },
      { label: "Project Focus", value: "Real-world UI" },
    ],
    codeSnippet: `// Modern Responsive Component Structure
export function WebDevCourseCard() {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl">
      <h3 className="text-xl font-bold text-blue-600">Web Development</h3>
      <p className="text-slate-600">Build modern, responsive, and dynamic websites.</p>
    </div>
  );
}`,
    architecturePoints: [
      "Responsive Fluid Grid Systems",
      "Interactive Component Architecture",
    ],
    ctaText: "Enroll Now",
  },
  {
    id: "artificial-intelligence",
    step: "02",
    title: "Artificial Intelligence",
    subtitle: "Core Course Track",
    icon: <BrainCircuit className="w-5 h-5" />,
    gradient: "from-indigo-600 via-blue-700 to-cyan-600",
    glowColor: "rgba(79, 70, 229, 0.35)",
    duration: "Comprehensive Course",
    description:
      "Learn how AI works, build simple machine-learning models, and understand how AI is used to solve real-world problems.",
    techStack: ["Python", "Scikit-Learn", "Machine Learning", "Data Analysis"],
    deliverables: [
      "AI Predictive Models",
      "Data Processing Scripts",
    ],
    metrics: [
      { label: "Focus Areas", value: "ML & AI Models" },
      { label: "Application", value: "Real-World Data" },
    ],
    codeSnippet: `# Machine Learning Model Setup
from sklearn.linear_model import LogisticRegression

ai_model = LogisticRegression()
ai_model.fit(training_data, target_labels)
predictions = ai_model.predict(test_data)`,
    architecturePoints: [
      "Supervised & Unsupervised Learning",
      "Predictive Data Modeling",
    ],
    ctaText: "Enroll Now",
  },
  {
    id: "cyber-security",
    step: "03",
    title: "Cyber Security",
    subtitle: "Core Course Track",
    icon: <ShieldAlert className="w-5 h-5" />,
    gradient: "from-blue-700 via-sky-600 to-blue-800",
    glowColor: "rgba(2, 132, 199, 0.35)",
    duration: "Comprehensive Course",
    description:
      "Learn how digital systems are protected, how security threats are identified, and how organizations defend their data and networks.",
    techStack: ["Network Security", "Threat Analysis", "Vulnerability Testing", "Defense Protocols"],
    deliverables: [
      "System Defense Audits",
      "Threat Mitigation Strategies",
    ],
    metrics: [
      { label: "Security Standards", value: "Industry Best Practices" },
      { label: "Scope", value: "Digital Infrastructure" },
    ],
    codeSnippet: `// Security Mitigation Middleware Example
function verifySecureConnection(req, res, next) {
  if (!req.secure) {
    return res.status(403).send("Insecure connection blocked.");
  }
  next();
}`,
    architecturePoints: [
      "Threat Mitigation Frameworks",
      "Network Infrastructure Defense",
    ],
    ctaText: "Enroll Now",
  },
  {
    id: "internships",
    step: "04",
    title: "Unpaid & Paid Internships",
    subtitle: "Experience & Growth Track",
    icon: <Briefcase className="w-5 h-5" />,
    gradient: "from-sky-600 via-blue-800 to-indigo-900",
    glowColor: "rgba(14, 165, 233, 0.35)",
    duration: "Hands-on Program",
    description:
      "Gain practical, real-world experience and learn directly from industry professionals. Top performers unlock paid internship opportunities.",
    techStack: ["Real-World Projects", "Agile Workflows", "Mentorship", "Team Collaboration"],
    deliverables: [
      "Industry Project Portfolio",
      "Paid Internship Opportunities (Top Performers)",
    ],
    metrics: [
      { label: "Experience", value: "Practical Training" },
      { label: "Mentorship", value: "Industry Professionals" },
    ],
    codeSnippet: `// Internship Milestone Tracking
const internshipProgram = {
  type: "Unpaid / Paid Options",
  eligibility: "Top Performers Get Paid Track",
  mentorGuidance: true
};`,
    architecturePoints: [
      "Practical Industry Workflow Integration",
      "Performance-Based Upgrades",
    ],
    ctaText: "Apply Now",
  },
  {
    id: "permanent-role",
    step: "05",
    title: "Permanent Role",
    subtitle: "Career Placement Track",
    icon: <Award className="w-5 h-5" />,
    gradient: "from-blue-800 via-indigo-900 to-[#0A1128]",
    glowColor: "rgba(30, 27, 75, 0.35)",
    duration: "Career Placement",
    description:
      "Outstanding performers receive direct offers for permanent roles, solidifying a stable career path with NovaVey Tech.",
    techStack: ["Career Placement", "Professional Development", "Long-term Growth"],
    deliverables: [
      "Permanent Job Offer (Outstanding Performers)",
      "Career Acceleration Support",
    ],
    metrics: [
      { label: "Placement", value: "Direct Offer" },
      { label: "Candidate Tier", value: "Outstanding Performers" },
    ],
    codeSnippet: `// Career Placement Offer Structure
const careerOffer = {
  status: "Permanent Employment",
  target: "Outstanding Performers",
  company: "NovaVey Tech"
};`,
    architecturePoints: [
      "Direct Corporate Placement",
      "Long-term Professional Path",
    ],
    ctaText: "Join Track",
  },
];

export function LearningRoadmap() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeTab, setActiveTab] = useState<"overview" | "code" | "arch">(
    "overview"
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: false, amount: 0.2 });

  const SLIDE_DURATION = 7000;

  const goToNext = useCallback(() => {
    setDirection(1);
    setActiveStep((prev) => (prev + 1) % coursesData.length);
  }, []);

  const goToPrev = useCallback(() => {
    setDirection(-1);
    setActiveStep(
      (prev) => (prev - 1 + coursesData.length) % coursesData.length
    );
  }, []);

  // Autoplay Controller
  useEffect(() => {
    if (!isPlaying || !isInView) return;
    const interval = setInterval(() => {
      goToNext();
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, [isPlaying, isInView, goToNext]);

  // Keyboard Control Handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isInView) return;
      if (e.key === "ArrowRight") goToNext();
      if (e.key === "ArrowLeft") goToPrev();
      if (e.key === " ") {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isInView, goToNext, goToPrev]);

  const currentData = coursesData[activeStep];

  // Real WhatsApp Redirect Function with official number 03245586365
  const handleWhatsAppRedirect = (title: string) => {
    const phoneNumber = "923245586365"; 
    const message = encodeURIComponent(`Hi NovaVey Tech, I am interested in enrolling in the ${title} track. Please guide me through the process!`);
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
      scale: 0.95,
      filter: "blur(12px)",
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
      scale: 0.95,
      filter: "blur(12px)",
      transition: {
        duration: 0.4,
        ease: [0.7, 0, 0.84, 0],
      },
    }),
  };

  return (
    <motion.section
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.8 }}
      className="relative mt-12 w-full max-w-7xl mx-auto overflow-hidden rounded-3xl border border-slate-200/90 bg-white/80 p-4 sm:p-8 md:p-12 text-slate-900 shadow-2xl shadow-blue-500/10 backdrop-blur-2xl font-sans"
    >
      {/* Background Interactive Radial Grid */}
      <div
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 1px 1px, rgba(0, 82, 255, 0.15) 1px, transparent 0)
          `,
          backgroundSize: "32px 32px",
        }}
      />

      {/* HEADER SECTION */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-4 py-1.5 text-xs font-mono font-bold tracking-wider text-[#0052FF] shadow-sm backdrop-blur-md">
          <span className="flex h-2 w-2 rounded-full bg-[#0052FF] animate-ping" />
          <span className="text-[11px] uppercase tracking-widest">[NOVAVEY_TECH]</span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-700">Courses & Career Benefits</span>
        </div>

        <h2 className="mt-4 text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-[#0A1128]">
          Explore Our{" "}
          <span className="bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-600 bg-clip-text text-transparent">
            Courses & Benefits
          </span>
        </h2>

        <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 max-w-2xl leading-relaxed">
          Future-focused courses designed to build skills, create opportunities, and shape your career with NovaVey Tech.
        </p>
      </div>

      {/* CATEGORY BUTTON CONTROLLER */}
      <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
        <div className="hidden md:flex items-center gap-2 overflow-x-auto no-scrollbar">
          {coursesData.map((item, idx) => {
            const isActive = activeStep === idx;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setDirection(idx > activeStep ? 1 : -1);
                  setActiveStep(idx);
                }}
                className={`group relative flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                  isActive
                    ? "text-[#0052FF] bg-blue-50/90 shadow-inner"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/60"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-mono font-bold transition-all ${
                    isActive
                      ? "bg-[#0052FF] text-white shadow-md shadow-blue-500/20"
                      : "bg-slate-200 text-slate-600 group-hover:bg-slate-300"
                  }`}
                >
                  {item.step}
                </span>
                <span className="whitespace-nowrap">{item.title}</span>

                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-[#0052FF]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Playback & Slide Navigation Controls */}
        <div className="flex items-center justify-between w-full md:w-auto gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-[#0052FF]"
              title={isPlaying ? "Pause Slideshow (Space)" : "Play Slideshow (Space)"}
            >
              {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
            </button>

            <div className="flex items-center gap-1.5 px-2">
              <button
                onClick={goToPrev}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-[#0052FF]"
                title="Previous (Left Arrow)"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={goToNext}
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-blue-300 hover:text-[#0052FF]"
                title="Next (Right Arrow)"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-mono text-xs font-bold text-slate-500">
              0{activeStep + 1} / 0{coursesData.length}
            </span>
          </div>
        </div>
      </div>

      {/* AUTOPLAY PROGRESS INDICATOR */}
      <div className="relative h-1 w-full overflow-hidden rounded-full bg-slate-100 my-4 z-10">
        <motion.div
          key={`${activeStep}-${isPlaying}`}
          initial={{ width: "0%" }}
          animate={{ width: isPlaying ? "100%" : "0%" }}
          transition={{
            duration: isPlaying ? SLIDE_DURATION / 1000 : 0,
            ease: "linear",
          }}
          className="h-full bg-gradient-to-r from-[#0052FF] via-indigo-600 to-sky-500"
        />
      </div>

      {/* SLIDE STAGE CONTENT */}
      <div className="relative z-10 mt-6">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentData.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-3xl border border-blue-100/80 bg-gradient-to-br from-white/90 via-white/75 to-blue-50/40 p-6 sm:p-8 md:p-10 shadow-xl shadow-blue-500/5 backdrop-blur-2xl"
          >
            {/* LEFT BENTO CONTAINER: Identity & Details */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${currentData.gradient} text-white shadow-lg shadow-blue-500/20`}
                    >
                      {currentData.icon}
                    </div>
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0052FF]">
                        Offering {currentData.step} • {currentData.subtitle}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-bold text-[#0A1128] tracking-tight">
                        {currentData.title}
                      </h3>
                    </div>
                  </div>

                  <div className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-slate-100 px-3 py-1 text-xs font-mono font-semibold text-slate-700">
                    <Clock size={13} className="text-[#0052FF]" />
                    <span>{currentData.duration}</span>
                  </div>
                </div>

                <p className="mt-4 text-xs sm:text-sm md:text-base leading-relaxed text-slate-600">
                  {currentData.description}
                </p>

                {/* Who Is This For? Small Section */}
                <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white/70 p-4 shadow-sm backdrop-blur-sm">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2.5">
                    // Who Is This For?
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    <div className="flex items-center gap-2">
                      <GraduationCap size={15} className="text-[#0052FF] shrink-0" />
                      <span>Students starting tech journey</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Laptop size={15} className="text-[#0052FF] shrink-0" />
                      <span>Beginners with no prior experience</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Rocket size={15} className="text-[#0052FF] shrink-0" />
                      <span>Developers improving skills</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={15} className="text-[#0052FF] shrink-0" />
                      <span>Students seeking internships</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* View Mode Toggle Sub-Tabs */}
              <div className="flex items-center gap-2 border-b border-slate-200/80 pb-2">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === "overview"
                      ? "bg-[#0052FF] text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Layers size={13} />
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab("code")}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === "code"
                      ? "bg-[#0052FF] text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Code2 size={13} />
                  Technical Preview
                </button>
                <button
                  onClick={() => setActiveTab("arch")}
                  className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                    activeTab === "arch"
                      ? "bg-[#0052FF] text-white shadow-md shadow-blue-500/20"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  <Cpu size={13} />
                  Course Highlights
                </button>
              </div>

              {/* TAB CONTENT PANEL */}
              <div className="min-h-[140px]">
                {activeTab === "overview" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        What You'll Learn
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {currentData.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white/90 px-3 py-1.5 text-xs font-medium text-slate-800 shadow-sm"
                          >
                            <Zap size={13} className="text-[#0052FF]" />
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                        What You'll Be Able To Do
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {currentData.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-xs font-medium text-slate-800"
                          >
                            <CheckCircle2
                              size={15}
                              className="text-[#0052FF] shrink-0"
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "code" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="rounded-xl bg-slate-900 p-3.5 font-mono text-xs text-slate-200 shadow-inner overflow-x-auto"
                  >
                    <pre className="text-[11px] leading-relaxed text-blue-300">
                      <code>{currentData.codeSnippet}</code>
                    </pre>
                  </motion.div>
                )}

                {activeTab === "arch" && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-2"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Course Highlights
                    </span>
                    {currentData.architecturePoints.map((point) => (
                      <div
                        key={point}
                        className="flex items-center gap-2.5 rounded-lg border border-blue-100 bg-blue-50/50 p-2.5 text-xs font-medium text-slate-800"
                      >
                        <Sparkles size={14} className="text-[#0052FF] shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </div>
            </div>

            {/* RIGHT BENTO CONTAINER: Interactive Execution Card */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200/80 bg-slate-900/95 p-5 text-white shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

              {/* Terminal Titlebar */}
              <div className="relative z-10 flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal size={16} className="text-blue-400" />
                  <span className="font-mono text-xs font-bold text-slate-300">
                    NOVAVEY • PROGRAM DETAILS
                  </span>
                </div>
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                </div>
              </div>

              {/* Target Metrics */}
              <div className="relative z-10 my-auto py-2 space-y-3">
                <span className="text-[10px] font-mono font-bold tracking-widest text-blue-400 uppercase block">
                  // Program Highlights
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {currentData.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-slate-800 bg-slate-800/60 p-3 backdrop-blur-sm"
                    >
                      <div className="text-sm sm:text-base font-bold text-white">
                        {m.value}
                      </div>
                      <div className="mt-1 text-[10px] font-medium uppercase tracking-wider text-slate-400">
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Badge & Prominent WhatsApp CTA Button */}
              <div className="relative z-10 pt-3 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck size={14} /> NovaVey Certified
                </span>
                <button
                  onClick={() => handleWhatsAppRedirect(currentData.title)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-sans font-bold shadow-lg shadow-emerald-600/30 hover:bg-emerald-500 transition active:scale-95"
                >
                  <MessageCircle size={16} />
                  {currentData.ctaText} on WhatsApp
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* HOW IT WORKS STRIP */}
      <div className="relative z-10 mt-8 rounded-2xl border border-blue-100/80 bg-gradient-to-r from-blue-50/80 via-indigo-50/40 to-blue-50/80 p-5 shadow-sm backdrop-blur-md">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#0052FF]">
            // How It Works
          </span>
          <span className="text-[11px] font-mono text-slate-500 font-semibold hidden sm:inline">
            Learn → Practice → Internship → Career
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-3 border border-slate-200/60 shadow-xs">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052FF] text-white font-mono text-xs font-bold shadow-sm">
              01
            </span>
            <div>
              <div className="text-xs font-bold text-[#0A1128]">Choose a Track</div>
              <div className="text-[11px] text-slate-500">Select your ideal path</div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-3 border border-slate-200/60 shadow-xs">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052FF] text-white font-mono text-xs font-bold shadow-sm">
              02
            </span>
            <div>
              <div className="text-xs font-bold text-[#0A1128]">Learn & Build</div>
              <div className="text-[11px] text-slate-500">Master core concepts</div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-3 border border-slate-200/60 shadow-xs">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052FF] text-white font-mono text-xs font-bold shadow-sm">
              03
            </span>
            <div>
              <div className="text-xs font-bold text-[#0A1128]">Gain Experience</div>
              <div className="text-[11px] text-slate-500">Unlock internships</div>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-white/80 p-3 border border-slate-200/60 shadow-xs">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0052FF] text-white font-mono text-xs font-bold shadow-sm">
              04
            </span>
            <div>
              <div className="text-xs font-bold text-[#0A1128]">Grow With NovaVey</div>
              <div className="text-[11px] text-slate-500">Secure permanent role</div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE NAV DOTS */}
      <div className="mt-6 flex md:hidden items-center justify-center gap-2 z-10 relative">
        {coursesData.map((_, idx) => (
          <button
            key={idx}
            onClick={() => {
              setDirection(idx > activeStep ? 1 : -1);
              setActiveStep(idx);
            }}
            className={`h-2 rounded-full transition-all duration-300 ${
              activeStep === idx ? "w-8 bg-[#0052FF]" : "w-2 bg-slate-300"
            }`}
          />
        ))}
      </div>
    </motion.section>
  );
}

export default LearningRoadmap;