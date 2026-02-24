'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote:
      "HABGEN's data-driven approach saved us 42% on our student housing portfolio across 6 SEC campuses.",
    author: 'VP of Risk',
    company: 'National Student Housing Operator',
    metric: '42% saved',
  },
  {
    quote:
      'Finally, an insurer that understands work order data is the real indicator of property health.',
    author: 'Director of Operations',
    company: 'Multifamily REIT',
    metric: 'Real-time data',
  },
  {
    quote:
      'The IoT integration for freeze prevention alone prevented $2M in potential claims last winter.',
    author: 'Asset Manager',
    company: 'Texas Portfolio Owner',
    metric: '$2M prevented',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 relative" id="about">
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, #000 0%, #030306 50%, #000 100%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <AnimateIn variant="fadeInUp">
          <div className="text-center mb-16">
            <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body">
              Trusted Partners
            </p>
            <h2
              className="text-[clamp(2rem,5vw,3.5rem)] font-extrabold tracking-tight"
              style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
            >
              Trusted by Operators Who<br className="hidden md:block" /> Demand More
            </h2>
          </div>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.15}>
              <div className="relative bg-gradient-to-b from-[#0c0c0c] to-[#080808] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#252525] transition-all duration-500 h-full group">
                {/* Top accent line */}
                <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#00D4FF]/10 to-transparent group-hover:via-[#00D4FF]/25 transition-all duration-500" />

                {/* Metric badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00D4FF]/[0.06] border border-[#00D4FF]/10 mb-6">
                  <Star className="w-3 h-3 text-[#00D4FF]" fill="currentColor" />
                  <span className="text-[11px] text-[#00D4FF] font-mono tracking-wider">{t.metric}</span>
                </div>

                <p className="text-zinc-300 leading-[1.7] mb-8 text-[15px] font-body font-light">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="border-t border-[#151515] pt-5">
                  <p className="text-white text-sm font-medium font-body">
                    {t.author}
                  </p>
                  <p className="text-zinc-500 text-sm font-body mt-0.5">
                    {t.company}
                  </p>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
