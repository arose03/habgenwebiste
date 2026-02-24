'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const testimonials = [
  {
    quote:
      "HABGEN's data-driven approach saved us 42% on our student housing portfolio across 6 SEC campuses.",
    author: 'VP of Risk',
    company: 'National Student Housing Operator',
  },
  {
    quote:
      'Finally, an insurer that understands work order data is the real indicator of property health.',
    author: 'Director of Operations',
    company: 'Multifamily REIT',
  },
  {
    quote:
      'The IoT integration for freeze prevention alone prevented $2M in potential claims last winter.',
    author: 'Asset Manager',
    company: 'Texas Portfolio Owner',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-32 bg-black" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <AnimateIn variant="fadeInUp">
          <p className="text-[#00D4FF] text-xs tracking-[0.3em] uppercase mb-4 font-body">
            Trusted Partners
          </p>
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-bold font-display tracking-tight mb-16">
            Trusted by Operators Who<br className="hidden md:block" /> Demand More
          </h2>
        </AnimateIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <AnimateIn key={i} variant="fadeInUp" delay={i * 0.15}>
              <div className="relative bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-8 hover:border-[#2a2a2a] transition-all duration-300 h-full">
                {/* Decorative quote mark */}
                <span className="absolute top-4 left-6 text-8xl text-[#00D4FF]/10 font-serif leading-none select-none pointer-events-none">
                  &ldquo;
                </span>
                <div className="relative z-10">
                  <p className="text-zinc-300 leading-relaxed mb-8 text-base font-body font-light">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="text-white text-sm font-medium font-body">
                      {t.author}
                    </p>
                    <p className="text-zinc-500 text-sm font-body">
                      {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </AnimateIn>
          ))}
        </div>
      </div>
    </section>
  );
}
