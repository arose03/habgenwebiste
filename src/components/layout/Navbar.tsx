'use client';

import { useEffect, useState } from 'react';

const navLinks = [
  { label: 'Platform', href: '#platform' },
  { label: 'Coverage', href: '#coverage' },
  { label: 'About', href: '#about' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.06)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
          <a href="#" className={`text-[17px] font-extrabold tracking-tight ${scrolled ? 'text-gray-900' : 'text-white'}`}>
            HABGEN
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-[14px] transition-colors ${scrolled ? 'text-gray-500 hover:text-gray-900' : 'text-white/60 hover:text-white'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="#contact"
            className={`hidden md:inline-flex text-[14px] font-medium px-5 py-2 rounded-lg transition-colors ${
              scrolled
                ? 'bg-gray-900 text-white hover:bg-gray-800'
                : 'bg-white text-gray-900 hover:bg-gray-100'
            }`}
          >
            Get Started
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2"
            aria-label="Menu"
          >
            <div className="w-5 flex flex-col gap-1">
              <span className={`h-[1.5px] transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${mobileOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
              <span className={`h-[1.5px] transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`h-[1.5px] transition-all ${scrolled ? 'bg-gray-900' : 'bg-white'} ${mobileOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
            </div>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white pt-20 px-6 md:hidden">
          <div className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-lg text-gray-900"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="text-lg font-medium bg-gray-900 text-white px-6 py-3 rounded-lg text-center"
            >
              Get Started
            </a>
          </div>
        </div>
      )}
    </>
  );
}
