"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Plus,
  Minus,
  Loader2,
  Sparkles,
  Code2,
  Cpu,
  Layers,
} from "lucide-react";

export default function Contact() {
  // Step-by-step interactive form state
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    budget: "Not sure yet",
    timeline: "Exploring",
    message: "",
  });
  
  // Real submission & validation states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [validationError, setValidationError] = useState("");

  // Horizontal "Who We Work With" hover states
  const [activeAudience, setActiveAudience] = useState<number | null>(null);

  // FAQ accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const audiences = [
    {
      num: "01",
      title: "FOUNDERS",
      desc: "Turning an idea into something people can use without assembling a large internal tech team.",
    },
    {
      num: "02",
      title: "STARTUPS",
      desc: "Building the fast, flexible MVP before scaling up the team and infrastructure.",
    },
    {
      num: "03",
      title: "BUSINESSES",
      desc: "Replacing outdated systems, upgrading digital tools, and modernizing workflows.",
    },
    {
      num: "04",
      title: "PRODUCT TEAMS",
      desc: "Adding senior engineering power and focused execution right when you need it.",
    },
  ];

  const stepsList = [
    { label: "01 — ABOUT YOU", id: 1 },
    { label: "02 — YOUR IDEA", id: 2 },
    { label: "03 — YOUR BUDGET", id: 3 },
    { label: "04 — TIMELINE & GO", id: 4 },
  ];

  const faqs = [
    {
      q: "Can you build from an idea?",
      a: "Yes! Many clients come to us with just a concept or rough notes. We help structure your requirements, define features, and build your first version.",
    },
    {
      q: "How much does it cost?",
      a: "Costs depend entirely on scope and complexity. We offer flexible options and work closely with you to find a practical approach that fits your stage.",
    },
    {
      q: "How long does it take?",
      a: "Small MVPs or websites can take a few weeks, while custom apps or AI integrations take longer. We provide clear, realistic timelines before starting.",
    },
    {
      q: "Can you work with existing code?",
      a: "Yes, we can audit, refactor, or build new features directly on top of your existing web, mobile, or backend codebases.",
    },
  ];

  const handleNext = () => {
    setValidationError("");
    if (currentStep === 1) {
      if (!formData.name.trim() || !formData.email.trim()) {
        setValidationError("Please enter your name and email to continue.");
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.message.trim()) {
        setValidationError("Please tell us a bit about your project idea.");
        return;
      }
    }
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    setValidationError("");
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");
    setErrorMessage("");

    if (!formData.name || !formData.email || !formData.message) {
      setValidationError("Please complete all required fields before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Real backend submission endpoint (e.g., Formspree, Resend, or API Route)
      // Replace with your actual endpoint or Formspree form ID (e.g., "https://formspree.io/f/your_form_id")
      const response = await fetch("https://formspree.io/f/novaveytech1", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message,
          _subject: `New Project Inquiry: ${formData.service} — ${formData.name}`,
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const data = await response.json();
        throw new Error(data?.error || "Failed to submit inquiry. Please try again.");
      }
    } catch (err: any) {
      // Fallback or explicit error message
      setErrorMessage(err.message || "Network error. Please email us directly at Novaveytech1@gmail.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative bg-white text-slate-900 font-sans overflow-hidden selection:bg-blue-600 selection:text-white">
      
      {/* BACKGROUND AMBIENT GLOW & SUBTLE GRID */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[700px] bg-gradient-to-tr from-blue-50/80 via-indigo-50/30 to-transparent blur-[140px] rounded-full pointer-events-none" />
      <div
        className="absolute inset-0 opacity-[0.25] pointer-events-none"
        style={{
          backgroundImage: `
          linear-gradient(rgba(37,99,235,.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(37,99,235,.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />


      {/* 01 — HERO SECTION (Editorial Left + Floating tech.png Visual Composition Right) */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20 md:pt-36 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 border border-blue-200 px-4 py-1.5 text-xs font-mono font-bold tracking-widest text-blue-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span>LET'S TALK</span>
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-slate-900">
            LET'S BUILD <br />
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 bg-clip-text text-transparent">
              SOMETHING REAL.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-medium max-w-xl leading-relaxed">
            Have an idea that doesn't exist yet? Tell us what you're thinking. We'll figure out the technology together.
          </p>

          <div className="pt-2">
            <a
              href="#builder"
              className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-blue-600/20 transition transform hover:-translate-y-0.5"
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>

        {/* Floating Technical Composition (Instead of a plain card) */}
        <div className="lg:col-span-5 relative flex items-center justify-center py-10">
          <div className="absolute w-[420px] h-[420px] bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-full max-w-md flex flex-col items-center justify-center p-8"
          >
            {/* Ambient orbital indicators */}
            <div className="absolute -top-4 left-12 font-mono text-[11px] font-bold text-blue-600 bg-blue-50/80 backdrop-blur-md px-3 py-1 rounded-full border border-blue-200 shadow-sm flex items-center gap-1.5">
              <Sparkles size={12} className="text-blue-500" />
              <span>IDEAS → CODE → PRODUCT</span>
            </div>

            <div className="absolute -bottom-2 right-8 font-mono text-[11px] font-bold text-slate-700 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-blue-200 shadow-sm flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span>NOVAVEY TECH</span>
            </div>

            {/* Central Visual Element (tech.png implementation with fallback to brand mark) */}
            <div className="relative group p-6 rounded-[36px] bg-gradient-to-b from-blue-50/60 via-white/80 to-indigo-50/40 border border-blue-200/70 shadow-2xl shadow-blue-600/10 backdrop-blur-xl flex flex-col items-center justify-center">
              <div className="absolute inset-0 rounded-[36px] bg-blue-600/5 opacity-0 group-hover:opacity-100 transition duration-500 pointer-events-none" />
              
              <div className="w-48 h-48 sm:w-56 sm:h-56 relative flex items-center justify-center">
                {/* Replace src with your actual asset path if hosted locally e.g. "/tech.png" */}
                <img
                  src="/tech.png"
                  alt="NovaVey Tech"
                  className="w-full h-full object-contain drop-shadow-xl transform transition duration-700 group-hover:scale-105"
                  onError={(e) => {
                    // Fallback to custom vector signature if image is missing
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.nextElementSibling;
                    if (fallback) (fallback as HTMLElement).style.display = "flex";
                  }}
                />
                <div className="hidden absolute inset-0 flex-col items-center justify-center text-center p-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 mb-3">
                    <Code2 size={32} />
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-900 tracking-wider">NOVAVEY CORE</span>
                </div>
              </div>

              {/* Tag pill footer */}
              <div className="flex items-center gap-2 pt-4 mt-2 border-t border-blue-100/80 w-full justify-center text-[11px] font-mono font-bold text-blue-700">
                <span>WEB</span>
                <span className="text-blue-300">•</span>
                <span>AI</span>
                <span className="text-blue-300">•</span>
                <span>MOBILE</span>
                <span className="text-blue-300">•</span>
                <span>SOFTWARE</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>


      {/* 02 — EDITORIAL STATEMENT (Second Giant Typography) */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-24 text-center border-t border-blue-100/60">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
            WE DON'T START <br />
            <span className="text-blue-600">WITH CODE.</span> <br />
            WE START WITH <br />
            <span className="text-slate-400">THE IDEA.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-medium max-w-2xl mx-auto pt-2 leading-relaxed">
            Whether it's a rough sketch, an MVP, an existing product, or a complex problem you want to solve — let's figure it out together.
          </p>
        </motion.div>
      </div>


      {/* 03 — HORIZONTAL STACKED TYPOGRAPHY (WHO WE BUILD FOR) */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 border-t border-blue-100/60">
        <div className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-wider">AUDIENCE</span>
              <h3 className="text-2xl sm:text-4xl font-black text-slate-900 mt-1">WHO IS NOVAVEY FOR?</h3>
            </div>
            <p className="text-xs text-slate-500 font-mono">Hover rows to explore focus areas</p>
          </div>

          <div className="divide-y divide-blue-100/80 border-t border-b border-blue-100/80">
            {audiences.map((item, idx) => {
              const isHovered = activeAudience === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveAudience(idx)}
                  onMouseLeave={() => setActiveAudience(null)}
                  className={`group py-8 px-4 sm:px-8 transition-all duration-300 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                    isHovered ? "bg-blue-50/50 pl-6 sm:pl-12" : "bg-transparent"
                  }`}
                >
                  <div className="flex items-baseline gap-6 sm:gap-10">
                    <span className={`font-mono text-sm font-bold transition-colors ${isHovered ? "text-blue-600" : "text-slate-400"}`}>
                      {item.num}
                    </span>
                    <h4 className="text-xl sm:text-3xl font-black tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h4>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 font-mono max-w-md leading-relaxed">
                    {item.desc}
                  </p>

                  <div className={`hidden lg:flex items-center gap-2 text-xs font-bold font-mono transition-transform duration-300 ${isHovered ? "translate-x-0 text-blue-600" : "translate-x-2 text-slate-400 opacity-0 group-hover:opacity-100"}`}>
                    <span>Explore</span>
                    <ArrowUpRight size={16} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>


      {/* 04 — INTERACTIVE PROJECT BUILDER (REAL SUBMISSION FORM) */}
      <div id="builder" className="relative z-10 max-w-6xl mx-auto px-6 py-24 border-t border-blue-100/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Title & Steps Tracker (Refined smaller title size) */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-wider">PROJECT BUILDER</span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Let's turn your idea <br />
                <span className="text-blue-600">into a plan.</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium">
                Complete the steps below to send your project inquiry straight to our inbox.
              </p>
            </div>

            <div className="space-y-2 pt-4">
              {stepsList.map((step) => (
                <div
                  key={step.id}
                  onClick={() => {
                    setCurrentStep(step.id);
                    setValidationError("");
                  }}
                  className={`cursor-pointer p-3.5 rounded-xl font-mono text-xs font-bold transition flex items-center justify-between border ${
                    currentStep === step.id
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20"
                      : "bg-slate-50 text-slate-600 border-blue-100 hover:bg-white"
                  }`}
                >
                  <span>{step.label}</span>
                  {currentStep > step.id && <CheckCircle2 size={14} className="text-emerald-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Right Form Card / Steps Container */}
          <div className="lg:col-span-7">
            <div className="rounded-[32px] border border-blue-100 bg-white p-8 sm:p-10 shadow-2xl shadow-blue-500/5 relative overflow-hidden">
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-16 text-center space-y-4"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 shadow-lg">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">Inquiry Ready to Send</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto font-mono leading-relaxed">
                    Thank you! Your project inquiry has been successfully sent to <strong className="text-blue-600">Novaveytech1@gmail.com</strong>. We will review your scope and get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setCurrentStep(1);
                      setFormData({
                        name: "",
                        email: "",
                        service: "Web Development",
                        budget: "Not sure yet",
                        timeline: "Exploring",
                        message: "",
                      });
                    }}
                    className="mt-4 px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs font-mono transition"
                  >
                    Submit Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Inline validation feedback error banner */}
                  {validationError && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono"
                    >
                      ⚠️ {validationError}
                    </motion.div>
                  )}

                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs font-mono"
                    >
                      ❌ {errorMessage}
                    </motion.div>
                  )}

                  <AnimatePresence mode="wait">
                    
                    {/* STEP 1: ABOUT YOU */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-xs font-bold text-blue-600">STEP 01</span>
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900">Let's start simple. What's your name and email?</h3>
                        </div>

                        <div className="space-y-4 pt-2">
                          <div className="space-y-2">
                            <label className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block">Your Name</label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Alex Morgan"
                              value={formData.name}
                              onChange={(e) => {
                                setFormData({ ...formData, name: e.target.value });
                                setValidationError("");
                              }}
                              className="w-full rounded-2xl border border-blue-100 bg-slate-50/50 px-5 py-4 text-xs font-mono text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 transition shadow-sm"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block">Your Email</label>
                            <input
                              type="email"
                              required
                              placeholder="e.g. alex@startup.com"
                              value={formData.email}
                              onChange={(e) => {
                                setFormData({ ...formData, email: e.target.value });
                                setValidationError("");
                              }}
                              className="w-full rounded-2xl border border-blue-100 bg-slate-50/50 px-5 py-4 text-xs font-mono text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 transition shadow-sm"
                            />
                          </div>
                        </div>

                        <div className="flex justify-end pt-4">
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider font-mono shadow-lg shadow-blue-600/20 transition"
                          >
                            <span>Continue</span>
                            <ChevronRight size={15} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: YOUR IDEA & SERVICE */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-xs font-bold text-blue-600">STEP 02</span>
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900">What are you building?</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {[
                            "Web Development",
                            "Mobile App",
                            "AI / Machine Learning",
                            "AI Agent / Automation",
                            "Custom Software",
                          ].map((srv) => (
                            <button
                              type="button"
                              key={srv}
                              onClick={() => setFormData({ ...formData, service: srv })}
                              className={`p-4 rounded-2xl border text-left font-mono text-xs font-bold transition flex items-center justify-between ${
                                formData.service === srv
                                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                  : "bg-slate-50/50 text-slate-700 border-blue-100 hover:bg-white"
                              }`}
                            >
                              <span>{srv}</span>
                              {formData.service === srv && <CheckCircle2 size={14} className="text-emerald-300" />}
                            </button>
                          ))}
                        </div>

                        <div className="space-y-2 pt-2">
                          <label className="text-[11px] font-mono font-bold text-slate-700 uppercase tracking-wider block">Tell us about your project idea *</label>
                          <textarea
                            required
                            rows={4}
                            placeholder="Describe your vision, goals, or key features..."
                            value={formData.message}
                            onChange={(e) => {
                              setFormData({ ...formData, message: e.target.value });
                              setValidationError("");
                            }}
                            className="w-full rounded-2xl border border-blue-100 bg-slate-50/50 p-4 text-xs font-mono text-slate-900 placeholder-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-600 resize-none transition shadow-sm"
                          />
                        </div>

                        <div className="flex justify-between pt-4">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs font-mono transition"
                          >
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider font-mono shadow-lg shadow-blue-600/20 transition"
                          >
                            <span>Continue</span>
                            <ChevronRight size={15} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: BUDGET */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-xs font-bold text-blue-600">STEP 03</span>
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900">What's your estimated budget range?</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {[
                            "Not sure yet",
                            "Under $500",
                            "$500 – $1,500",
                            "$1,500 – $5,000",
                            "$5,000+",
                          ].map((b) => (
                            <button
                              type="button"
                              key={b}
                              onClick={() => setFormData({ ...formData, budget: b })}
                              className={`p-4 rounded-2xl border text-left font-mono text-xs font-bold transition flex items-center justify-between ${
                                formData.budget === b
                                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                  : "bg-slate-50/50 text-slate-700 border-blue-100 hover:bg-white"
                              }`}
                            >
                              <span>{b}</span>
                              {formData.budget === b && <CheckCircle2 size={14} className="text-emerald-300" />}
                            </button>
                          ))}
                        </div>

                        <div className="flex justify-between pt-4">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs font-mono transition"
                          >
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={handleNext}
                            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider font-mono shadow-lg shadow-blue-600/20 transition"
                          >
                            <span>Continue</span>
                            <ChevronRight size={15} />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: TIMELINE & SEND */}
                    {currentStep === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        <div className="space-y-1">
                          <span className="font-mono text-xs font-bold text-blue-600">STEP 04</span>
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900">When would you like to start?</h3>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                          {[
                            "Exploring",
                            "As soon as possible",
                            "Within 1 month",
                            "1–3 months",
                          ].map((t) => (
                            <button
                              type="button"
                              key={t}
                              onClick={() => setFormData({ ...formData, timeline: t })}
                              className={`p-4 rounded-2xl border text-left font-mono text-xs font-bold transition flex items-center justify-between ${
                                formData.timeline === t
                                  ? "bg-blue-600 text-white border-blue-600 shadow-md"
                                  : "bg-slate-50/50 text-slate-700 border-blue-100 hover:bg-white"
                              }`}
                            >
                              <span>{t}</span>
                              {formData.timeline === t && <CheckCircle2 size={14} className="text-emerald-300" />}
                            </button>
                          ))}
                        </div>

                        <div className="p-4 rounded-2xl bg-blue-50/60 border border-blue-100 space-y-1 font-mono text-xs text-slate-600">
                          <p className="font-bold text-slate-900">Inquiry Summary:</p>
                          <p>• {formData.name || "Name not provided"} ({formData.email || "Email not provided"})</p>
                          <p>• {formData.service} • Budget: {formData.budget} • Timeline: {formData.timeline}</p>
                        </div>

                        <div className="flex justify-between items-center pt-4">
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs font-mono transition"
                          >
                            Back
                          </button>

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider font-mono shadow-xl shadow-blue-600/25 transition transform hover:-translate-y-0.5 disabled:opacity-50"
                          >
                            {isSubmitting ? (
                              <>
                                <Loader2 size={16} className="animate-spin" />
                                <span>Sending...</span>
                              </>
                            ) : (
                              <>
                                <span>Send Inquiry</span>
                                <ArrowRight size={15} />
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>


      {/* 05 — FAQ SECTION */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 border-t border-blue-100/60">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          <div className="md:col-span-5 space-y-4 md:sticky md:top-28">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-wider">FAQ</span>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
              STILL WONDERING?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-mono leading-relaxed">
              We're happy to answer any questions you have. There aren't any dumb ones when you're starting something new.
            </p>
          </div>

          <div className="md:col-span-7 space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-blue-100 bg-white shadow-sm overflow-hidden transition"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-900 hover:text-blue-600 transition"
                  >
                    <span className="text-sm flex items-center gap-3">
                      <span className="font-mono text-xs text-blue-600 bg-blue-50 border border-blue-200 px-2 py-1 rounded-md">
                        0{idx + 1}
                      </span>
                      {faq.q}
                    </span>
                    {isOpen ? <Minus size={16} className="text-blue-600" /> : <Plus size={16} className="text-slate-400" />}
                  </button>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-5 pb-5 pt-1 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed font-mono"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </div>


      {/* 06 — GIANT FINAL CTA */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-28 border-t border-blue-100/60 text-center">
        <div className="rounded-[40px] border border-blue-200/80 bg-gradient-to-b from-blue-50/70 via-white to-indigo-50/40 p-10 sm:p-20 shadow-2xl shadow-blue-500/10 relative overflow-hidden space-y-8">
          
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

          <div className="space-y-4 max-w-2xl mx-auto relative z-10">
            <span className="font-mono text-xs font-bold text-blue-600 tracking-widest uppercase">NOVAVEY TECH</span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight">
              YOUR NEXT PRODUCT <br />
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                COULD START HERE.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 font-mono">
              You bring the idea. We bring the technology.
            </p>
          </div>

          <div className="pt-4 relative z-10">
            <a
              href="#builder"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wide shadow-xl shadow-blue-600/25 transition transform hover:-translate-y-0.5"
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="pt-10 border-t border-blue-100 flex flex-wrap items-center justify-center gap-6 font-mono text-xs text-slate-500">
            <span>NOVAVEY TECH</span>
            <span>•</span>
            <span>WEB</span>
            <span>•</span>
            <span>AI</span>
            <span>•</span>
            <span>MOBILE</span>
            <span>•</span>
            <span>SOFTWARE</span>
          </div>

        </div>
      </div>

    </section>
  );
}