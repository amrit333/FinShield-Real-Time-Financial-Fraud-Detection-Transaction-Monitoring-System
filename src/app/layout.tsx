'use client';

import React, { useState, useEffect } from 'react';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';
import { ToastProvider } from '@/components/toast-provider';
import Sidebar from '@/components/sidebar';
import Topbar from '@/components/topbar';
import MobileNav from '@/components/mobile-nav';
import { motion, AnimatePresence } from 'framer-motion';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [theme, setTheme] = useState('light');

  // Load theme preference on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('finshield-theme') || 'light';
    setTheme(savedTheme);
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('finshield-theme', 'light');
    }

    const handleThemeChange = (e: CustomEvent) => {
      const newTheme = e.detail.theme;
      setTheme(newTheme);
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('finshield-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('finshield-theme', 'light');
      }
    };

    window.addEventListener('themeChange' as any, handleThemeChange);
    return () => window.removeEventListener('themeChange' as any, handleThemeChange);
  }, []);

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full`}>
      <head>
        <title>FinShield — Stay Safe from Financial Frauds</title>
        <meta name="description" content="Enterprise-grade cyber protection to detect phishing links, warning signs in UPI requests, and suspicious calls before you lose money." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="h-full antialiased relative overflow-hidden animated-mesh cyber-grid">
        
        {/* AMBIENT BACKGROUND GLOW BLOBS */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="bg-blob bg-blob-blue -top-20 -right-20 animate-blob"></div>
          <div className="bg-blob bg-blob-purple top-1/3 -left-40 animate-blob [animation-delay:2s]"></div>
          <div className="bg-blob bg-blob-cyan bottom-10 right-1/4 animate-blob [animation-delay:4s]"></div>
        </div>

        <ToastProvider>
          <div className="flex h-full overflow-hidden relative z-10">
            {/* DESKTOP SIDEBAR */}
            <div className="hidden lg:block h-full shrink-0">
              <Sidebar />
            </div>

            {/* MOBILE DRAWER SIDEBAR */}
            <AnimatePresence>
              {isSidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden flex">
                  {/* Backdrop */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm"
                    onClick={() => setIsSidebarOpen(false)}
                  />
                  {/* Sidebar Drawer */}
                  <motion.div 
                    initial={{ x: '-100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '-100%' }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="relative w-64 h-full"
                  >
                    <Sidebar onNavClick={() => setIsSidebarOpen(false)} />
                  </motion.div>
                </div>
              )}
            </AnimatePresence>

            {/* MAIN APP CONTAINER */}
            <div className="flex flex-col flex-1 min-w-0 h-full overflow-hidden">
              {/* TOP BAR */}
              <Topbar onMenuToggle={() => setIsSidebarOpen(true)} />

              {/* ROUTE PAGES */}
              <main className="flex-1 overflow-y-auto pb-20 lg:pb-6 p-6 relative">
                <div className="max-w-7xl mx-auto w-full relative z-10">
                  {children}
                </div>
              </main>

              {/* MOBILE BOTTOM NAVIGATION */}
              <MobileNav />
            </div>
          </div>
        </ToastProvider>
      </body>
    </html>
  );
}
