'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import { ClipboardList, Brain, ArrowRight } from 'lucide-react';

export default function ProblemStatement() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden" id="coverage">
      {/* Subtle section background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, rgba(0,212,255,0.02) 0%, transparent 50%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Eyebrow */}
        <AnimateIn variant="fadeInUp">
          <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-6 font-body">
            The Problem
          </p>
        </AnimateIn>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20 items-start">
          {/* Left — Editorial text (60%) */}
          <div className="lg:col-span-3">
            <AnimateIn variant="slideInLeft">
              <p className="text-2xl md:text-3xl lg:text-[2.5rem] lg:leading-[1.4] leading-relaxed font-light text-zinc-300 font-body">
                Traditional insurers see buildings. We see{' '}
                <span className="text-[#00D4FF] font-mono font-bold">
                  $2.3M
                </span>{' '}
                in annual work orders,{' '}
                <span className="text-[#00D4FF] font-mono font-bold">
                  847
                </span>{' '}
                IoT sensor readings, and{' '}
                <span className="text-[#00D4FF] font-mono font-bold">
                  12
                </span>{' '}
                predictive risk factors that tell the real story.
              </p>
            </AnimateIn>
          </div>

          {/* Right — Cards (40%) */}
          <div className="lg:col-span-2 space-y-5">
            <AnimateIn variant="slideInRight" delay={0.1}>
              <div className="rounded-2xl p-7 bg-gradient-to-br from-[#0c0c0c] to-[#080808] border border-[#1a1a1a] relative group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-zinc-800/60 flex items-center justify-center">
                    <ClipboardList className="w-5 h-5 text-zinc-500" />
                  </div>
                  <h3 className="text-[15px] font-semibold text-zinc-300" style={{ fontFamily: "'Syne', system-ui, sans-serif" }}>
                    Traditional Underwriting
                  </h3>
                </div>
                <ul className="space-y-2.5 text-sm text-zinc-500 leading-relaxed font-body">
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-zinc-600" />
                    Static spreadsheets &amp; annual reviews
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-zinc-600" />
                    Reactive pricing models
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-zinc-600" />
                    Limited property-level data
                  </li>
                </ul>
              </div>
            </AnimateIn>

            {/* Arrow between cards */}
            <AnimateIn variant="fadeIn" delay={0.2}>
              <div className="flex justify-center py-1">
                <ArrowRight className="w-4 h-4 text-[#00D4FF]/40 rotate-90" />
              </div>
            </AnimateIn>

            <AnimateIn variant="slideInRight" delay={0.25}>
              <div className="rounded-2xl p-7 bg-gradient-to-br from-[#0a1018] to-[#080c12] border border-[#00D4FF]/20 shadow-[0_0_40px_rgba(0,212,255,0.06)] relative overflow-hidden">
                {/* Subtle inner glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-[#00D4FF]/[0.03] blur-3xl rounded-full pointer-events-none" />
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#00D4FF]/10 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-[#00D4FF]" />
                    </div>
                    <h3 className="text-[15px] font-semibold text-white" style={{ fontFamily: "'Syne', system-ui, sans-serif" }}>
                      HABGEN Intelligence
                    </h3>
                  </div>
                  <ul className="space-y-2.5 text-sm text-zinc-400 leading-relaxed font-body">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#00D4FF]" />
                      Real-time work order analytics
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#00D4FF]" />
                      IoT sensor integration
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-[#00D4FF]" />
                      Predictive risk scoring
                    </li>
                  </ul>
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
