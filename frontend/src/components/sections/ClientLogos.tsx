'use client';

import React from 'react';
import { siteData } from '@/data/siteData';
import { motion } from 'framer-motion';

export const ClientLogos: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto border-t border-neutral-200/80">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Side: 2-column or 3-column monochrome client logo grid */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 items-center">
          {siteData.clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
              className="flex items-center justify-center p-5 rounded-2xl bg-white/70 border border-neutral-200/60 shadow-xs hover:border-neutral-400 hover:scale-105 transition-all duration-300"
            >
              <span className="text-base sm:text-lg font-bold tracking-tight text-neutral-400 hover:text-neutral-900 transition-colors">
                {client.logoText}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Right Side: Heading */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5 text-left lg:text-right"
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] leading-tight">
            Clients we have <br className="hidden sm:inline" />
            enjoyed working with
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-neutral-500 max-w-md ml-auto">
            From visionary seed-stage founders to global enterprise leaders, we engineer compounding brand momentum.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
