'use client';

import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-[#0B1120] overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1120]/60 via-[#0B1120]/80 to-[#0B1120]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-32 pb-24 md:pt-40 md:pb-32">
        {/* Badge */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 text-[13px] text-blue-300/80 bg-blue-500/10 border border-blue-500/15 px-3.5 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
            Backed by Accelerant Insurance
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-extrabold text-white leading-[1.08] tracking-tight max-w-3xl mb-6">
          Smarter property underwriting,{' '}
          <span className="text-blue-400">powered by data.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 leading-relaxed">
          HABGEN combines 25 years of habitational expertise with advanced
          analytics to deliver better coverage, faster.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href="#platform"
            className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold text-[15px] px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors"
          >
            Explore Platform
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 border border-white/15 text-white font-medium text-[15px] px-7 py-3.5 rounded-lg hover:bg-white/5 transition-colors"
          >
            Talk to Us
          </a>
        </div>

        {/* Quick stats */}
        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { value: '50', label: 'States' },
            { value: '250+', label: 'Universities' },
            { value: '$500M+', label: 'Premium Opportunity' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl md:text-3xl font-bold text-white">{stat.value}</p>
              <p className="text-[13px] text-gray-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
