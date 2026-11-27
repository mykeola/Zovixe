'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

interface NavbarProps {
  onBookCallClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookCallClick }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-40 flex flex-col items-center px-3 sm:px-4 pointer-events-none">
      <nav className="pointer-events-auto flex items-center justify-between gap-3 sm:gap-6 bg-[#0A0A0A] text-white px-4 sm:px-6 py-2.5 rounded-full border border-neutral-800/90 shadow-2xl backdrop-blur-md max-w-2xl w-full transition-all duration-300">
        {/* Brand logo & wordmark */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 text-sm sm:text-base md:text-lg font-bold tracking-tight text-white hover:text-[#F5C518] transition-colors truncate flex-shrink-0 group"
        >
          <img
            src="/images/zovixe-icon.webp"
            alt="Zovixe"
            width={24}
            height={24}
            className="w-5 h-5 sm:w-6 sm:h-6 object-contain rounded transition-transform duration-200 group-hover:scale-105"
            loading="eager"
          />
          <span className="truncate">
            <span>Zovixe</span>
            <span className="hidden sm:inline text-neutral-400 font-normal"> Digital Studio</span>
          </span>
        </Link>

        {/* Center navigation links for desktop */}
        <div className="hidden md:flex items-center gap-6 text-xs md:text-sm font-normal text-neutral-300">
          <Link href="/#why-us" className="hover:text-white transition-colors">
            Why Us
          </Link>
          <Link href="/#about-us" className="hover:text-white transition-colors">
            About Us
          </Link>
          <Link href="/#portfolio" className="hover:text-white transition-colors">
            Portfolio
          </Link>
          <Link href="/blog" className="hover:text-[#F5C518] transition-colors">
            Blog
          </Link>
        </div>

        {/* Right CTA and Mobile Hamburger */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button
            size="sm"
            variant="yellow"
            showArrow={false}
            onClick={onBookCallClick}
            className="text-xs font-semibold px-3 sm:px-4 py-1.5 shadow-sm"
          >
            Book a call
          </Button>

          {/* Hamburger toggle for mobile */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
            className="md:hidden p-1.5 text-neutral-300 hover:text-white rounded-full hover:bg-neutral-800/80 transition-colors cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="pointer-events-auto md:hidden mt-2 w-full max-w-xs bg-[#111111] border border-neutral-800 text-white rounded-2xl p-4 shadow-xl flex flex-col gap-3 text-sm backdrop-blur-lg"
          >
            <Link
              href="/#why-us"
              onClick={closeMobileMenu}
              className="py-1.5 px-3 rounded-lg hover:bg-neutral-800/60 hover:text-[#F5C518] transition-colors"
            >
              Why Us
            </Link>
            <Link
              href="/#about-us"
              onClick={closeMobileMenu}
              className="py-1.5 px-3 rounded-lg hover:bg-neutral-800/60 hover:text-[#F5C518] transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/#portfolio"
              onClick={closeMobileMenu}
              className="py-1.5 px-3 rounded-lg hover:bg-neutral-800/60 hover:text-[#F5C518] transition-colors"
            >
              Portfolio
            </Link>
            <Link
              href="/blog"
              onClick={closeMobileMenu}
              className="py-1.5 px-3 rounded-lg hover:bg-neutral-800/60 text-[#F5C518] font-medium transition-colors"
            >
              Blog
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
