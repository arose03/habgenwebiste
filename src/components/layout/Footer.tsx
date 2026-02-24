'use client';

import AnimateIn from '@/components/ui/AnimateIn';

const platformLinks = ['Property', 'General Liability', 'Analytics', 'IoT'];
const companyLinks = ['About', 'Careers', 'Contact', 'Press'];
const legalLinks = ['Privacy', 'Terms', 'Licenses'];

export default function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-black">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-16 pb-8">
        <AnimateIn variant="fadeInUp">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div>
              <svg
                viewBox="0 0 200 24"
                className="h-5 w-auto mb-4"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <text
                  x="0"
                  y="19"
                  fill="white"
                  fontFamily="system-ui, sans-serif"
                  fontSize="22"
                  fontWeight="800"
                  letterSpacing="8"
                >
                  HABGEN
                </text>
              </svg>
              <p className="text-zinc-500 text-sm leading-relaxed mb-4">
                Next-generation habitational<br />insurance infrastructure
              </p>
              <p className="text-zinc-600 text-xs">
                &copy; 2025 HABGEN. All rights reserved.
              </p>
            </div>

            {/* Platform */}
            <div>
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 font-medium">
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
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 font-medium">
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
              <h4 className="text-xs tracking-[0.2em] uppercase text-zinc-400 mb-4 font-medium">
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
          <div className="border-t border-zinc-800/50 pt-6">
            <p className="text-zinc-600 text-xs text-center">
              Backed by Accelerant Insurance
            </p>
          </div>
        </AnimateIn>
      </div>
    </footer>
  );
}
