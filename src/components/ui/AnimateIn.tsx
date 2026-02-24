'use client';

import { motion, type Variants } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';
import { fadeInUp, fadeIn, slideInLeft, slideInRight, scaleIn } from '@/lib/animations';

const variantMap: Record<string, Variants> = {
  fadeInUp,
  fadeIn,
  slideInLeft,
  slideInRight,
  scaleIn,
};

interface AnimateInProps {
  children: ReactNode;
  variant?: keyof typeof variantMap;
  delay?: number;
  className?: string;
}

export default function AnimateIn({
  children,
  variant = 'fadeInUp',
  delay = 0,
  className,
}: AnimateInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const variants = variantMap[variant] || fadeInUp;

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
