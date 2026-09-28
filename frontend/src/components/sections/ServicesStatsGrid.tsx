'use client';

import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { siteData } from '@/data/siteData';
import { motion } from 'framer-motion';

export const ServicesStatsGrid: React.FC = () => {
  return (
    <section className="px-4 sm:px-6 max-w-6xl mx-auto pb-20 sm:pb-28">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        {/* CARD 1: Services Tag Cloud Collage */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white rounded-[24px] p-6 sm:p-7 border border-neutral-200/90 shadow-card flex flex-col justify-between min-h-[300px] hover:shadow-float transition-shadow duration-300"
        >
          <div>
            <h3 className="text-xl font-bold tracking-tight text-[#0A0A0A]">
              Services
            </h3>
          </div>

          <div className="relative py-6 flex flex-wrap gap-2.5 items-center justify-center">
            {/* Tag 1: Web Design */}
            <div className="w-full flex justify-center -mb-1">
              <span className="inline-block bg-[#0A0A0A] text-white text-xs font-semibold px-4 py-2 rounded-full -rotate-2 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Web Design
              </span>
            </div>

            {/* Tag 2: Social Media & Marketing */}
            <div className="flex items-center gap-2 justify-center">
              <span className="inline-block bg-white text-black border border-neutral-300 text-xs font-medium px-3.5 py-1.5 rounded-full rotate-1 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Social Media
              </span>
              <span className="inline-block bg-[#0A0A0A] text-white text-xs font-semibold px-4 py-2 rounded-full rotate-3 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Marketing
              </span>
            </div>

            {/* Sparkle + Paid Ads + Branding */}
            <div className="flex items-center gap-2 justify-center">
              <span className="w-6 h-6 rounded-full bg-[#F5C518]/20 flex items-center justify-center text-[#F5C518] hover:scale-125 transition-transform duration-200">
                <Sparkles className="w-3.5 h-3.5 fill-[#F5C518]" />
              </span>
              <span className="inline-block bg-white text-black border border-neutral-300 text-xs font-medium px-3.5 py-1.5 rounded-full -rotate-2 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Paid Ads
              </span>
              <span className="inline-block bg-white text-black border border-neutral-300 text-xs font-medium px-3.5 py-1.5 rounded-full rotate-2 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Branding
              </span>
            </div>

            {/* Content Creation */}
            <div className="w-full flex justify-center -mt-1">
              <span className="inline-block bg-[#0A0A0A] text-white text-xs font-semibold px-4 py-2 rounded-full -rotate-1 hover:rotate-0 hover:scale-105 transition-transform duration-200 shadow-sm cursor-default">
                Content Creation
              </span>
            </div>
          </div>

          <div className="text-[11px] text-neutral-400 font-medium tracking-wide">
            End-to-end full service capabilities
          </div>
        </motion.div>

        {/* CARD 2: Stacked Metrics Cards */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          {/* Top Black Card */}
          <div className="bg-[#0A0A0A] text-white rounded-[24px] p-6 sm:p-7 flex flex-col justify-center border border-neutral-900 shadow-card hover:shadow-float transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white group-hover:text-[#F5C518] transition-colors">
              {siteData.stats.users}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 leading-snug">
              {siteData.stats.usersCaption}
            </p>
          </div>

          {/* Bottom White Card */}
          <div className="bg-white text-black rounded-[24px] p-6 sm:p-7 flex flex-col justify-center border border-neutral-200/90 shadow-card hover:shadow-float transition-all duration-300 group">
            <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0A0A0A] group-hover:text-[#F5C518] transition-colors">
              {siteData.stats.funding}
            </div>
            <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-snug">
              {siteData.stats.fundingCaption}
            </p>
          </div>
        </motion.div>

        {/* CARD 3: Testimonial & Reviewer Avatars */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="bg-white rounded-[24px] p-6 sm:p-7 border border-neutral-200/90 shadow-card flex flex-col justify-between min-h-[300px] hover:shadow-float transition-shadow duration-300"
        >
          <div>
            <div className="w-9 h-9 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-800 mb-6">
              <Quote className="w-5 h-5 fill-neutral-800" />
            </div>

            <p className="text-base sm:text-lg font-semibold text-[#0A0A0A] leading-snug">
              &ldquo;{siteData.testimonial.quote}&rdquo;
            </p>
          </div>

          <div className="pt-8 border-t border-neutral-100 flex items-center justify-between">
            <div className="flex items-center -space-x-2">
              <div className="w-9 h-9 rounded-full bg-[#1C1814] text-white flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                {siteData.testimonial.reviewers[0].initials}
              </div>
              <div className="w-9 h-9 rounded-full bg-[#F5C518] text-black flex items-center justify-center text-xs font-bold ring-2 ring-white shadow-sm">
                {siteData.testimonial.reviewers[1].initials}
              </div>
            </div>
            <span className="text-xs font-medium text-neutral-500">
              Verified Partners
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
