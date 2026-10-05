'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { BlogPost } from '@/types';
import { Navbar } from '@/components/sections/Navbar';
import { Footer } from '@/components/sections/Footer';
import { InfiniteMarquee } from '@/components/sections/InfiniteMarquee';
import { BookCallModal } from '@/components/modals/BookCallModal';
import {
  ArrowLeft,
  Clock,
  Share2,
  Sparkles,
  Gift,
  FileText,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { getAttributionContext } from '@/lib/attribution';

interface BlogPostReaderProps {
  slug: string;
}

export function BlogPostReader({ slug: initialSlug }: BlogPostReaderProps) {
  const [slug, setSlug] = useState<string>(initialSlug);
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);

  // Fallback for static exports on Apache/Hostinger: if the browser URL contains a different slug, use it!
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const pathParts = window.location.pathname.split('/').filter(Boolean);
      const urlSlug = pathParts[pathParts.length - 1];
      if (urlSlug && urlSlug !== 'blog' && urlSlug !== initialSlug) {
        setSlug(urlSlug);
      }
    }
  }, [initialSlug]);

  // Gated Freebie claim state
  const [claimerName, setClaimerName] = useState('');
  const [claimerEmail, setClaimerEmail] = useState('');
  const [isClaimingFreebie, setIsClaimingFreebie] = useState(false);
  const [freebieClaimed, setFreebieClaimed] = useState(false);
  const [freebieDownloadUrl, setFreebieDownloadUrl] = useState<string | null>(null);
  const [freebieClaimError, setFreebieClaimError] = useState<string | null>(null);
  const [freebieMessage, setFreebieMessage] = useState<string | null>(null);

  const handleClaimFreebie = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!claimerName.trim() || !claimerEmail.trim()) {
      setFreebieClaimError('Please provide your name and email.');
      return;
    }

    setIsClaimingFreebie(true);
    setFreebieClaimError(null);

    const attribution = getAttributionContext({
      conversionPoint: 'blog_gated_freebie',
      initialAction: post?.freebie_title ? `Downloaded Freebie: ${post.freebie_title}` : `Downloaded Freebie from /blog/${slug}`,
    });

    try {
      const res = await apiClient.claimBlogFreebie(slug, {
        name: claimerName.trim(),
        email: claimerEmail.trim(),
        source: attribution.source,
        medium: attribution.medium,
        campaign: attribution.campaign,
        referrer_url: attribution.referrer_url,
        landing_page: attribution.landing_page,
        conversion_point: attribution.conversion_point,
      });

      if (res.success && res.data) {
        setFreebieClaimed(true);
        setFreebieDownloadUrl(res.data.download_url);
        setFreebieMessage(res.data.message || `We've sent a copy to ${claimerEmail.trim()}. You can also download it directly below.`);
      } else {
        setFreebieClaimError(res.message || 'Unable to unlock resource. Please check your inputs.');
      }
    } catch {
      setFreebieClaimError('A network error occurred while unlocking this resource.');
    } finally {
      setIsClaimingFreebie(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const fetchPost = async () => {
      setIsLoading(true);
      try {
        const res = await apiClient.getPublicBlogPost(slug);
        if (res.success && res.data && isMounted) {
          setPost(res.data);
        }
      } catch (err) {
        console.error('Failed to load article:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchPost();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center">
        <div className="w-8 h-8 border-2 border-neutral-300 border-t-[#F5C518] rounded-full animate-spin mb-3" />
        <p className="text-sm font-medium text-neutral-500">Retrieving publication...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center p-6 text-center">
        <Sparkles className="w-12 h-12 text-[#F5C518] mb-4" />
        <h1 className="text-2xl font-bold text-[#0A0A0A]">Article Not Found</h1>
        <p className="text-sm text-neutral-500 mt-2 max-w-md">
          The requested article could not be located or has been archived by the editorial team.
        </p>
        <Link
          href="/blog"
          className="mt-6 px-6 py-2.5 rounded-full bg-[#0A0A0A] text-white text-xs font-semibold hover:bg-neutral-800 transition-colors"
        >
          Return to Blog Directory
        </Link>
      </div>
    );
  }

  return (
    <main className="min-h-screen relative flex flex-col bg-[#FAFAF8] text-[#0A0A0A]">
      {/* Floating Pill Navbar */}
      <Navbar onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-40 pb-20 w-full">
        {/* Navigation & category breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-black transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Insights
          </Link>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#ECECE8] text-xs font-semibold text-[#0A0A0A] shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#F5C518]" />
              {post.category}
            </span>
            <span className="text-xs text-neutral-500 font-mono flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.reading_time}
            </span>
          </div>
        </div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#0A0A0A] leading-[1.12]"
        >
          {post.title}
        </motion.h1>

        {/* Excerpt callout */}
        {post.excerpt && (
          <div className="mt-8 border-l-4 border-[#F5C518] pl-5 py-3 text-base sm:text-lg text-neutral-700 italic font-medium bg-neutral-100/60 rounded-r-2xl">
            {post.excerpt}
          </div>
        )}

        {/* Author snippet */}
        <div className="flex items-center justify-between py-6 my-8 border-y border-[#ECECE8]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-[#0A0A0A] text-[#F5C518] flex items-center justify-center font-bold text-base shadow-sm">
              {post.author.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-bold text-[#0A0A0A]">{post.author.name}</p>
              <p className="text-xs text-neutral-500">
                Published {post.published_at ? new Date(post.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : ''}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: post.title, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert('Article URL copied to clipboard!');
              }
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#ECECE8] text-xs font-semibold text-neutral-700 hover:text-black hover:border-black transition-all shadow-sm cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>

        {/* Featured Image */}
        {post.featured_image && (
          <div className="rounded-3xl overflow-hidden border border-[#ECECE8] shadow-card my-8 aspect-[16/9] w-full bg-neutral-100">
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Article Body Content */}
        <div className="space-y-6 pt-4 text-base sm:text-lg text-neutral-800 leading-relaxed">
          {post.content.split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('## ')) {
              return (
                <h2
                  key={index}
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A] pt-6 pb-2 border-b border-[#ECECE8]"
                >
                  {paragraph.replace('## ', '')}
                </h2>
              );
            }
            if (paragraph.startsWith('### ')) {
              return (
                <h3
                  key={index}
                  className="text-xl sm:text-2xl font-bold text-[#0A0A0A] pt-4"
                >
                  {paragraph.replace('### ', '')}
                </h3>
              );
            }
            if (paragraph.startsWith('- ')) {
              const items = paragraph.split('\n');
              return (
                <ul key={index} className="space-y-2 pl-4 list-none my-4">
                  {items.map((it, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-neutral-700 text-sm sm:text-base">
                      <span className="w-2 h-2 rounded-full bg-[#F5C518] mt-2 flex-shrink-0" />
                      <span>{it.replace(/^- /, '')}</span>
                    </li>
                  ))}
                </ul>
              );
            }
            return (
              <p key={index} className="text-neutral-700 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                {paragraph}
              </p>
            );
          })}
        </div>

        {/* Gated Freebie / Lead Magnet Card */}
        {post.has_freebie && post.freebie_title && (
          <section className="mt-14 p-6 sm:p-10 rounded-3xl bg-[#0A0A0A] text-white border border-[#222222] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#F5C518]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1A1A] border border-[#333333] text-[11px] font-bold tracking-wider text-[#F5C518] uppercase">
                  <Gift className="w-3.5 h-3.5" />
                  Free Companion Resource
                </span>
                {post.freebie_file_name && (
                  <span className="text-[11px] font-mono text-neutral-400 flex items-center gap-1">
                    <FileText className="w-3 h-3 text-neutral-500" />
                    {post.freebie_file_name}
                  </span>
                )}
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-snug">
                {post.freebie_title}
              </h3>

              {post.freebie_description && (
                <p className="text-sm sm:text-base text-neutral-300 mt-2 max-w-2xl leading-relaxed">
                  {post.freebie_description}
                </p>
              )}

              {/* Gated Form */}
              {!freebieClaimed ? (
                <form onSubmit={handleClaimFreebie} className="mt-6 pt-6 border-t border-[#1F1F1F] space-y-4">
                  {freebieClaimError && (
                    <div className="p-3 bg-red-950/40 border border-red-800/60 rounded-xl flex items-center gap-2 text-xs text-red-300">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{freebieClaimError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                        Your Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={claimerName}
                        onChange={(e) => setClaimerName(e.target.value)}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3 rounded-2xl bg-[#141414] border border-[#2E2E2E] text-white text-xs sm:text-sm focus:outline-none focus:border-[#F5C518] placeholder-neutral-600 transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">
                        Work Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={claimerEmail}
                        onChange={(e) => setClaimerEmail(e.target.value)}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3 rounded-2xl bg-[#141414] border border-[#2E2E2E] text-white text-xs sm:text-sm focus:outline-none focus:border-[#F5C518] placeholder-neutral-600 transition"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-[11px] text-neutral-400">
                      ✓ Instant on-page download. We will also dispatch a backup copy to your email inbox.
                    </p>
                    <button
                      type="submit"
                      disabled={isClaimingFreebie}
                      className="px-7 py-3 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs sm:text-sm shadow-lg shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 shrink-0 disabled:opacity-50"
                    >
                      {isClaimingFreebie ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Unlocking Resource...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>{post.freebie_button_cta || 'Unlock & Download Resource'}</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Unlocked Download State */
                <div className="mt-6 pt-6 border-t border-[#1F1F1F] space-y-4 animate-in fade-in duration-300">
                  <div className="p-4 bg-emerald-950/40 border border-emerald-800/50 rounded-2xl flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-emerald-300">
                        Resource Unlocked Successfully!
                      </p>
                      <p className="text-xs text-emerald-200/80 mt-0.5 leading-relaxed">
                        {freebieMessage || `A copy has been dispatched to ${claimerEmail}. You can also download it directly below.`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#141414] p-4 rounded-2xl border border-[#222222]">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#F5C518]/15 border border-[#F5C518]/30 text-[#F5C518] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">
                          {post.freebie_file_name || 'Downloadable Blueprint'}
                        </p>
                        <p className="text-[10px] text-neutral-400 font-mono">
                          Ready for immediate access
                        </p>
                      </div>
                    </div>

                    <a
                      href={freebieDownloadUrl || `/api/v1/blog/posts/${slug}/download-freebie`}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-bold text-xs sm:text-sm shadow-md shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resource Now</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Article CTA Card */}
        <div className="mt-16 p-8 rounded-3xl bg-[#0A0A0A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-2xl">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Want to implement these systems in your company?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-xl leading-relaxed">
              Book a structural audit session with the Zovixe architecture team to analyze your bottlenecks and design an automated solution.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsBookModalOpen(true)}
            className="flex-shrink-0 px-6 py-3 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-black font-semibold text-sm shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            Book Free Audit
          </button>
        </div>
      </article>

      {/* Infinite Marquee Ticker */}
      <InfiniteMarquee onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Footer */}
      <Footer onBookCallClick={() => setIsBookModalOpen(true)} />

      {/* Booking Modal */}
      <BookCallModal
        isOpen={isBookModalOpen}
        onClose={() => setIsBookModalOpen(false)}
      />
    </main>
  );
}
