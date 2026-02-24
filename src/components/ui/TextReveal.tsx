'use client';

import { motion } from 'framer-motion';
import { clipReveal } from '@/lib/animations';

interface TextRevealProps {
  text: string;
  delay?: number;
  className?: string;
}

export default function TextReveal({ text, delay = 0, className }: TextRevealProps) {
  return (
    <div className="overflow-hidden">
      <motion.div
        variants={clipReveal}
        initial="hidden"
        animate="visible"
        transition={{ delay }}
        className={className}
      >
        {text}
      </motion.div>
    </div>
  );
}
