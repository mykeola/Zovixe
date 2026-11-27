'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Project, ProjectCategory } from '@/types';
import { siteData } from '@/data/siteData';
import { apiClient } from '@/lib/api-client';
import { ArrowUpRight } from 'lucide-react';
import { SectionDivider } from '@/components/ui/SectionDivider';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: 'ai_implementation', label: 'AI Implementation Partner' },
  { key: 'ai_consulting', label: 'AI Consulting Partner' },
  { key: 'enterprise_ai', label: 'Enterprise AI Implementation' },
  { key: 'forward_deployed', label: 'Forward Deployed Engineering' },
  { key: 'startup_accelerator', label: 'Startup Accelerator' },
];

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('ai_implementation');
  const [projects, setProjects] = useState<Project[]>(siteData.fallbackProjects);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Fetch from Laravel 11 API with strict cleanup
  useEffect(() => {
    let isSubscribed = true;

    async function loadCategoryProjects() {
      setIsTransitioning(true);
      try {
        const response = await apiClient.getProjects(activeCategory);
        if (isSubscribed && response && response.success && Array.isArray(response.data) && response.data.length > 0) {
          setProjects(response.data);
          return;
        }
      } catch {
        // Silently fall back to bundled static data
      } finally {
        if (isSubscribed) {
          setIsTransitioning(false);
        }
      }

      if (isSubscribed) {
        const matched = siteData.fallbackProjects.filter(
          (p) => p.category === activeCategory
        );
        setProjects(matched.length > 0 ? matched : siteData.fallbackProjects);
      }
    }

    loadCategoryProjects();

    return () => {
      isSubscribed = false;
    };
  }, [activeCategory]);

  // Auto-cycle categories every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCategory((current) => {
        const currentIndex = CATEGORIES.findIndex((c) => c.key === current);
        return CATEGORIES[(currentIndex + 1) % CATEGORIES.length].key;
      });
    }, 6000);

    return () => clearInterval(timer);
  }, [activeCategory]);

  // Find the selected project or fallback
  const currentProject =
    projects.find((p) => p.category === activeCategory) ||
    siteData.fallbackProjects.find((p) => p.category === activeCategory) ||
    siteData.fallbackProjects[0];

  return (
    <section id="portfolio" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto">
      {/* Section Heading */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
      >
        <SectionDivider label="Selected Case Studies" className="mb-5" />
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A]">
          Incredible projects we have worked on
        </h2>
      </motion.div>

      {/* Filter Pills */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12 sm:mb-16"
      >
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.key;
          return (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-[#0A0A0A] text-white shadow-md scale-105'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-neutral-900 hover:text-black'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </motion.div>

      {/* Showcase Card */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        className="bg-white rounded-[32px] p-6 sm:p-10 lg:p-12 border border-neutral-200/90 shadow-card overflow-hidden"
      >
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeCategory}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Left: Project Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5C518]">
                Featured Case Study
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight">
                {currentProject.headline || currentProject.category_label}
              </h3>
            </div>

            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              {currentProject.description}
            </p>

            {currentProject.quote && (
              <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/60 text-xs italic text-neutral-700">
                &ldquo;{currentProject.quote}&rdquo;
              </div>
            )}

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 hover:text-[#E5B70E] transition-colors group"
              >
                <span>Explore full case study</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Featured Project Image */}
          <div className="lg:col-span-7">
            <div className="relative rounded-[24px] overflow-hidden min-h-[320px] sm:min-h-[400px] w-full shadow-md group">
              <Image
                src={currentProject.image_url || '/images/portfolio-marketing.jpg'}
                alt={currentProject.title}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-full border border-white/10">
                {currentProject.title}
              </div>
            </div>
          </div>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
};
