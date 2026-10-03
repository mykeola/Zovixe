'use client';

import React, {
  useEffect,
  useRef,
  useState,
  useMemo,
  useCallback,
} from 'react';
import { ArrowUpRight, Star, ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { BlurText } from '@/components/ui/BlurText';

const testimonialsData = [
  {
    quote:
      "Receivio reorganized our entire financial infrastructure. They saved us €45,000 in corporate tax liabilities during our first year while completely taking bookkeeping off our team's plate.",
    name: 'Martijn de Vries',
    designation: 'Founder, De Vries Consultancy',
    src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote:
      "I was skeptical about outsourcing our accounting. But Receivio's dedicated CPA team got us fully onboarded in an afternoon, streamlining payroll for 25+ employees without a hitch.",
    name: 'Sarah Koops',
    designation: 'Finance Director, Lumina Tech',
    src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
  },
  {
    quote:
      "They deliver executive-level CFO insights and quarterly tax planning that dropped our average tax liability significantly. They're an indispensable partner for our growth.",
    name: 'Lotte Janssen',
    designation: 'Operations Lead, Vanguard Group',
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
  },
];

function calculateGap(width: number) {
  const minWidth = 600;
  const maxWidth = 1000;
  const minGap = 40;
  const maxGap = 70;
  if (width <= minWidth) return minGap;
  if (width >= maxWidth)
    return Math.max(minGap, maxGap + 0.05 * (width - maxWidth));
  return minGap + (maxGap - minGap) * ((width - minWidth) / (maxWidth - minWidth));
}

export function CircularTestimonials({
  testimonials = testimonialsData,
  autoplay = true,
}: {
  testimonials?: typeof testimonialsData;
  autoplay?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [containerWidth, setContainerWidth] = useState(600);

  const imageContainerRef = useRef<HTMLDivElement>(null);
  const autoplayIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const testimonialsLength = useMemo(() => testimonials.length, [testimonials]);
  const activeTestimonial = useMemo(
    () => testimonials[activeIndex],
    [activeIndex, testimonials]
  );

  useEffect(() => {
    function handleResize() {
      if (imageContainerRef.current) {
        setContainerWidth(imageContainerRef.current.offsetWidth);
      }
    }
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (autoplay) {
      autoplayIntervalRef.current = setInterval(() => {
        setActiveIndex((prev) => (prev + 1) % testimonialsLength);
      }, 6000);
    }
    return () => {
      if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
    };
  }, [autoplay, testimonialsLength]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + testimonialsLength) % testimonialsLength);
    if (autoplayIntervalRef.current) clearInterval(autoplayIntervalRef.current);
  }, [testimonialsLength]);

  function getImageStyle(index: number): React.CSSProperties {
    const gap = calculateGap(containerWidth);
    const maxStickUp = gap * 0.7;
    const isActive = index === activeIndex;
    const isLeft = (activeIndex - 1 + testimonialsLength) % testimonialsLength === index;
    const isRight = (activeIndex + 1) % testimonialsLength === index;

    if (isActive) {
      return {
        zIndex: 3,
        opacity: 1,
        pointerEvents: 'auto',
        transform: `translateX(0px) translateY(0px) scale(1) rotateY(0deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isLeft) {
      return {
        zIndex: 2,
        opacity: 0.7,
        pointerEvents: 'auto',
        transform: `translateX(-${gap}px) translateY(-${maxStickUp}px) scale(0.82) rotateY(15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    if (isRight) {
      return {
        zIndex: 2,
        opacity: 0.7,
        pointerEvents: 'auto',
        transform: `translateX(${gap}px) translateY(-${maxStickUp}px) scale(0.82) rotateY(-15deg)`,
        transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
      };
    }
    return {
      zIndex: 1,
      opacity: 0,
      pointerEvents: 'none',
      transition: 'all 0.8s cubic-bezier(.4,2,.3,1)',
    };
  }

  const quoteVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -15 },
  };

  return (
    <div className="w-full flex flex-col justify-between space-y-6">
      {/* Stacked 3D Perspective Image Carousel */}
      <div
        className="relative w-full h-56 sm:h-64 flex items-center justify-center"
        ref={imageContainerRef}
        style={{ perspective: '1000px' }}
      >
        {testimonials.map((testimonial, index) => (
          <img
            key={testimonial.src}
            src={testimonial.src}
            alt={testimonial.name}
            className="absolute w-44 sm:w-56 h-44 sm:h-56 object-cover rounded-3xl shadow-2xl border-2 border-stone-700/80"
            style={getImageStyle(index)}
          />
        ))}
      </div>

      {/* Animated Testimonial Quote & Info */}
      <div className="pt-2 flex flex-col justify-between">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            variants={quoteVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2">
              <Quote className="w-5 h-5 text-[#F5C518] opacity-80" />
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {activeTestimonial.name}
                </h3>
                <p className="text-xs font-semibold text-[#F5C518]/80">
                  {activeTestimonial.designation}
                </p>
              </div>
            </div>

            <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-light">
              {activeTestimonial.quote.split(' ').map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ filter: 'blur(8px)', opacity: 0, y: 4 }}
                  animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, ease: 'easeInOut', delay: 0.02 * i }}
                  style={{ display: 'inline-block' }}
                >
                  {word}&nbsp;
                </motion.span>
              ))}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Arrow Control Buttons */}
        <div className="flex items-center gap-3 pt-6">
          <button
            onClick={handlePrev}
            className="w-11 h-11 rounded-full bg-stone-900 hover:bg-[#F5C518] hover:text-black border border-stone-700 text-white flex items-center justify-center transition-all hover:scale-105 shadow-md active:scale-95"
            aria-label="Previous testimonial"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            className="w-11 h-11 rounded-full bg-stone-900 hover:bg-[#F5C518] hover:text-black border border-stone-700 text-white flex items-center justify-center transition-all hover:scale-105 shadow-md active:scale-95"
            aria-label="Next testimonial"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CustomerReviews() {
  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <div className="rounded-[2.5rem] bg-stone-950 border border-stone-800 text-white p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
        {/* Ambient Brand Glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5C518]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-stone-200 text-xs font-medium">
              <span>Reviews</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
            </div>

            <h2 className="font-serif-accent text-4xl sm:text-5xl font-normal text-white tracking-tight leading-tight">
              What our <br />
              customers say.
            </h2>

            <BlurText 
              text="Trusted by 150+ growing businesses, founders, and finance leaders to handle their accounting, bookkeeping, and tax compliance."
              className="text-stone-400 text-xs sm:text-sm leading-relaxed font-light" 
            />

            <div className="flex items-center gap-2 pt-2">
              <div className="flex items-center gap-1 text-[#F5C518]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#F5C518]" />
                ))}
              </div>
              <span className="text-stone-300 text-xs font-bold ml-1">4.9 / 5 Rating</span>
              <span className="text-stone-500 text-xs">• Verified CPA Clients</span>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 bg-stone-900/60 border border-stone-800/90 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-xl">
            <CircularTestimonials />
          </div>
        </div>
      </div>
    </section>
  );
}
