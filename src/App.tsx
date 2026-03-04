/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Download, Anchor, Ship, RefreshCw, Info } from 'lucide-react';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'motion/react';

// Nautical Signal Flag Definitions
const FLAG_DATA: Record<string, React.ReactNode> = {
  'A': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 0 H50 V100 H0 Z" fill="#FFFFFF" />
      <path d="M50 0 H100 L80 50 L100 100 H50 Z" fill="#003399" />
    </svg>
  ),
  'B': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 0 H100 L80 50 L100 100 H0 Z" fill="#CC0000" />
    </svg>
  ),
  'C': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="20" fill="#003399" />
      <rect x="0" y="20" width="100" height="20" fill="#FFFFFF" />
      <rect x="0" y="40" width="100" height="20" fill="#CC0000" />
      <rect x="0" y="60" width="100" height="20" fill="#FFFFFF" />
      <rect x="0" y="80" width="100" height="20" fill="#003399" />
    </svg>
  ),
  'D': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="25" fill="#FFCC00" />
      <rect x="0" y="25" width="100" height="50" fill="#003399" />
      <rect x="0" y="75" width="100" height="25" fill="#FFCC00" />
    </svg>
  ),
  'E': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="50" fill="#003399" />
      <rect x="0" y="50" width="100" height="50" fill="#CC0000" />
    </svg>
  ),
  'F': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
      <path d="M50 10 L90 50 L50 90 L10 50 Z" fill="#CC0000" />
    </svg>
  ),
  'G': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="16.6" height="100" fill="#FFCC00" />
      <rect x="16.6" y="0" width="16.6" height="100" fill="#003399" />
      <rect x="33.2" y="0" width="16.6" height="100" fill="#FFCC00" />
      <rect x="49.8" y="0" width="16.6" height="100" fill="#003399" />
      <rect x="66.4" y="0" width="16.6" height="100" fill="#FFCC00" />
      <rect x="83" y="0" width="17" height="100" fill="#003399" />
    </svg>
  ),
  'H': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="50" height="100" fill="#FFFFFF" />
      <rect x="50" y="0" width="50" height="100" fill="#CC0000" />
    </svg>
  ),
  'I': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFCC00" />
      <circle cx="50" cy="50" r="30" fill="#000000" />
    </svg>
  ),
  'J': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="33.3" fill="#003399" />
      <rect x="0" y="33.3" width="100" height="33.3" fill="#FFFFFF" />
      <rect x="0" y="66.6" width="100" height="33.4" fill="#003399" />
    </svg>
  ),
  'K': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="50" height="100" fill="#FFCC00" />
      <rect x="50" y="0" width="50" height="100" fill="#003399" />
    </svg>
  ),
  'L': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="50" height="50" fill="#FFCC00" />
      <rect x="50" y="0" width="50" height="50" fill="#000000" />
      <rect x="0" y="50" width="50" height="50" fill="#000000" />
      <rect x="50" y="50" width="50" height="50" fill="#FFCC00" />
    </svg>
  ),
  'M': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#003399" />
      <line x1="0" y1="0" x2="100" y2="100" stroke="#FFFFFF" strokeWidth="15" />
      <line x1="100" y1="0" x2="0" y2="100" stroke="#FFFFFF" strokeWidth="15" />
    </svg>
  ),
  'N': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="25" height="25" fill="#FFFFFF" />
      <rect x="25" y="0" width="25" height="25" fill="#003399" />
      <rect x="50" y="0" width="25" height="25" fill="#FFFFFF" />
      <rect x="75" y="0" width="25" height="25" fill="#003399" />
      <rect x="0" y="25" width="25" height="25" fill="#003399" />
      <rect x="25" y="25" width="25" height="25" fill="#FFFFFF" />
      <rect x="50" y="25" width="25" height="25" fill="#003399" />
      <rect x="75" y="25" width="25" height="25" fill="#FFFFFF" />
      <rect x="0" y="50" width="25" height="25" fill="#FFFFFF" />
      <rect x="25" y="50" width="25" height="25" fill="#003399" />
      <rect x="50" y="50" width="25" height="25" fill="#FFFFFF" />
      <rect x="75" y="50" width="25" height="25" fill="#003399" />
      <rect x="0" y="75" width="25" height="25" fill="#003399" />
      <rect x="25" y="75" width="25" height="25" fill="#FFFFFF" />
      <rect x="50" y="75" width="25" height="25" fill="#003399" />
      <rect x="75" y="75" width="25" height="25" fill="#FFFFFF" />
    </svg>
  ),
  'O': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 0 H100 V100 Z" fill="#CC0000" />
      <path d="M0 0 V100 H100 Z" fill="#FFCC00" />
    </svg>
  ),
  'P': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#003399" />
      <rect x="25" y="25" width="50" height="50" fill="#FFFFFF" />
    </svg>
  ),
  'Q': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFCC00" />
    </svg>
  ),
  'R': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#CC0000" />
      <rect x="40" y="0" width="20" height="100" fill="#FFCC00" />
      <rect x="0" y="40" width="100" height="20" fill="#FFCC00" />
    </svg>
  ),
  'S': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
      <rect x="25" y="25" width="50" height="50" fill="#003399" />
    </svg>
  ),
  'T': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="33.3" height="100" fill="#CC0000" />
      <rect x="33.3" y="0" width="33.3" height="100" fill="#FFFFFF" />
      <rect x="66.6" y="0" width="33.4" height="100" fill="#003399" />
    </svg>
  ),
  'U': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="50" height="50" fill="#CC0000" />
      <rect x="50" y="0" width="50" height="50" fill="#FFFFFF" />
      <rect x="0" y="50" width="50" height="50" fill="#FFFFFF" />
      <rect x="50" y="50" width="50" height="50" fill="#CC0000" />
    </svg>
  ),
  'V': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
      <line x1="0" y1="0" x2="100" y2="100" stroke="#CC0000" strokeWidth="15" />
      <line x1="100" y1="0" x2="0" y2="100" stroke="#CC0000" strokeWidth="15" />
    </svg>
  ),
  'W': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#003399" />
      <rect x="15" y="15" width="70" height="70" fill="#FFFFFF" />
      <rect x="30" y="30" width="40" height="40" fill="#CC0000" />
    </svg>
  ),
  'X': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFFFFF" />
      <rect x="40" y="0" width="20" height="100" fill="#003399" />
      <rect x="0" y="40" width="100" height="20" fill="#003399" />
    </svg>
  ),
  'Y': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <rect x="0" y="0" width="100" height="100" fill="#FFCC00" />
      <path d="M100 0 L80 0 L100 20 Z" fill="#CC0000" />
      <path d="M60 0 L40 0 L100 60 L100 40 Z" fill="#CC0000" />
      <path d="M20 0 L0 0 L100 100 L100 80 Z" fill="#CC0000" />
      <path d="M0 20 L0 40 L60 100 L80 100 Z" fill="#CC0000" />
      <path d="M0 60 L0 80 L20 100 L40 100 Z" fill="#CC0000" />
    </svg>
  ),
  'Z': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 0 L50 50 L100 0 Z" fill="#000000" />
      <path d="M100 0 L50 50 L100 100 Z" fill="#CC0000" />
      <path d="M100 100 L50 50 L0 100 Z" fill="#003399" />
      <path d="M0 100 L50 50 L0 0 Z" fill="#FFCC00" />
    </svg>
  ),
  '0': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 60 L0 80 Z" fill="#FFCC00" />
      <path d="M40 28 L60 32 L60 68 L40 72 Z" fill="#CC0000" />
    </svg>
  ),
  '1': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 60 L0 80 Z" fill="#FFFFFF" />
      <circle cx="40" cy="50" r="15" fill="#CC0000" />
    </svg>
  ),
  '2': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 60 L0 80 Z" fill="#003399" />
      <circle cx="40" cy="50" r="15" fill="#FFFFFF" />
    </svg>
  ),
  '3': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L33 26.6 L33 73.4 L0 80 Z" fill="#CC0000" />
      <path d="M33 26.6 L66 33.2 L66 66.8 L33 73.4 Z" fill="#FFFFFF" />
      <path d="M66 33.2 L100 40 L100 60 L66 66.8 Z" fill="#003399" />
    </svg>
  ),
  '4': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 60 L0 80 Z" fill="#CC0000" />
      <path d="M0 45 L100 48 L100 52 L0 55 Z" fill="#FFFFFF" />
      <path d="M35 27 L45 29 L45 71 L35 73 Z" fill="#FFFFFF" />
    </svg>
  ),
  '5': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L50 30 L50 70 L0 80 Z" fill="#FFCC00" />
      <path d="M50 30 L100 40 L100 60 L50 70 Z" fill="#003399" />
    </svg>
  ),
  '6': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 50 L0 50 Z" fill="#000000" />
      <path d="M0 50 L100 50 L100 60 L0 80 Z" fill="#FFFFFF" />
    </svg>
  ),
  '7': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 50 L0 50 Z" fill="#CC0000" />
      <path d="M0 50 L100 50 L100 60 L0 80 Z" fill="#FFCC00" />
    </svg>
  ),
  '8': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L100 40 L100 60 L0 80 Z" fill="#FFFFFF" />
      <path d="M0 45 L100 48 L100 52 L0 55 Z" fill="#CC0000" />
      <path d="M35 27 L45 29 L45 71 L35 73 Z" fill="#CC0000" />
    </svg>
  ),
  '9': (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <path d="M0 20 L25 25 L25 75 L0 80 Z" fill="#FFFFFF" />
      <path d="M25 25 L50 30 L50 70 L25 75 Z" fill="#000000" />
      <path d="M50 30 L75 35 L75 65 L50 70 Z" fill="#CC0000" />
      <path d="M75 35 L100 40 L100 60 L75 65 Z" fill="#FFCC00" />
    </svg>
  ),
  ' ': (
    <div className="w-full h-full bg-transparent border-2 border-dashed border-[#cbd5e1] rounded-md flex items-center justify-center">
      <span className="text-[#cbd5e1] text-[10px] uppercase font-mono">Space</span>
    </div>
  )
};

export default function App() {
  const [message, setMessage] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const captureRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSubmittedMessage(message.toUpperCase());
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#003399', '#CC0000', '#FFCC00', '#FFFFFF']
    });
  };

  const handleDownload = async () => {
    if (!captureRef.current) return;
    setIsDownloading(true);
    
    try {
      // Ensure we are at the top of the page to avoid offset issues with html2canvas
      const scrollY = window.scrollY;
      window.scrollTo(0, 0);

      // Small delay to ensure any animations or layout shifts are settled
      await new Promise(resolve => setTimeout(resolve, 100));

      const canvas = await html2canvas(captureRef.current, {
        backgroundColor: '#ffffff',
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        // Explicitly set dimensions to avoid issues with hidden overflows
        width: captureRef.current.offsetWidth,
        height: captureRef.current.offsetHeight,
      });

      // Restore scroll position
      window.scrollTo(0, scrollY);

      const link = document.createElement('a');
      link.download = `nautical-cipher-${Date.now()}.png`;
      link.href = canvas.toDataURL('image/png', 1.0);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.8 },
        colors: ['#003399', '#CC0000', '#FFCC00']
      });
    } catch (err) {
      console.error('Failed to capture flags:', err);
      alert('Sorry, there was an error generating the image. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleClear = () => {
    setMessage('');
    setSubmittedMessage('');
  };

  return (
    <div className="min-h-screen bg-[#E4E3E0] text-[#141414] font-sans selection:bg-[#003399] selection:text-white">
      {/* Header */}
      <header className="border-b border-[#141414] p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-[#141414] text-[#E4E3E0] rounded-lg">
            <Anchor size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tighter uppercase italic font-serif">Nautical Signal Cipher</h1>
            <p className="text-xs opacity-60 font-mono uppercase tracking-widest">Code Generation System v1.0</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-xs font-mono opacity-50">
          <Ship size={14} />
          <span>LAT: 37.7749° N, LON: 122.4194° W</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-6 md:p-12 space-y-12">
        {/* Input Section */}
        <section className="bg-white border border-[#141414] p-8 rounded-2xl shadow-[8px_8px_0px_0px_rgba(20,20,20,1)]">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <Info size={14} />
                Enter Secret Message
              </label>
              <input
                id="message"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="TYPE YOUR MESSAGE HERE..."
                className="w-full bg-[#f8fafc] border-2 border-[#141414] p-4 rounded-xl text-xl font-mono focus:outline-none focus:ring-4 focus:ring-[#003399]/10 transition-all placeholder:opacity-30"
                maxLength={100}
              />
              <p className="text-[10px] opacity-50 font-mono uppercase">Supports A-Z, 0-9, and Spaces. Max 100 characters.</p>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                className="flex-1 md:flex-none bg-[#141414] text-[#E4E3E0] px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#003399] transition-colors flex items-center justify-center gap-2 group"
              >
                Generate Code
                <RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-500" />
              </button>
              
              <button
                type="button"
                onClick={handleClear}
                className="flex-1 md:flex-none border-2 border-[#141414] px-8 py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-slate-100 transition-colors"
              >
                Clear
              </button>
            </div>
          </form>
        </section>

        {/* Output Section */}
        <AnimatePresence mode="wait">
          {submittedMessage && (
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-widest italic font-serif">Encoded Signal Output</h2>
                <button
                  onClick={handleDownload}
                  disabled={isDownloading}
                  className="bg-[#CC0000] text-white px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#990000] transition-colors disabled:opacity-50"
                >
                  <Download size={14} />
                  {isDownloading ? 'Processing...' : 'Download Image'}
                </button>
              </div>

              <div 
                ref={captureRef}
                className="bg-white border border-[#141414] p-10 rounded-2xl shadow-[8px_8px_0px_0px_rgba(20,20,20,1)] overflow-hidden"
              >
                <div className="mb-8 border-b border-[#f1f5f9] pb-4 flex justify-between items-end">
                  <div>
                    <p className="text-[10px] font-mono uppercase opacity-40">Message ID: {Math.random().toString(36).substring(7).toUpperCase()}</p>
                    <p className="text-sm font-mono font-bold">SECRET COMMUNICATION</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-mono uppercase opacity-40">Date</p>
                    <p className="text-xs font-mono">{new Date().toLocaleDateString()}</p>
                  </div>
                </div>

                <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-4">
                  {submittedMessage.split('').map((char, idx) => (
                    <motion.div
                      key={`${char}-${idx}`}
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: idx * 0.03, type: 'spring' }}
                      className="aspect-square flex flex-col items-center gap-1"
                    >
                      <div className="w-full aspect-square bg-[#f8fafc] border border-[#e2e8f0] rounded shadow-sm overflow-hidden p-1">
                        {FLAG_DATA[char] || (
                          <div className="w-full h-full bg-[#e2e8f0] flex items-center justify-center text-[#94a3b8]">
                            ?
                          </div>
                        )}
                      </div>
                      <span data-html2canvas-ignore className="text-[8px] font-mono font-bold opacity-30">{char === ' ' ? 'SPACE' : char}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-12 pt-6 border-t border-[#f1f5f9] flex justify-between items-center">
                  <div className="flex gap-1">
                    {[1,2,3,4].map(i => <div key={i} className="w-1 h-1 bg-[#141414] rounded-full opacity-20" />)}
                  </div>
                  <p className="text-[8px] font-mono uppercase opacity-30">End of Transmission</p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Legend / Info */}
        {!submittedMessage && (
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6 opacity-60">
            <div className="border border-[#141414] p-6 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest">How it works</h3>
              <p className="text-xs leading-relaxed">The International Code of Signals (ICS) uses flags to represent letters and numbers. This tool converts your text into these visual signals for use in puzzles, games, or nautical themed designs.</p>
            </div>
            <div className="border border-[#141414] p-6 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest">Cipher Games</h3>
              <p className="text-xs leading-relaxed">Print your downloaded message and challenge others to decode it using a standard nautical flag chart. Perfect for escape rooms, scouts, or maritime enthusiasts.</p>
            </div>
            <div className="border border-[#141414] p-6 rounded-xl space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-widest">Downloadable</h3>
              <p className="text-xs leading-relaxed">High-resolution PNG generation ensures your coded messages look crisp when printed or shared digitally.</p>
            </div>
          </section>
        )}
      </main>

      <footer className="mt-20 border-t border-[#141414] p-8 text-center bg-white">
        <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-40">
          &copy; {new Date().getFullYear()} Nautical Signal Cipher System // Secure Channel
        </p>
      </footer>
    </div>
  );
}
