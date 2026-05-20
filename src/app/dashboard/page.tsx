'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, animate, Variants } from 'framer-motion';
import { 
  MessageSquareCode, 
  Link2, 
  PhoneCall, 
  AlertOctagon, 
  ArrowRight,
  TrendingUp,
  ShieldAlert,
  Terminal,
  Cpu,
  Activity,
  Server
} from 'lucide-react';
import SafetyGauge from '@/components/safety-gauge';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.02
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: 'spring', damping: 20, stiffness: 140 }
  }
};

interface MetricCounterProps {
  value: string;
  duration?: number;
  suffix?: string;
}

function MetricCounter({ value, duration = 1.5, suffix = '' }: MetricCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  
  useEffect(() => {
    const numeric = parseFloat(value.replace(/,/g, ''));
    
    const controls = animate(0, numeric, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => {
        setDisplayValue(latest);
      }
    });
    
    return () => controls.stop();
  }, [value, duration]);

  const isDecimal = value.includes('.');
  const formatted = isDecimal 
    ? displayValue.toFixed(1)
    : Math.round(displayValue).toLocaleString();

  return <span>{formatted}{suffix}</span>;
}

export default function Dashboard() {
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([
    'TELEMETRY CORE V4.82 INITIALIZED',
    'HEURISTICS SCAN ENGINE: STANDBY',
    'UPI ACCESS FIREWALL: MONITORING GATEWAY',
    'DATABASE SIGNATURE MATRIX: STABLE (850+ REGISTRY)'
  ]);

  // Real-time telemetry scanner simulator
  useEffect(() => {
    const eventPool = [
      'BLOCKED: UPI "REFUND_SBI_ONLINE" request (Rs. 45,000)',
      'TELEMETRY AUDIT: Voice-call cloned matching: NEGATIVE',
      'INTERCEPTED: Phishing SMS redirect link - axis-kyc-verify.net',
      'HEURISTICS UPDATE: Threat vector signature updated',
      'TELEMETRY SCAN: WhatsApp "Part-time video like job" matched SUSPICIOUS',
      'BLOCKED: Rogue wallet address link access denied'
    ];

    const timer = setInterval(() => {
      const timestamp = new Date().toLocaleTimeString();
      const randomEvent = eventPool[Math.floor(Math.random() * eventPool.length)];
      setTelemetryLogs(prev => [
        `[${timestamp}] ${randomEvent}`,
        ...prev.slice(0, 4)
      ]);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const quickActions = [
    {
      title: 'Scan Message',
      desc: 'Check suspicious SMS',
      href: '/scan?mode=text',
      icon: MessageSquareCode,
      color: 'bg-blue-500/10 text-cyan-400 border-blue-500/30',
      glow: 'glow-border-blue'
    },
    {
      title: 'Scan Link',
      desc: 'Verify web redirects',
      href: '/scan?mode=link',
      icon: Link2,
      color: 'bg-purple-500/10 text-purple-400 border-purple-500/30',
      glow: 'glow-border-purple'
    },
    {
      title: 'Report Sender',
      desc: 'Flag rogue phone or UPI',
      href: '/reports',
      icon: PhoneCall,
      color: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      glow: 'border-rose-500/25 shadow-rose-500/5'
    },
    {
      title: 'Simulation Center',
      desc: 'Inspect scam models',
      href: '/education',
      icon: AlertOctagon,
      color: 'bg-teal-500/10 text-teal-400 border-teal-500/30',
      glow: 'glow-border-teal'
    },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 pb-10"
    >
      {/* COMMAND CONTROL HEADER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/50 dark:border-slate-800/60 pb-6">
        <motion.div variants={itemVariants} className="text-left">
          <span className="text-[10px] font-extrabold tracking-widest text-cyan-500 uppercase flex items-center gap-1.5 mb-1">
            <Activity className="w-3.5 h-3.5 animate-pulse" /> Cyber Command Deck
          </span>
          <h2 className="text-2xl font-black tracking-tight font-heading text-slate-900 dark:text-white">
            Security Overview Telemetry
          </h2>
        </motion.div>
        
        <motion.div 
          variants={itemVariants}
          className="text-[10px] font-bold text-cyan-400 bg-cyan-950/20 border border-cyan-500/30 px-3.5 py-2.5 rounded-xl backdrop-blur-xl flex items-center gap-2 self-start shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.15)]"
        >
          <span className="w-2 h-2 bg-cyan-400 rounded-full animate-ping"></span>
          Threat Monitor System Active
        </motion.div>
      </div>

      {/* COMMAND GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* HOLOGRAPHIC SAFETY OVERVIEW */}
        <motion.div 
          variants={itemVariants}
          className="glass-card glow-border-cyan p-6 rounded-2xl flex flex-col items-center justify-between min-h-[380px] text-left relative overflow-hidden group"
        >
          <div className="flex items-center justify-between w-full mb-2">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-cyan-400" /> Active Shield Core
            </h3>
            <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
          </div>

          <div className="py-2">
            <SafetyGauge score={92} />
          </div>

          <div className="space-y-4 w-full text-center">
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[240px] mx-auto font-sans">
              All communications channels and financial link layers checked. No anomalies logged.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Link
                href="/settings"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 border border-slate-200/80 dark:border-slate-800 text-xs font-bold rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors backdrop-blur-md"
              >
                Configure Active Diagnostics
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* FLOATING ACTION OVERLAYS */}
        <motion.div 
          variants={itemVariants}
          className="glass-card p-6 rounded-2xl flex flex-col justify-between lg:col-span-2 relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Diagnostic Controls
            </h3>
            <span className="text-[9px] bg-purple-500/10 text-purple-400 border border-purple-500/25 px-2 py-0.5 rounded uppercase font-bold tracking-wider">Scanners</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <motion.div
                  key={action.title}
                  whileHover={{ y: -4, transition: { duration: 0.15 } }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href={action.href}
                    className={`p-5 rounded-2xl border bg-white/40 dark:bg-slate-900/10 backdrop-blur-md flex gap-4 transition-all duration-150 group h-full ${action.glow}`}
                  >
                    <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center border ${action.color}`}>
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <div className="flex flex-col min-w-0 text-left">
                      <h4 className="text-xs font-extrabold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors uppercase tracking-wider">
                        {action.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1.5 leading-relaxed font-sans">
                        {action.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

      </div>

      {/* TELEMETRY FEED & IMPACT DIAGRAMS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* TELEMETRY CONSOLE SYSTEM */}
        <motion.div 
          variants={itemVariants}
          className="glass-card p-6 rounded-2xl space-y-4 lg:col-span-2 text-left relative overflow-hidden"
        >
          <div className="flex items-center justify-between border-b border-slate-200/50 dark:border-slate-800/60 pb-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
              <Terminal className="w-4.5 h-4.5 text-cyan-400 animate-pulse" />
              Real-Time Scan Telemetry Log
            </h3>
            <span className="text-[9px] bg-rose-500/10 border border-rose-500/25 text-rose-400 px-2.5 py-0.5 rounded font-bold uppercase tracking-widest animate-pulse">
              Live Feed
            </span>
          </div>

          {/* TELEMETRY MONITOR SCREEN */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4.5 font-mono text-[10px] text-cyan-400 space-y-2.5 overflow-y-auto h-48 shadow-inner shadow-black/80">
            {telemetryLogs.map((log, index) => (
              <motion.div 
                key={log + index} 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="flex items-start gap-2 leading-relaxed"
              >
                <span className="text-purple-400">#</span>
                <span className="break-all">{log}</span>
              </motion.div>
            ))}
            <div className="flex items-center gap-1.5 text-slate-500 animate-pulse mt-1">
              <span>&gt; SCANNING PACKETS...</span>
              <span className="w-1.5 h-3 bg-cyan-400"></span>
            </div>
          </div>
        </motion.div>

        {/* METRICS & HOLOGRAPHIC THREAT STATS */}
        <motion.div 
          variants={itemVariants}
          className="glass-card glow-border-purple p-6 rounded-2xl space-y-5 flex flex-col justify-between text-left"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Threat Analytics
            </h3>
            <Server className="w-4 h-4 text-purple-400" />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-end border-b border-slate-200/40 dark:border-slate-800/60 pb-3.5">
              <div className="space-y-1">
                <span className="text-2xl font-black text-slate-900 dark:text-white font-heading tracking-tight drop-shadow-[0_0_12px_rgba(6,182,212,0.15)]">
                  <MetricCounter value="14,832" />
                </span>
                <p className="text-slate-400 dark:text-slate-500 text-[9px] uppercase font-bold tracking-wider font-sans">Blocked Attempts</p>
              </div>
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-0.5 mb-1 font-sans">
                <TrendingUp className="w-3.5 h-3.5" /> +12%
              </span>
            </div>

            <div className="flex justify-between items-end border-b border-slate-200/40 dark:border-slate-800/60 pb-3.5">
              <div className="space-y-1">
                <span className="text-2xl font-black text-slate-900 dark:text-white font-heading tracking-tight">
                  <MetricCounter value="3,271" />
                </span>
                <p className="text-slate-400 dark:text-slate-500 text-[9px] uppercase font-bold tracking-wider font-sans">Community Reports</p>
              </div>
              <span className="text-xs text-emerald-500 font-bold flex items-center gap-0.5 mb-1 font-sans">
                <TrendingUp className="w-3.5 h-3.5" /> +8%
              </span>
            </div>

            <div className="flex justify-between items-end pb-1">
              <div className="space-y-1">
                <span className="text-2xl font-black text-slate-900 dark:text-white font-heading tracking-tight">
                  <MetricCounter value="98.2" suffix="%" />
                </span>
                <p className="text-slate-400 dark:text-slate-500 text-[9px] uppercase font-bold tracking-wider font-sans">Telemetry Accuracy</p>
              </div>
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/35 px-2 py-0.5 rounded font-extrabold mb-1">STABLE</span>
            </div>
          </div>
        </motion.div>

      </div>

    </motion.div>
  );
}
