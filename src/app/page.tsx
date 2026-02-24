'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import LogoTicker from '@/components/sections/LogoTicker';
import ProblemStatement from '@/components/sections/ProblemStatement';
import Platform from '@/components/sections/Platform';
import Metrics from '@/components/sections/Metrics';
import DataVisualization from '@/components/sections/DataVisualization';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoTicker />
        <ProblemStatement />
        <Platform />
        <Metrics />
        <DataVisualization />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
