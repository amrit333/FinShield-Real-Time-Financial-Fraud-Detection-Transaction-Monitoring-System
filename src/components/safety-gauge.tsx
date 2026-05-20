'use client';

import React, { useEffect, useState } from 'react';
import { motion, animate } from 'framer-motion';

interface SafetyGaugeProps {
  score: number;
}

export default function SafetyGauge({ score }: SafetyGaugeProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  // Animate numeric score count-up
  useEffect(() => {
    const controls = animate(0, score, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate: (value) => setDisplayScore(Math.round(value)),
    });
    return () => controls.stop();
  }, [score]);

  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  // Color mappings for cinematic look
  let color = 'stroke-amber-400';
  let text = 'Telemetry Nominal';
  let textClass = 'text-amber-400';
  let glowColor = 'rgba(245, 158, 11, 0.2)';
  let cardClass = 'border-amber-500/35 shadow-[0_0_20px_rgba(245,158,11,0.15)]';

  if (score >= 90) {
    color = 'stroke-cyan-400';
    text = 'Shield Active';
    textClass = 'text-cyan-400';
    glowColor = 'rgba(6, 182, 212, 0.25)';
    cardClass = 'border-cyan-500/40 shadow-[0_0_30px_rgba(6,182,212,0.25)]';
  } else if (score >= 70) {
    color = 'stroke-blue-400';
    text = 'Secure';
    textClass = 'text-blue-400';
    glowColor = 'rgba(59, 130, 246, 0.2)';
    cardClass = 'border-blue-500/35 shadow-[0_0_20px_rgba(59,130,246,0.15)]';
  } else if (score < 50) {
    color = 'stroke-rose-500';
    text = 'Breach Warning';
    textClass = 'text-rose-500';
    glowColor = 'rgba(239, 68, 68, 0.3)';
    cardClass = 'border-rose-500/45 shadow-[0_0_30px_rgba(239,68,68,0.3)]';
  }

  return (
    <div className="flex flex-col items-center justify-center p-2">
      <div className="relative w-52 h-52 flex items-center justify-center">
        
        {/* Futuristic Dashboard Rotators */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="absolute inset-2 rounded-full border border-dashed border-cyan-500/10 pointer-events-none"
        />

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 30, ease: 'linear' }}
          className="absolute inset-0 rounded-full border border-dotted border-slate-500/10 pointer-events-none"
        />

        <svg className="w-full h-full transform -rotate-90 relative z-10" viewBox="0 0 180 180">
          
          {/* Concentric helper grids */}
          <circle
            className="stroke-slate-200/20 dark:stroke-slate-800/30"
            strokeWidth="1"
            fill="transparent"
            r={radius + 12}
            cx="90"
            cy="90"
          />

          <circle
            className="stroke-slate-200/20 dark:stroke-slate-800/30"
            strokeWidth="1"
            fill="transparent"
            r={radius - 12}
            cx="90"
            cy="90"
          />

          {/* Underlay tracking circle */}
          <circle
            className="stroke-slate-200/40 dark:stroke-slate-900/60"
            strokeWidth="8"
            fill="transparent"
            r={radius}
            cx="90"
            cy="90"
          />
          
          {/* Cyber Blurred Glow Backing circle */}
          <motion.circle
            className={`${color} opacity-40 blur-[4px]`}
            strokeWidth="14"
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx="90"
            cy="90"
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />

          {/* Animated Main Progress circle */}
          <motion.circle
            className={`${color}`}
            strokeWidth="8"
            strokeLinecap="round"
            fill="transparent"
            r={radius}
            cx="90"
            cy="90"
            initial={{ strokeDasharray: circumference, strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.8, ease: 'easeOut' }}
          />
        </svg>
        
        {/* Holographic central core */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
          className={`absolute w-32 h-32 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl rounded-full border flex flex-col items-center justify-center text-center z-20 ${cardClass}`}
        >
          <motion.span 
            className="text-4xl font-black tracking-tighter font-heading text-slate-900 dark:text-white"
          >
            {displayScore}%
          </motion.span>
          <span className={`text-[9px] font-extrabold tracking-widest uppercase mt-1.5 ${textClass} animate-pulse`}>
            {text}
          </span>
        </motion.div>

        {/* Orbit indicator nodes */}
        <div className="absolute top-1/2 left-1/2 w-full h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10 animate-spin-slow">
          <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full shadow-[0_0_12px_#06b6d4] absolute top-1.5 left-1/2 -translate-x-1/2"></div>
        </div>

      </div>
    </div>
  );
}
