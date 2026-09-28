'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const FloatingDashboards: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden perspective-[1200px]">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] preserve-3d" style={{ transformStyle: 'preserve-3d' }}>
        
        {/* Dashboard Layer 1 (Bottom) */}
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-white/40 border border-neutral-200 shadow-xl rounded-2xl backdrop-blur-sm"
          style={{ transform: 'rotateX(55deg) rotateZ(-40deg) translateZ(-100px)' }}
        >
          {/* Faux UI Elements */}
          <div className="p-6 space-y-4 opacity-30">
            <div className="w-1/3 h-4 bg-neutral-300 rounded" />
            <div className="w-full h-32 bg-neutral-200 rounded-lg" />
            <div className="grid grid-cols-3 gap-4">
              <div className="h-20 bg-neutral-200 rounded-lg" />
              <div className="h-20 bg-neutral-200 rounded-lg" />
              <div className="h-20 bg-neutral-200 rounded-lg" />
            </div>
          </div>
        </motion.div>

        {/* Dashboard Layer 2 (Middle) */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute inset-8 bg-white/60 border border-neutral-200 shadow-2xl rounded-2xl backdrop-blur-md"
          style={{ transform: 'rotateX(55deg) rotateZ(-40deg) translateZ(0px)' }}
        >
          <div className="p-6 space-y-4 opacity-50">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#F5C518]/80" />
              <div className="flex-1 space-y-2">
                <div className="w-1/2 h-4 bg-neutral-300 rounded" />
                <div className="w-1/4 h-3 bg-neutral-200 rounded" />
              </div>
            </div>
            <div className="w-full h-40 bg-gradient-to-r from-neutral-100 to-neutral-200 rounded-lg" />
          </div>
        </motion.div>

        {/* Dashboard Layer 3 (Top) */}
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute inset-16 bg-white/90 border border-neutral-100 shadow-2xl rounded-2xl backdrop-blur-xl"
          style={{ transform: 'rotateX(55deg) rotateZ(-40deg) translateZ(100px)' }}
        >
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center border-b border-neutral-100 pb-4">
              <div className="w-32 h-5 bg-[#F5C518]/20 rounded border border-[#F5C518]/40" />
              <div className="w-8 h-8 rounded-full bg-neutral-100" />
            </div>
            <div className="space-y-3 pt-2">
              <div className="w-full h-8 bg-neutral-50 rounded" />
              <div className="w-full h-8 bg-neutral-50 rounded" />
              <div className="w-3/4 h-8 bg-neutral-50 rounded" />
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};
