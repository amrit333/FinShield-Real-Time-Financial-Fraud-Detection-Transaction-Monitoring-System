'use client';

import React from 'react';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import {
  ShieldAlert,
  Search,
  AlertTriangle,
  Lock,
  UserCheck,
  Zap,
  ArrowRight,
  ShieldCheck,
  Database,
  Radio,
  Cpu
} from 'lucide-react';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
};

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', damping: 20, stiffness: 80 }
  }
};

const floatingAlerts = [
  {
    id: 'alert-1',
    type: 'UPI FRAUD BLOCKED',
    amount: 'Rs. 45,000',
    detail: 'Fake "REFUND_SBI_ONLINE" request flagged',
    delay: 0,
    position: 'top-10 left-4 md:-left-16'
  },
  {
    id: 'alert-2',
    type: 'PHISHING INTERCEPTED',
    amount: 'SMS LINK',
    detail: 'Fake KYC bank renewal link blocked',
    delay: 1.5,
    position: 'bottom-20 left-6 md:-left-20'
  },
  {
    id: 'alert-3',
    type: 'VISHING DETECTED',
    amount: 'CALL BLOCK',
    detail: 'Suspected AI voice-cloning scam caller muted',
    delay: 0.8,
    position: 'top-16 right-4 md:-right-16'
  },
  {
    id: 'alert-4',
    type: 'KYC SUSPENSION BLOCKED',
    amount: 'CREDIT SHIELD',
    detail: 'Unverified wallet access request denied',
    delay: 2.2,
    position: 'bottom-12 right-6 md:-right-20'
  }
];

export default function LandingPage() {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-24 py-6 overflow-x-hidden"
    >
      {/* HERO SECTION WITH DYNAMIC FLOATING PLATFORM */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center pt-8 text-center">
        
        {/* Glow Pill Badge */}
        <motion.div
          variants={heroVariants}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-600 dark:text-cyan-400 text-xs font-bold uppercase tracking-wider glow-border-cyan mb-8"
        >
          <Cpu className="w-4 h-4 text-cyan-400 animate-spin-slow" />
          AI-Powered Threat Intelligence Active
        </motion.div>

        {/* Title */}
        <motion.h1
          variants={heroVariants}
          className="text-4xl md:text-6xl font-extrabold tracking-tight font-heading max-w-4xl leading-tight text-slate-900 dark:text-white mb-6"
        >
          Your AI Shield Against <br />
          <span className="text-gradient-blue font-black drop-shadow-[0_0_25px_rgba(6,182,212,0.15)]">
            Financial Fraud
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          variants={heroVariants}
          className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed mb-10"
        >
          Protect your accounts from phishing links, UPI request scams, and voice-cloning caller loops with our next-generation cyber telemetry center.
        </motion.p>

        {/* Interactive scanner visualization + floating alert boxes */}
        <div className="relative w-full max-w-lg h-96 flex items-center justify-center my-6">
          
          {/* Orbital Radar Rings */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
            className="absolute w-80 h-80 rounded-full border border-dashed border-cyan-500/30 dark:border-cyan-500/20 flex items-center justify-center z-0"
          >
            {/* Outer scan nodes */}
            <div className="absolute top-0 w-2.5 h-2.5 bg-cyan-400 rounded-full shadow-[0_0_10px_#06b6d4]"></div>
            <div className="absolute bottom-0 w-2.5 h-2.5 bg-blue-500 rounded-full shadow-[0_0_10px_#3b82f6]"></div>
          </motion.div>

          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 16, ease: 'linear' }}
            className="absolute w-64 h-64 rounded-full border border-dotted border-purple-500/30 dark:border-purple-500/20 flex items-center justify-center z-0"
          >
            {/* Inner scan nodes */}
            <div className="absolute left-0 w-2 h-2 bg-purple-400 rounded-full shadow-[0_0_10px_#8b5cf6]"></div>
            <div className="absolute right-0 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_#06b6d4]"></div>
          </motion.div>

          {/* Central Pulsing Shield Core */}
          <motion.div
            animate={{ scale: [0.97, 1.03, 0.97] }}
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            className="relative w-40 h-40 rounded-full bg-slate-900/10 dark:bg-cyan-950/20 border-2 border-cyan-500/40 backdrop-blur-xl flex flex-col items-center justify-center z-10 shadow-[0_0_40px_rgba(6,182,212,0.15)] glow-border-cyan"
          >
            <Radio className="w-8 h-8 text-cyan-400 animate-pulse mb-2" />
            <span className="text-[10px] uppercase font-bold tracking-widest text-cyan-400">Scan Core</span>
            <span className="text-[9px] uppercase text-emerald-400 font-bold tracking-wide animate-pulse">MONITORING</span>
          </motion.div>

          {/* FLOATING ACTION ALERTS */}
          {floatingAlerts.map((alert) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                scale: 1,
                y: [0, -10, 0]
              }}
              transition={{
                y: {
                  repeat: Infinity,
                  duration: 4,
                  ease: 'easeInOut',
                  delay: alert.delay
                },
                opacity: { duration: 0.6, delay: alert.delay * 0.5 },
                scale: { duration: 0.6, delay: alert.delay * 0.5 }
              }}
              className={`absolute ${alert.position} w-56 p-3.5 glass-card border border-slate-200/50 dark:border-slate-800/80 rounded-2xl text-left z-20 hover:scale-105 transition-transform`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[8px] font-bold uppercase tracking-wider text-rose-500 bg-rose-500/10 px-1.5 py-0.5 rounded">
                  {alert.type}
                </span>
                <span className="text-[9px] font-bold text-slate-800 dark:text-slate-300">
                  {alert.amount}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-normal">
                {alert.detail}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA ACTIONS */}
        <motion.div
          variants={heroVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 relative z-10 w-full px-4"
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
            <Link
              href="/scan"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 btn-gradient-blue font-bold rounded-xl transition-all text-sm group"
            >
              <Search className="w-4.5 h-4.5" />
              <span>Launch Cyber Scan</span>
              <ArrowRight className="w-4 h-4 opacity-70 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
            <Link
              href="/reports"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/70 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors text-sm backdrop-blur-md"
            >
              <AlertTriangle className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
              <span>File Instant Incident Report</span>
            </Link>
          </motion.div>
        </motion.div>

      </section>

      {/* ASYMMETRICAL FUTURISTIC FEATURES DECK */}
      <motion.section
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-3 gap-6 relative"
      >
        {/* Card 1: Phishing Scanners */}
        <motion.div
          variants={heroVariants}
          className="glass-card glow-border-blue p-8 rounded-2xl flex flex-col justify-between min-h-[220px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-500 flex items-center justify-center rounded-xl glow-border-blue">
              <Lock className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100">
              Cyber Scanners
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Verify links, SMS threats, or suspicious text payloads through real-time heuristic keyword diagnostic layers.
            </p>
          </div>
        </motion.div>

        {/* Card 2: Interactive Cyber Library */}
        <motion.div
          variants={heroVariants}
          className="glass-card glow-border-purple p-8 rounded-2xl flex flex-col justify-between min-h-[220px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 bg-purple-500/10 text-purple-500 flex items-center justify-center rounded-xl glow-border-purple">
              <UserCheck className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100">
              Scam Simulators
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Replicate part-time job fraud setups, task scams, and fake banking portals to trace visual traps safely.
            </p>
          </div>
        </motion.div>

        {/* Card 3: Direct Banking Hotlines */}
        <motion.div
          variants={heroVariants}
          className="glass-card glow-border-teal p-8 rounded-2xl flex flex-col justify-between min-h-[220px]"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 bg-teal-500/10 text-teal-500 flex items-center justify-center rounded-xl glow-border-teal">
              <Zap className="w-5.5 h-5.5" />
            </div>
            <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-slate-100">
              Emergency Blockers
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Instantly lock accounts with bank quicklines or submit telemetry reports straight to local cyber centers.
            </p>
          </div>
        </motion.div>
      </motion.section>

      {/* COMMAND CENTER PROMO / TELEMETRY PREVIEW */}
      <motion.section
        variants={heroVariants}
        className="relative overflow-hidden bg-slate-950/20 border border-slate-200/50 dark:border-slate-800/80 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 justify-between shadow-2xl backdrop-blur-md"
      >
        <div className="space-y-4 max-w-xl z-10 text-left">
          <h3 className="text-2xl font-extrabold font-heading text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400 animate-pulse" />
            Global Cyber Threat Index
          </h3>
          <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
            FinShield analyzes and maps thousands of phishing servers, fraudulent UPI profiles, and vishing logs every single minute.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/dashboard"
                className="px-5 py-2.5 btn-gradient-blue text-xs font-bold uppercase tracking-wider rounded-xl transition-all shadow-md block text-center"
              >
                Access Command Center
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Link
                href="/alerts"
                className="px-5 py-2.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors group"
              >
                <span>Live Feed Telemetry</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Pulsing graphic element */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="shrink-0 z-10 flex items-center justify-center bg-cyan-500/5 dark:bg-cyan-500/10 border border-dashed border-cyan-500/20 rounded-full w-28 h-28 md:w-36 md:h-36 relative"
        >
          <ShieldCheck className="w-12 h-12 md:w-16 md:h-16 text-cyan-400 drop-shadow-[0_0_15px_#06b6d4]" />
        </motion.div>
      </motion.section>
    </motion.div>
  );
}
