'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const platformLinks = ['Property', 'General Liability', 'Analytics', 'IoT'];
const companyLinks = ['About', 'Careers', 'Contact', 'Press'];
const legalLinks = ['Privacy', 'Terms', 'Licenses'];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800/60 bg-gradient-to-b from-black to-[#030303]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-20 pb-10">
        <AnimateIn variant="fadeInUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <span
                className="text-xl font-extrabold tracking-[0.3em] text-white block mb-4"
                style={{ fontFamily: "'Syne', system-ui, sans-serif" }}
              >
                HABGEN
              </span>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                Next-generation habitational<br />insurance infrastructure
              </p>
              <p className="text-zinc-600 text-xs">
                &copy; 2025 HABGEN. All rights reserved.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-5 font-medium">
                Platform
              </h4>
              <ul className="space-y-3">
                {platformLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-500 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-5 font-medium">
                Company
              </h4>
              <ul className="space-y-3">
                {companyLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-500 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-5 font-medium">
                Legal
              </h4>
              <ul className="space-y-3">
                {legalLinks.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-zinc-500 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-zinc-800/40 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-zinc-600 text-xs">
              Backed by Accelerant Insurance
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">LinkedIn</a>
              <a href="#" className="text-zinc-600 hover:text-zinc-400 text-xs transition-colors">Twitter</a>
            </div>
          </div>
        </AnimateIn>
      </div>
    </footer>
  );
}
