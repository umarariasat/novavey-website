"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Loader2,
  Plus,
  Minus,
  Sparkles,
} from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    timeline: "Next 1–3 months",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const services = ["Web Development", "Mobile App", "AI & ML", "Software / Custom"];
  const timelines = ["ASAP", "Next 1–3 months", "Exploring"];

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setValidationError("Please fill out all required fields.");
      return;
    }
    if (!validateEmail(formData.email)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      const whatsappNumber = "923001234567"; // Replace with your actual WhatsApp number

      const text = 
        `*New Project Inquiry — NovaVey*\n\n` +
        `*Name:* ${formData.name}\n` +
        `*Email:* ${formData.email}\n` +
        `*Service:* ${formData.service}\n` +
        `*Timeline:* ${formData.timeline}\n\n` +
        `*Message:*\n${formData.message}`;

      const encodedText = encodeURIComponent(text);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

      await new Promise((resolve) => setTimeout(resolve, 500));
      window.open(whatsappUrl, "_blank");

      setIsSubmitted(true);
    } catch (err: any) {
      setValidationError("Failed to open WhatsApp. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "Can you build from an idea?",
      a: "Yes. Many of our clients come to us with just a concept or rough notes. We help structure requirements, design the UX, and build your product from scratch.",
    },
    {
      q: "How much does a project cost?",
      a: "Costs depend entirely on scope, complexity, and timeline. We offer flexible options and work closely with you to scope an MVP or full system that fits your goals.",
    },
    {
      q: "Can you work with existing code?",
      a: "Yes. We can audit, refactor, or build new features directly on top of your existing web, mobile, or backend architectures.",
    },
  ];

  return (
    <section 
      aria-label="Contact NovaVey"
      className="relative bg-white text-slate-900 font-sans overflow-hidden selection:bg-blue-600 selection:text-white"
    >
      
      {/* SOFT AMBIENT GLOW */}
      <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-gradient-to-tr from-blue-50/70 via-transparent to-transparent blur-[120px] rounded-full pointer-events-none" />

      {/* 01 — HERO + EDITORIAL FORM */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-16 pb-12 sm:pt-20 sm:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 border border-slate-200 px-3 py-1 text-[11px] font-mono font-bold tracking-widest text-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />
            <span>CONTACT</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-black tracking-[-0.03em] leading-[1.05] text-slate-950">
            Let's build <br />
            <span className="text-blue-600">what's next.</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 font-medium leading-relaxed">
            Have an idea, product, or problem you want to solve? Tell us about it and connect instantly over WhatsApp.
          </p>

          <div className="pt-6 border-t border-slate-200/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center shrink-0">
                <Sparkles size={18} />
              </div>
              <p className="text-xs text-slate-600 font-mono leading-relaxed">
                Usually replies within hours · No obligation · Direct developer access
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Clean Unified Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="lg:col-span-7"
        >
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/5 relative">
            
            {isSubmitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-xl font-black text-slate-950">Your message is ready.</h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-sm mx-auto font-medium">
                    Your inquiry has been formatted for WhatsApp. Continue the conversation there.
                  </p>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        service: "Web Development",
                        timeline: "Next 1–3 months",
                        message: "",
                      });
                    }}
                    className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-mono text-xs font-bold transition"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-name" className="block text-[11px] font-mono font-bold text-slate-700 mb-1.5">YOUR NAME *</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="Alex Morgan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/10 transition"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-[11px] font-mono font-bold text-slate-700 mb-1.5">WORK EMAIL *</label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/10 transition"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 mb-1.5">WHAT ARE YOU BUILDING?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {services.map((srv) => (
                      <button
                        type="button"
                        key={srv}
                        onClick={() => setFormData({ ...formData, service: srv })}
                        className={`rounded-xl border px-3 py-2.5 text-center font-mono text-[11px] font-bold transition ${
                          formData.service === srv
                            ? "border-blue-600 bg-blue-600 text-white shadow-sm"
                            : "border-slate-200 bg-slate-50/50 hover:bg-slate-100 text-slate-700"
                        }`}
                      >
                        {srv}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Project Details */}
                <div>
                  <label htmlFor="project-details" className="block text-[11px] font-mono font-bold text-slate-700 mb-1.5">PROJECT DETAILS *</label>
                  <textarea
                    id="project-details"
                    rows={3}
                    placeholder="Tell us about what you're building, your goals, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-3.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/10 transition resize-none"
                  />
                </div>

                {/* Timeline Selector */}
                <div>
                  <label className="block text-[11px] font-mono font-bold text-slate-700 mb-1.5">TIMELINE</label>
                  <select
                    value={formData.timeline}
                    onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-3 text-xs sm:text-sm text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none transition cursor-pointer"
                  >
                    {timelines.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                {validationError && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 font-mono text-xs" role="alert">
                    {validationError}
                  </div>
                )}

                {/* Submit Row */}
                <div className="pt-2 flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                    Secure WhatsApp redirect
                  </span>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-mono text-xs font-bold tracking-wider uppercase transition shadow-lg shadow-blue-600/20 disabled:opacity-50 shrink-0 ml-auto"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Connecting...</span>
                      </>
                    ) : (
                      <>
                        <span>Start a conversation</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </motion.div>

      </div>


      {/* 02 — CAPABILITIES STRIP */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-6 border-t border-slate-200/80">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-4 text-xs font-mono font-bold text-slate-400 tracking-wider">
          <span>WEB</span>
          <span>•</span>
          <span>AI</span>
          <span>•</span>
          <span>MOBILE</span>
          <span>•</span>
          <span>SOFTWARE</span>
        </div>
      </div>


      {/* 03 — FAQ SECTION */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-12 sm:py-16 border-t border-slate-200/80">
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs font-bold text-blue-600 uppercase tracking-wider">FAQ</span>
            <h2 className="text-2xl font-black text-slate-950">COMMON QUESTIONS</h2>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-xs">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-4 sm:p-5 text-left font-bold text-slate-950 flex items-center justify-between gap-4 hover:bg-slate-50/60 transition text-sm"
                  >
                    <span>{faq.q}</span>
                    <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
                      {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 sm:px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 font-mono leading-relaxed border-t border-slate-100">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}