import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 md:py-28 bg-white" id="contact">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative bg-[#0B1120] rounded-3xl overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80&auto=format&fit=crop"
              alt=""
              className="w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1120] via-[#0B1120]/90 to-[#0B1120]/70" />
          </div>

          <div className="relative px-8 py-16 md:px-16 md:py-20 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
              Ready to transform your property coverage?
            </h2>
            <p className="text-gray-400 text-[16px] leading-relaxed mb-8">
              Join the next generation of data-driven habitational insurance.
              Let&apos;s talk about what HABGEN can do for your portfolio.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold text-[15px] px-7 py-3.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Start a Conversation
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@habgen.com"
                className="inline-flex items-center justify-center text-white/60 text-[14px] px-7 py-3.5 rounded-lg hover:text-white transition-colors"
              >
                hello@habgen.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
