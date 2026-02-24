'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const partners = [
  { name: 'Accelerant', highlight: false },
  { name: 'AM Best A-', highlight: true },
  { name: '50+ Universities', highlight: false },
  { name: '1,200+ Properties', highlight: true },
  { name: 'SEC Conference', highlight: false },
  { name: 'Big 12', highlight: false },
  { name: 'IoT Connected', highlight: true },
  { name: 'Data-Driven', highlight: false },
];

export default function LogoTicker() {
  return (
    <AnimateIn variant="fadeIn">
      <section className="border-y border-zinc-800/40 py-8 overflow-hidden bg-gradient-to-r from-black via-[#030306] to-black relative">
        {/* Left/right fades */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex animate-ticker whitespace-nowrap">
          {[...partners, ...partners].map((p, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-10 md:px-14 flex items-center gap-3"
            >
              {/* Decorative diamond */}
              <span className="w-1.5 h-1.5 rotate-45 bg-zinc-700 flex-shrink-0" />
              <span
                className={`text-[13px] tracking-[0.18em] uppercase font-medium transition-opacity duration-300 cursor-default font-body ${
                  p.highlight ? 'text-zinc-400 opacity-60 hover:opacity-100' : 'text-zinc-500 opacity-40 hover:opacity-80'
                }`}
              >
                {p.name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </AnimateIn>
  );
}
