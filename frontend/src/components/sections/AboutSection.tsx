'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';
import { siteData } from '@/data/siteData';
import { motion } from 'framer-motion';
import { BlurText } from '@/components/ui/BlurText';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-us" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto">
      {/* Top Header Row */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-16 items-start pb-12 sm:pb-16"
      >
        <div className="md:col-span-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A] leading-[1.15]">
            {siteData.about.heading}
          </h2>
        </div>
        <div className="md:col-span-6">
          <BlurText 
            text={siteData.about.description}
            className="text-sm sm:text-base text-neutral-600 leading-relaxed" 
          />
        </div>
      </motion.div>

      {/* Visual Content: Photo & #1 Team Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Team Photo Container */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-8 relative rounded-[28px] overflow-hidden min-h-[360px] sm:min-h-[440px] shadow-card group"
        >
          <Image
            src={siteData.about.imageSrc}
            alt="Zovixe Digital Studio systems architecture consulting team"
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 1024px) 100vw, 66vw"
            priority
          />
          {/* Circular badge overlay in top-left */}
          <div className="absolute top-5 left-5 w-11 h-11 rounded-full bg-[#0A0A0A]/90 backdrop-blur-md text-white flex items-center justify-center shadow-lg border border-white/10">
            <Sparkles className="w-5 h-5 text-[#F5C518]" />
          </div>
        </motion.div>

        {/* #1 Team Card */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="lg:col-span-4 bg-white rounded-[28px] p-8 sm:p-10 border border-neutral-200/90 shadow-card flex flex-col justify-between hover:shadow-float transition-shadow duration-300"
        >
          <div>
            <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#F5C518] mb-4">
              Partnership
            </span>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
              {siteData.about.teamBadge}
            </h3>
            <BlurText 
              text={siteData.about.teamBadgeText}
              className="mt-6 text-sm text-neutral-600 leading-relaxed" 
              delay={0.4}
            />
          </div>

          <div className="pt-8 border-t border-neutral-100 mt-6 flex items-center justify-between text-xs font-semibold text-neutral-900">
            <span>Successful Systems Deployed</span>
            <span className="text-[#0A0A0A] bg-neutral-100 px-3 py-1 rounded-full">
              100%
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
