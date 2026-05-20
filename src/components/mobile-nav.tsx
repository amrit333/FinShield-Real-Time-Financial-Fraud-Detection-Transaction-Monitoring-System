'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  Home, 
  LayoutDashboard, 
  ShieldAlert, 
  BookOpen, 
  AlertTriangle 
} from 'lucide-react';

export default function MobileNav() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Home', href: '/', icon: Home },
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Scan', href: '/scan', icon: ShieldAlert },
    { name: 'Learn', href: '/education', icon: BookOpen },
    { name: 'Report', href: '/reports', icon: AlertTriangle },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white/80 dark:bg-slate-900/60 border-t border-slate-200/60 dark:border-slate-900/60 backdrop-blur-md z-40 flex items-center justify-around px-2 lg:hidden shadow-lg shadow-black/5">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.name}
            href={item.href}
            className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 transition-colors relative group
              ${isActive 
                ? 'text-blue-600 dark:text-blue-400 font-bold' 
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
              }`}
          >
            {/* Sliding Pill Indicator */}
            {isActive && (
              <motion.div
                layoutId="mobileNavActiveBackground"
                className="absolute inset-x-2 inset-y-1.5 bg-blue-500/10 dark:bg-blue-400/10 rounded-xl border border-blue-500/15 dark:border-blue-400/15"
                transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              />
            )}

            <motion.div
              whileTap={{ scale: 0.88 }}
              className="flex flex-col items-center relative z-10"
            >
              <Icon className="w-5 h-5 shrink-0" />
              <span className="text-[9px] font-bold mt-1 tracking-wide uppercase font-heading">
                {item.name}
              </span>
            </motion.div>
          </Link>
        );
      })}
    </nav>
  );
}
