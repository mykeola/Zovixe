'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface BlurTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const BlurText: React.FC<BlurTextProps> = ({ text, className = "", delay = 0 }) => {
  return (
    <p className={className}>
      {text.split(' ').map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: 'blur(8px)', opacity: 0, y: 4 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.2, ease: 'easeInOut', delay: delay + 0.02 * i }}
          style={{ display: 'inline-block' }}
        >
          {word}&nbsp;
        </motion.span>
      ))}
    </p>
  );
};
