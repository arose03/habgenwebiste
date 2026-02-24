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
          transition={{ duration: 1 }}
          className="w-full h-full"
        >
          <ParticleField />
        </motion.div>
      </div>

      {/* Mobile fallback gradient */}
      <div className="absolute inset-0 md:hidden bg-gradient-to-b from-black via-[#050510] to-black" />

      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black z-[1]" />

      {/* Gradient blobs */}
      <GradientBlob
        color="cyan"
        size={500}
        className="top-1/4 -left-40 z-[1]"
        animation={1}
      />
      <GradientBlob
        color="purple"
        size={400}
        className="bottom-1/4 -right-32 z-[1]"
        animation={2}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-xs tracking-[0.4em] uppercase text-[#00D4FF] mb-8 font-body"
        >
          Next-Generation Insurance Infrastructure
        </motion.p>

        {/* Headline */}
        <h1 className="mb-8">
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
                className="text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight font-display"
              >
                {line === 'Data & Intelligence' ? (
                  <>
                    <span className="bg-gradient-to-r from-[#00D4FF] to-[#7B61FF] bg-clip-text text-transparent">
                      Data
                    </span>
                    <span> &amp; Intelligence</span>
                  </>
                ) : (
                  line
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
          className="max-w-2xl mx-auto text-lg text-zinc-400 mb-12 leading-relaxed font-body font-light"
        >
          HABGEN combines 25 years of habitational expertise with advanced
          analytics to deliver smarter property coverage, faster.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton>
            <a
              href="#platform"
              className="inline-flex bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-[#00D4FF] transition-colors duration-300"
            >
              Explore Platform
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="#"
              className="inline-flex items-center gap-2 border border-white/20 px-8 py-4 rounded-full text-white hover:border-white/40 transition-all duration-300"
            >
              <Play className="w-4 h-4" fill="currentColor" />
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-zinc-500">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-zinc-500 animate-bounce-subtle" />
      </motion.div>
    </section>
  );
}
