'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import { ClipboardList, Brain } from 'lucide-react';

export default function ProblemStatement() {
  return (
    <section className="py-20 md:py-32 bg-black" id="coverage">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-center">
          {/* Left — Editorial text (60%) */}
          <div className="lg:col-span-3">
            <AnimateIn variant="slideInLeft">
              <p className="text-2xl md:text-3xl lg:text-4xl leading-relaxed font-light text-zinc-300 font-body">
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
          <div className="lg:col-span-2 space-y-6">
            <AnimateIn variant="slideInRight" delay={0.1}>
              <div className="rounded-2xl p-8 bg-[#0a0a0a] border border-[#1a1a1a]">
                <ClipboardList className="w-8 h-8 text-zinc-500 mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2 font-display">
                  Traditional Underwriting
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed font-body">
                  Static spreadsheets, annual reviews, reactive pricing
                </p>
              </div>
            </AnimateIn>

            <AnimateIn variant="slideInRight" delay={0.25}>
              <div className="rounded-2xl p-8 bg-[#0a0a0a] border border-[#00D4FF]/30 shadow-[0_0_30px_rgba(0,212,255,0.08)]">
                <Brain className="w-8 h-8 text-[#00D4FF] mb-4" />
                <h3 className="text-lg font-semibold text-white mb-2 font-display">
                  HABGEN Intelligence
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed font-body">
                  Real-time work orders, IoT sensors, predictive scoring
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </div>
    </section>
  );
}
