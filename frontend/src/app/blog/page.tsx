'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { BlogPost } from '@/types';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { BookCallModal } from '@/components/modals/BookCallModal';
import { BlurText } from '@/components/ui/BlurText';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clock, Calendar, Sparkles } from 'lucide-react';

export default function BlogIndexPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadPosts = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.getPublicBlogPosts({
          category: selectedCategory !== 'all' ? selectedCategory : undefined,
        });
        if (res.success && res.data && isMounted) {
          setPosts(res.data);
        }
      } catch (err) {
        console.error('Failed to load blog posts:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadPosts();

    return () => {
      isMounted = false;
    };
  }, [selectedCategory]);

  const categories = ['all', 'Engineering', 'Design', 'Infrastructure'];

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8] text-[#0A0A0A]">
      {/* Floating Pill Navbar */}
      <Navbar onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Hero Header */}
      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 max-w-5xl mx-auto text-center flex flex-col items-center">
        {/* Subtle background yellow glow matching Homepage */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-52 bg-[#F5C518]/15 blur-[100px] pointer-events-none rounded-full" />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#ECECE8] text-xs font-semibold text-[#0A0A0A] shadow-sm mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-[#F5C518] animate-pulse" />
          <span>Perspectives & Engineering Insights</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08] max-w-4xl"
        >
          Insights on Architecture, <br className="hidden sm:inline" />
          Kinetic Systems & Growth <span className="inline-block text-neutral-800 transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1 font-normal">↗</span>
        </motion.h1>

        {/* Subtext */}
        <BlurText
          text="Deep dives into repeatable AI frameworks, scalable modular architecture, and modern product design written by the Zovixe engineering team."
          className="mt-6 text-sm sm:text-base md:text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed"
          delay={0.15}
        />

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold capitalize transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0A0A0A] text-white shadow-md'
                    : 'bg-white text-neutral-600 border border-[#ECECE8] hover:border-black hover:text-black'
                }`}
              >
                {cat === 'all' ? 'All Articles' : cat}
              </button>
            );
          })}
        </motion.div>
      </section>

      {/* Articles Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto pb-24 w-full">
        {isLoading ? (
          <div className="py-24 text-center">
            <div className="w-8 h-8 border-2 border-neutral-300 border-t-[#F5C518] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm font-medium text-neutral-500">Loading published insights...</p>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-16 border border-[#ECECE8] rounded-3xl bg-white text-center shadow-card max-w-lg mx-auto">
            <Sparkles className="w-8 h-8 text-[#F5C518] mx-auto mb-3" />
            <h3 className="text-lg font-bold text-[#0A0A0A]">No articles found</h3>
            <p className="text-xs text-neutral-500 mt-1">
              There are currently no articles in this category. Check back shortly for new publications.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, idx) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group flex flex-col justify-between bg-white border border-[#ECECE8] rounded-3xl p-6 sm:p-7 shadow-card hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
              >
                <div>
                  {/* Featured Image */}
                  {post.featured_image && (
                    <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-neutral-100 mb-5 border border-[#ECECE8]">
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}

                  {/* Metadata pill */}
                  <div className="flex items-center justify-between text-xs text-neutral-500 mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#0A0A0A] text-white font-medium text-[11px]">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 font-mono text-[11px] text-neutral-500">
                      <Clock className="w-3.5 h-3.5" />
                      {post.reading_time}
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] group-hover:text-neutral-800 transition-colors tracking-tight leading-snug">
                    {post.title}
                  </h2>

                  {/* Excerpt */}
                  {post.excerpt && (
                    <p className="mt-3 text-xs sm:text-sm text-neutral-600 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  )}
                </div>

                {/* Card footer */}
                <div className="pt-6 border-t border-[#ECECE8] mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#0A0A0A]">{post.author.name}</p>
                    <p className="text-[11px] text-neutral-400 font-mono">
                      {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0A0A0A] bg-[#F5C518] hover:bg-[#E5B70E] px-4 py-2 rounded-full shadow-sm hover:shadow-md transition-all group-hover:translate-x-0.5"
                  >
                    <span>Read</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </section>

      {/* Infinite Yellow Marquee Ticker */}
      <InfiniteMarquee onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Footer */}
      <Footer onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Consultation Booking Modal */}
      <BookCallModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />
    </main>
  );
}
