'use client';

import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import MagneticButton from '@/components/ui/MagneticButton';
import GradientBlob from '@/components/ui/GradientBlob';
import { ChevronDown, Play } from 'lucide-react';

const ParticleField = dynamic(() => import('@/components/ui/ParticleField'), {
  ssr: false,
});

const headlineLines = ['Underwriting', 'Reimagined by', 'Data & Intelligence'];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Canvas particle background — hidden on mobile */}
      <div className="absolute inset-0 hidden md:block">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
          className="w-full h-full"
        >
          <ParticleField />
        </motion.div>
      </div>

      {/* Mobile fallback gradient */}
      <div
        className="absolute inset-0 md:hidden"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, #0a1628 0%, #050510 40%, #000 70%)',
        }}
      />

      {/* Hero image overlay — adds depth with a faint glow */}
      <div
        className="absolute inset-0 z-[1] opacity-30 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent 0%, rgba(0,20,40,0.4) 40%, rgba(0,0,0,0.9) 75%, #000 100%)',
        }}
      />

      {/* Radial glow behind headline */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] z-[1] pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(0,212,255,0.05) 0%, rgba(123,97,255,0.03) 30%, transparent 60%)',
        }}
      />

      {/* Gradient blobs */}
      <GradientBlob color="cyan" size={600} className="top-1/4 -left-60 z-[1]" animation={1} />
      <GradientBlob color="purple" size={500} className="bottom-1/4 -right-40 z-[1]" animation={2} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-[#00D4FF]/20 bg-[#00D4FF]/[0.04]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] animate-pulse-dot" />
            <span className="text-xs tracking-[0.3em] uppercase text-[#00D4FF]/90 font-body">
              Next-Generation Insurance Infrastructure
            </span>
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="mb-10">
          {headlineLines.map((line, i) => (
            <div key={i} className="overflow-hidden">
              <motion.div
                initial={{ clipPath: 'inset(100% 0 0 0)' }}
                animate={{ clipPath: 'inset(0% 0 0 0)' }}
                transition={{
                  delay: 0.8 + i * 0.15,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="text-[clamp(2.5rem,8vw,6.5rem)] font-extrabold leading-[0.92] tracking-tight"
                style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
              >
                {line === 'Data & Intelligence' ? (
                  <>
                    <span className="bg-gradient-to-r from-[#00D4FF] via-[#4DA8FF] to-[#7B61FF] bg-clip-text text-transparent">
                      Data
                    </span>
                    <span className="text-white"> &amp; Intelligence</span>
                  </>
                ) : (
                  <span className="text-white">{line}</span>
                )}
              </motion.div>
            </div>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="max-w-2xl mx-auto text-[17px] text-zinc-400 mb-14 leading-[1.7] font-body font-light"
        >
          HABGEN combines 25 years of habitational expertise with advanced
          analytics to deliver smarter property coverage, faster.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <MagneticButton>
            <a
              href="#platform"
              className="inline-flex bg-white text-black px-9 py-4 rounded-full font-semibold text-[15px] hover:bg-[#00D4FF] hover:shadow-[0_0_30px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              Explore Platform
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#"
              className="inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-9 py-4 rounded-full text-white text-[15px] hover:border-white/30 hover:bg-white/[0.06] transition-all duration-300"
            >
              <Play className="w-3.5 h-3.5" fill="currentColor" />
              Watch Demo
            </a>
          </MagneticButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-600">
          Scroll
        </span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-zinc-600 to-transparent animate-bounce-subtle" />
      </motion.div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-black to-transparent z-[2]" />
    </section>
  );
}
