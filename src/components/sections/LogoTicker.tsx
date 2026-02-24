'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const partners = [
  'Accelerant',
  'AM Best A-',
  '50+ Universities',
  '1,200+ Properties',
  'SEC Conference',
  'Big 12',
  'IoT Connected',
  'Data-Driven',
];

export default function LogoTicker() {
  return (
    <AnimateIn variant="fadeIn">
      <section className="border-y border-zinc-800/50 py-6 overflow-hidden bg-black relative">
        <div className="flex animate-ticker whitespace-nowrap">
          {[...partners, ...partners].map((name, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-12 flex items-center"
            >
              <span className="text-sm tracking-[0.15em] uppercase text-zinc-500 font-medium opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-default font-body">
                {name}
              </span>
            </div>
          ))}
        </div>
      </section>
    </AnimateIn>
  );
}
