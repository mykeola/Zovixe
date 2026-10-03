import React from 'react';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
  title: 'Zovixe Operations Portal | Modular Control Center',
  description: 'Role-based workspace for blog publishing, lead outreach, and team provisioning.',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-[#0A0A0A] text-white antialiased selection:bg-[#F5C518] selection:text-black font-sans">
        {children}
      </div>
    </AuthProvider>
  );
}
