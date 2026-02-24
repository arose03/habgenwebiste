'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'About', href: '#about' },
];

function HabgenLogo({ className = 'h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 32"
      className={`${className} w-auto`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* H */}
      <rect x="0" y="4" width="3.5" height="24" fill="white" />
      <rect x="3.5" y="13" width="14" height="3.5" fill="white" />
      <rect x="17.5" y="4" width="3.5" height="24" fill="white" />
      {/* A */}
      <polygon points="32,28 38.5,4 42,4 48.5,28 44.5,28 43,22 37.5,22 36,28" fill="white" />
      <polygon points="38.5,18.5 42,18.5 40.25,10" fill="black" />
      {/* B */}
      <rect x="58" y="4" width="3.5" height="24" fill="white" />
      <path d="M61.5,4 L72,4 Q77,4 77,10 Q77,14 73,15 Q78,16 78,21 Q78,28 72,28 L61.5,28 L61.5,24.5 L71,24.5 Q74,24.5 74,21.5 Q74,18.5 71,18.5 L61.5,18.5 L61.5,15 L70,15 Q73,15 73,11.5 Q73,7.5 70,7.5 L61.5,7.5 Z" fill="white" />
      {/* G */}
      <path d="M91,8 Q87,4 82,4 Q88,4 91,8 Z" fill="white" />
      <path d="M96,16 Q96,4 87,4 Q82,4 79,8 L79,8 Q82,5 87,5 L87,5 Q94.5,5 94.5,16 Q94.5,27 87,27 Q82,27 79,24 L79,24 L79,17 L89,17 L89,20 L82.5,20 L82.5,23 Q84,25 87,25 Q93,25 93,16 Z" fill="white" />
      {/* E */}
      <rect x="106" y="4" width="3.5" height="24" fill="white" />
      <rect x="106" y="4" width="17" height="3.5" fill="white" />
      <rect x="106" y="14" width="14" height="3.5" fill="white" />
      <rect x="106" y="24.5" width="17" height="3.5" fill="white" />
      {/* N */}
      <rect x="133" y="4" width="3.5" height="24" fill="white" />
      <polygon points="136.5,4 150,24 150,4 153.5,4 153.5,28 150,28 136.5,8 136.5,28 133,28 133,4" fill="white" />
    </svg>
  );
}

export { HabgenLogo };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-black/80 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center">
            <span className="text-[22px] font-extrabold tracking-[0.3em] text-white" style={{ fontFamily: "'Syne', system-ui, sans-serif" }}>
              HABGEN
            </span>
          </a>

          {/* Center Nav Links — Desktop */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.5 }}
                className="text-[13px] tracking-[0.2em] uppercase text-zinc-400 hover:text-white transition-colors duration-300"
              >
                {link.label}
              </motion.a>
            ))}
          </div>

          {/* CTA — Desktop */}
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden md:inline-flex border border-white/10 px-6 py-2.5 rounded-full text-sm tracking-wider text-white hover:border-[#00D4FF]/50 hover:shadow-[0_0_20px_rgba(0,212,255,0.15)] hover:bg-white/[0.03] transition-all duration-300"
          >
            Get Started
          </motion.a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1.5px] bg-white block"
            />
            <motion.span
              animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
              className="w-6 h-[1.5px] bg-white block"
            />
            <motion.span
              animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              className="w-6 h-[1.5px] bg-white block"
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-2xl tracking-[0.2em] uppercase text-zinc-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="border border-white/10 px-8 py-3 rounded-full text-sm tracking-wider text-white hover:border-[#00D4FF]/50 transition-all"
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
