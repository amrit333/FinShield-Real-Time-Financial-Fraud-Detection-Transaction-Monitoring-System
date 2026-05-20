'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldAlert, 
  Trash2, 
  ClipboardPaste, 
  ShieldCheck, 
  Loader2, 
  ArrowRight,
  Info,
  Link2
} from 'lucide-react';
import { performScan, SCAN_SAMPLES, ScanResult } from '@/utils/scanner-rules';
import { useToast } from '@/components/toast-provider';

function TypingLoader({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState('');

  useEffect(() => {
    setDisplayText('');
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < text.length) {
        setDisplayText((prev) => prev + text.charAt(idx));
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 18);

    return () => clearInterval(interval);
  }, [text]);

  return (
    <span className="font-mono text-xs font-semibold tracking-wide text-blue-600 dark:text-blue-400">
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  );
}

function ScannerSkeleton() {
  return (
    <div className="space-y-6 animate-pulse py-4">
      <div className="h-16 bg-slate-200/60 dark:bg-slate-800/60 rounded-2xl w-full"></div>
      <div className="space-y-2">
        <div className="h-3 bg-slate-200/60 dark:bg-slate-800/60 rounded w-1/4"></div>
        <div className="h-24 bg-slate-200/60 dark:bg-slate-800/60 rounded-2xl"></div>
      </div>
      <div className="space-y-3">
        <div className="h-3 bg-slate-200/60 dark:bg-slate-800/60 rounded w-1/3"></div>
        <div className="h-4 bg-slate-200/60 dark:bg-slate-800/60 rounded-lg w-5/6"></div>
        <div className="h-4 bg-slate-200/60 dark:bg-slate-800/60 rounded-lg w-2/3"></div>
      </div>
      <div className="h-12 bg-slate-200/60 dark:bg-slate-800/60 rounded-2xl w-full mt-4"></div>
    </div>
  );
}

function ScannerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'text' | 'link'>('text');
  const [inputText, setInputText] = useState('');
  const [sampleIndex, setSampleIndex] = useState(0);
  
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [loaderPhrase, setLoaderPhrase] = useState('');
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);

  // Sync mode with query parameter if present
  useEffect(() => {
    const qMode = searchParams.get('mode');
    if (qMode === 'link') {
      setMode('link');
    } else {
      setMode('text');
    }
  }, [searchParams]);

  const handleModeChange = (newMode: 'text' | 'link') => {
    setMode(newMode);
    setInputText('');
    setScanState('idle');
    setScanResult(null);
  };

  const handlePasteSample = () => {
    const currentSample = SCAN_SAMPLES[sampleIndex];
    setInputText(currentSample.text);
    setMode(currentSample.mode);
    setScanState('idle');
    setScanResult(null);

    setSampleIndex((prev) => (prev + 1) % SCAN_SAMPLES.length);
    showToast('Sample scam text pasted!', 'success');
  };

  const handleClear = () => {
    setInputText('');
    setScanState('idle');
    setScanResult(null);
  };

  const handleStartScan = () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      showToast('Please enter or paste text to scan first.', 'warning');
      return;
    }

    setScanState('scanning');
    setScanResult(null);

    const loadingPhrases = [
      'Initializing phishing threat heuristics engine...',
      'Mapping url domains with registry database records...',
      'Evaluating caller pressure keywords alerts...',
      'Comparing signatures with decentralised registries...',
      'Finalising score indices output...'
    ];

    let phraseIdx = 0;
    setLoaderPhrase(loadingPhrases[phraseIdx]);

    const phraseInterval = setInterval(() => {
      phraseIdx++;
      if (phraseIdx < loadingPhrases.length) {
        setLoaderPhrase(loadingPhrases[phraseIdx]);
      }
    }, 550);

    setTimeout(() => {
      clearInterval(phraseInterval);
      const result = performScan(trimmed);
      setScanResult(result);
      setScanState('done');
      showToast('Diagnostic scan complete!', 'success');
    }, 2800);
  };

  const handleReportRedirection = () => {
    if (!inputText) return;
    
    const phoneRegex = /(\+?\d{2}[ -]?)?\d{10}/;
    const linkRegex = /(https?:\/\/[^\s]+)/;
    
    const phoneMatch = inputText.match(phoneRegex);
    const linkMatch = inputText.match(linkRegex);
    
    let channel = 'SMS';
    let details = '';
    
    if (linkMatch) {
      details = linkMatch[0];
      channel = 'Website';
    } else if (phoneMatch) {
      details = phoneMatch[0];
      channel = 'Phone Call';
    }

    const params = new URLSearchParams();
    params.set('channel', channel);
    if (details) params.set('details', details);
    params.set('desc', inputText);

    router.push(`/reports?${params.toString()}`);
    showToast('Redirecting scam records to Reports Wizard.', 'success');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* SCANNING WORKSPACE PANEL */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
        className="glass-card glow-border-blue p-6 rounded-2xl shadow-sm space-y-6"
      >
        <div>
          <h3 className="text-sm font-bold font-heading uppercase tracking-wider text-slate-800 dark:text-slate-100">
            Paste message details to run safety scans
          </h3>
          <p className="text-[11px] text-slate-500 mt-1 dark:text-slate-400 leading-normal">
            FinShield checks links, numbers, and message templates against regional scams database.
          </p>
        </div>

        {/* MODE TABS WITH SLIDING INDICATOR */}
        <div className="flex bg-slate-100 dark:bg-slate-950 p-1.5 rounded-2xl border border-slate-200/60 dark:border-slate-900/80 relative">
          <button
            onClick={() => handleModeChange('text')}
            className="flex-1 text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors relative z-10 cursor-pointer"
          >
            {mode === 'text' && (
              <motion.div
                layoutId="activeScanTab"
                className="absolute inset-0 bg-white dark:bg-slate-900 shadow-sm rounded-xl border border-slate-200/50 dark:border-slate-800"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-20 ${mode === 'text' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'}`}>
              Message Text
            </span>
          </button>
          <button
            onClick={() => handleModeChange('link')}
            className="flex-1 text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors relative z-10 cursor-pointer"
          >
            {mode === 'link' && (
              <motion.div
                layoutId="activeScanTab"
                className="absolute inset-0 bg-white dark:bg-slate-900 shadow-sm rounded-xl border border-slate-200/50 dark:border-slate-800"
                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              />
            )}
            <span className={`relative z-20 ${mode === 'link' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-500'}`}>
              Web Link / URL
            </span>
          </button>
        </div>

        {/* INPUT CONTAINER */}
        <div className="space-y-3">
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={scanState === 'scanning'}
            placeholder={
              mode === 'link'
                ? 'Enter or paste suspicious link here... (e.g. http://win-gpay-cashbacks.net/claim-reward)'
                : "Paste SMS, WhatsApp text, emails, or UPI details here... (e.g. 'Your debit card is blocked. Call bank now at +91-72901-83901 to verification OTP.')"
            }
            className="w-full h-44 bg-white/40 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-900 p-4 rounded-2xl text-slate-900 dark:text-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-sans leading-relaxed disabled:opacity-50"
          />

          {/* PASTE / CLEAR ROW */}
          <div className="flex items-center justify-between">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePasteSample}
              disabled={scanState === 'scanning'}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <ClipboardPaste className="w-4 h-4 text-blue-500" />
              <span>Paste Sample Scams</span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleClear}
              disabled={scanState === 'scanning'}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-rose-500 hover:bg-rose-500/5 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Text</span>
            </motion.button>
          </div>
        </div>

        {/* RUN TRIGGER */}
        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          onClick={handleStartScan}
          disabled={scanState === 'scanning'}
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 btn-gradient-blue font-bold rounded-2xl text-xs uppercase tracking-wider transition-all shadow-md shadow-blue-500/10 disabled:opacity-50 cursor-pointer"
        >
          <ShieldAlert className="w-5 h-5 text-white" />
          <span>Initiate Cyber Scan</span>
        </motion.button>
      </motion.div>

      {/* DIAGNOSTIC PANEL RESULTS */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ type: 'spring', damping: 20, stiffness: 120 }}
        className="glass-card p-6 rounded-2xl shadow-sm flex flex-col justify-center min-h-[360px] relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          
          {/* IDLE / PLACEHOLDER */}
          {scanState === 'idle' && (
            <motion.div 
              key="idle"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="text-center py-8 space-y-4 max-w-sm mx-auto"
            >
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 bg-blue-500/10 dark:bg-blue-500/20 rounded-full animate-ping opacity-60"></div>
                <div className="relative btn-gradient-blue text-white p-5 rounded-full shadow-lg">
                  <ShieldCheck className="w-8 h-8" />
                </div>
              </div>
              <h4 className="text-sm font-bold font-heading text-slate-800 dark:text-slate-100">
                System Ready for Input
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Copy and paste suspicious communication details on the left, then trigger the parser to identify security vulnerability indicators.
              </p>
            </motion.div>
          )}

          {/* SCANNING ACTIVE LOADING */}
          {scanState === 'scanning' && (
            <motion.div 
              key="scanning"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-8 space-y-6 max-w-sm mx-auto"
            >
              <div className="w-16 h-16 mx-auto flex items-center justify-center text-blue-600 dark:text-blue-400">
                <Loader2 className="w-10 h-10 animate-spin" />
              </div>
              <div className="space-y-2">
                <h4 className="text-sm font-extrabold font-heading text-slate-800 dark:text-slate-100 uppercase tracking-wide">
                  Analyzing Signatures
                </h4>
                {/* Custom letter typing output */}
                <div className="h-6 flex items-center justify-center">
                  <TypingLoader text={loaderPhrase} />
                </div>
              </div>
              <ScannerSkeleton />
            </motion.div>
          )}

          {/* RESULTS READY */}
          {scanState === 'done' && scanResult && (
            <motion.div 
              key="done"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="space-y-6"
            >
              {/* Header Alert Panel */}
              <div className={`p-4 rounded-2xl border ${
                scanResult.verdict === 'danger'
                  ? 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400 shadow-rose-500/5 glow-border-purple'
                  : scanResult.verdict === 'warning'
                  ? 'bg-amber-500/10 border-amber-500/20 text-amber-600 dark:text-amber-400'
                  : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400 glow-border-teal'
              }`}>
                <div className="flex items-center justify-between gap-4">
                  <span className={`text-[9px] font-extrabold px-2.5 py-1 rounded-lg uppercase tracking-wider border ${
                    scanResult.verdict === 'danger'
                      ? 'bg-rose-500/20 border-rose-500/30'
                      : scanResult.verdict === 'warning'
                      ? 'bg-amber-500/20 border-amber-500/30'
                      : 'bg-emerald-500/20 border-emerald-500/30'
                  }`}>
                    {scanResult.verdictLabel}
                  </span>
                </div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide font-heading mt-2.5">
                  {scanResult.verdictTitle}
                </h4>
              </div>

              {/* Inline Highlight Text */}
              <div className="space-y-2">
                <h5 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Highlighted Text Analysis:
                </h5>
                <div 
                  className="bg-white/40 dark:bg-slate-950/40 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-900 text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-sans"
                  dangerouslySetInnerHTML={{ __html: scanResult.highlightedTextHtml }}
                />
              </div>

              {/* Match list */}
              <div className="space-y-2">
                <h5 className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Detection Reasons:
                </h5>
                <ul className="space-y-2">
                  {scanResult.reasons.map((reason, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0"></span>
                      <span className="leading-relaxed">{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Defensive Advice */}
              <div className="p-4 bg-slate-50/50 dark:bg-slate-950/30 border border-slate-200/50 dark:border-slate-900 rounded-2xl flex gap-3.5">
                <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    FinShield Defensive Strategy:
                  </h5>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {scanResult.advice}
                  </p>
                </div>
              </div>

              {/* Results Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                {scanResult.verdict !== 'safe' && (
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleReportRedirection}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-rose-600 hover:bg-rose-700 text-white text-[10px] font-bold uppercase tracking-wider rounded-xl shadow-md shadow-rose-600/10 transition-colors cursor-pointer"
                  >
                    <ShieldAlert className="w-4 h-4 text-white" />
                    <span>Report Number & Link</span>
                  </motion.button>
                )}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleClear}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 border border-slate-200 dark:border-slate-800 text-[10px] font-bold uppercase tracking-wider rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  Scan New Item
                </motion.button>
              </div>
            </motion.div>
          )}
          
        </AnimatePresence>
      </motion.div>

    </div>
  );
}

export default function ScanPage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    }>
      <ScannerContent />
    </Suspense>
  );
}
