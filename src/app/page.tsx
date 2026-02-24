'use client';

import SmoothScroll from '@/components/layout/SmoothScroll';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import LogoTicker from '@/components/sections/LogoTicker';
import ProblemStatement from '@/components/sections/ProblemStatement';
import Platform from '@/components/sections/Platform';
import DataVisualization from '@/components/sections/DataVisualization';
import Metrics from '@/components/sections/Metrics';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main>
        <Hero />
        <LogoTicker />
        <ProblemStatement />
        <Platform />
        <DataVisualization />
        <Metrics />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
