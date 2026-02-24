'use client';

import AnimateIn from '@/components/ui/AnimateIn';
import MagneticButton from '@/components/ui/MagneticButton';
import GradientBlob from '@/components/ui/GradientBlob';

export default function CTA() {
  return (
    <section className="py-28 md:py-40 relative overflow-hidden" id="contact">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 70%)',
          }}
        />
      </div>
      <GradientBlob color="cyan" size={500} className="top-10 left-1/4" animation={1} />
      <GradientBlob color="purple" size={400} className="bottom-10 right-1/4" animation={2} />
      <GradientBlob color="cyan" size={350} className="top-1/2 right-10" animation={1} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 text-center">
        <AnimateIn variant="fadeInUp">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-bold font-display tracking-tight leading-tight mb-6">
            Ready to Transform Your<br className="hidden md:block" /> Property Coverage?
          </h2>
        </AnimateIn>

        <AnimateIn variant="fadeInUp" delay={0.15}>
          <p className="text-zinc-400 text-lg mb-10 font-body font-light">
            Join the next generation of data-driven habitational insurance.
          </p>
        </AnimateIn>

        <AnimateIn variant="scaleIn" delay={0.3}>
          <MagneticButton className="inline-block">
            <a
              href="#"
              className="inline-flex bg-[#00D4FF] text-black px-10 py-5 rounded-full text-lg font-medium hover:scale-105 hover:shadow-[0_0_40px_rgba(0,212,255,0.3)] transition-all duration-300"
            >
              Start a Conversation
            </a>
          </MagneticButton>
        </AnimateIn>

        <AnimateIn variant="fadeIn" delay={0.5}>
          <p className="text-zinc-600 text-sm mt-8 font-body">
            or email us at{' '}
            <a
              href="mailto:hello@habgen.com"
              className="text-zinc-500 hover:text-white transition-colors underline underline-offset-4"
            >
              hello@habgen.com
            </a>
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
