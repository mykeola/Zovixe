'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Project, ProjectCategory } from '@/types';
import { siteData } from '@/data/siteData';
import { apiClient } from '@/lib/api-client';
import { ArrowUpRight } from 'lucide-react';

const CATEGORIES: { key: ProjectCategory; label: string }[] = [
  { key: 'marketing', label: 'Marketing' },
  { key: 'web_design', label: 'Web Design' },
  { key: 'branding', label: 'Branding' },
  { key: 'social_media', label: 'Social Media' },
];

export const PortfolioSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('marketing');
  const [projects, setProjects] = useState<Project[]>(siteData.fallbackProjects);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Fetch from Laravel 11 API with strict cleanup
  useEffect(() => {
    let isSubscribed = true;

    async function loadCategoryProjects() {
      setIsTransitioning(true);
      try {
        const response = await apiClient.getProjects(activeCategory);
        if (isSubscribed && response.success && response.data && response.data.length > 0) {
          setProjects(response.data);
        }
      } catch (err) {
        console.warn('Using local fallback portfolio data:', err);
      } finally {
        if (isSubscribed) {
          setIsTransitioning(false);
        }
      }
    }

    loadCategoryProjects();

    return () => {
      isSubscribed = false;
    };
  }, [activeCategory]);

  // Find the selected project or fallback
  const currentProject =
    projects.find((p) => p.category === activeCategory) ||
    siteData.fallbackProjects.find((p) => p.category === activeCategory) ||
    siteData.fallbackProjects[0];

  return (
    <section id="portfolio" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-6xl mx-auto">
      {/* Section Heading */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#0A0A0A]">
          Incredible projects we have worked on
        </h2>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-12 sm:mb-16">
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
      </div>

      {/* Showcase Card */}
      <div
        className={`bg-white rounded-[32px] p-6 sm:p-10 lg:p-12 border border-neutral-200/90 shadow-card transition-all duration-300 ${
          isTransitioning ? 'opacity-70 scale-[0.99]' : 'opacity-100 scale-100'
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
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
        </div>
      </div>
    </section>
  );
};
