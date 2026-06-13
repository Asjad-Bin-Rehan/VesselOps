"use client";

import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';
import { useRouter } from 'next/navigation';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const data = await apiRequest('/auth/me');
        setUser({
          name: `${data.profile.first_name} ${data.profile.last_name}`,
          role: data.user.role
        });
      } catch (error) {
        console.error('Session expired or invalid');
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };
    checkSession();
  }, [router]);

  if (loading) return (
    <div className="min-h-screen bg-[#0a192f] flex flex-col items-center justify-center gap-4">
       <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin"></div>
       <p className="text-white/60 font-black text-xs uppercase tracking-widest">Validating Maritime Session...</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar role={user?.role || ''} />
      <div className="flex-1 ml-64 flex flex-col">
        <Header title="MarineOS Command Centre" userName={user?.name || 'Authorized Personnel'} />
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
