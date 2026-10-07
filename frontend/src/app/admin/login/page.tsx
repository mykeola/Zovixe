'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
  Shield,
  PenTool,
  Headphones,
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const { login, isLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    const res = await login(email, password);
    if (res.success) {
      router.push('/admin');
    } else {
      setErrorMessage(res.message || 'Invalid credentials.');
      setIsSubmitting(false);
    }
  };

  const handleQuickLogin = async (userEmail: string) => {
    setEmail(userEmail);
    setPassword('password123');
    setErrorMessage(null);
    setIsSubmitting(true);

    const res = await login(userEmail, 'password123');
    if (res.success) {
      router.push('/admin');
    } else {
      setErrorMessage(res.message || 'Quick login failed.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#0A0A0A] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden font-sans">
      {/* Background yellow aura matching Hero section */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-[#F5C518]/15 rounded-full blur-[120px] pointer-events-none" />

      {/* Return to website link */}
      <div className="absolute top-8 left-8 z-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-black transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Website
        </Link>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#0A0A0A] shadow-xl mx-auto mb-4 border border-neutral-800 p-2">
          <img
            src="/images/zovixe-icon.webp"
            alt="Zovixe Logo"
            className="w-10 h-10 object-contain rounded-lg"
          />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#0A0A0A]">
          Zovixe Operations Portal
        </h1>
        <p className="mt-1.5 text-xs text-neutral-600">
          Role-isolated workspace for editorial publishing and lead CRM.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-white border border-[#ECECE8] shadow-card py-8 px-6 sm:px-8 rounded-3xl space-y-6">
          {/* Quick Demo Switcher */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-bold text-[#0A0A0A] uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#F5C518]" />
                Demo Roles (1-Click Instant Login)
              </span>
              <span className="text-[10px] font-mono text-neutral-400">Password: password123</span>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleQuickLogin('admin@zovixe.com')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#0A0A0A] hover:text-white border border-[#ECECE8] hover:border-black text-left transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#0A0A0A] group-hover:bg-[#F5C518] text-[#F5C518] group-hover:text-black flex items-center justify-center transition-colors">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Super Administrator</p>
                    <p className="text-[11px] text-neutral-500 group-hover:text-neutral-300">All permissions (Users, Blog, Leads)</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-1 transition-all" />
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleQuickLogin('writer@zovixe.com')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#0A0A0A] hover:text-white border border-[#ECECE8] hover:border-black text-left transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#0A0A0A] group-hover:bg-[#F5C518] text-[#F5C518] group-hover:text-black flex items-center justify-center transition-colors">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Content Writer</p>
                    <p className="text-[11px] text-neutral-500 group-hover:text-neutral-300">Blog publishing only</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-1 transition-all" />
              </button>

              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => handleQuickLogin('assistant@zovixe.com')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-neutral-50 hover:bg-[#0A0A0A] hover:text-white border border-[#ECECE8] hover:border-black text-left transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#0A0A0A] group-hover:bg-[#F5C518] text-[#F5C518] group-hover:text-black flex items-center justify-center transition-colors">
                    <Headphones className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">Personal Assistant</p>
                    <p className="text-[11px] text-neutral-500 group-hover:text-neutral-300">Leads CRM & Outreach only</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:text-[#F5C518] group-hover:translate-x-1 transition-all" />
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#ECECE8]" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 text-neutral-400 font-semibold tracking-wider text-[10px]">
                Or enter credentials
              </span>
            </div>
          </div>

          {/* Error notification */}
          {errorMessage && (
            <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-xs text-red-600 font-medium">
              {errorMessage}
            </div>
          )}

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="name@zovixe.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 border border-[#ECECE8] text-[#0A0A0A] text-sm focus:outline-none focus:border-black focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0A0A0A] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-50 border border-[#ECECE8] text-[#0A0A0A] text-sm focus:outline-none focus:border-black focus:bg-white transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 px-6 rounded-full bg-[#F5C518] hover:bg-[#E5B70E] text-[#0A0A0A] font-bold text-sm shadow-md hover:shadow-lg hover:shadow-[#F5C518]/20 transition-all hover:-translate-y-0.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1.5 mt-2"
            >
              <span>{isSubmitting ? 'Authenticating...' : 'Sign In to Workspace'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
