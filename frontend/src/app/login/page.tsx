"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ship, Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';
import { apiRequest } from '@/lib/api';
import Link from 'next/link';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a192f] flex items-center justify-center p-4 selection:bg-blue-500/30">
      {/* Dynamic Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-400/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>
      </div>

      <div className="w-full max-w-[480px] relative z-10">
        <div className="bg-white rounded-[40px] shadow-[0_32px_64px_-12px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="bg-[#0a192f] p-12 text-center text-white border-b-8 border-blue-600/20 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 opacity-5">
                <Ship size={120} />
             </div>
             
             <div className="inline-flex p-5 rounded-3xl bg-blue-500/10 mb-6 border border-white/5 shadow-inner">
                <Ship size={48} className="text-[#ffcc00] drop-shadow-[0_0_8px_rgba(255,204,0,0.5)]" />
             </div>
             <h1 className="text-4xl font-black tracking-tighter uppercase mb-2">MarineOS</h1>
             <p className="text-blue-300/60 text-xs font-black uppercase tracking-[0.3em]">Fleet Management System</p>
          </div>

          <div className="p-10 md:p-12 space-y-8">
            <div className="bg-blue-50/50 p-6 rounded-[28px] border border-blue-100/50 space-y-3">
                <p className="text-[10px] font-black text-blue-800 uppercase tracking-widest flex items-center gap-2">
                   <ShieldCheck size={14} /> Authorized Personnel Bypass
                </p>
                <div className="grid grid-cols-1 gap-2">
                    <p className="text-xs font-medium text-blue-900/60">Email: <span className="text-blue-900 font-black">admin@marineos.com</span></p>
                    <p className="text-xs font-medium text-blue-900/60">Pass: <span className="text-blue-900 font-black">password123</span></p>
                </div>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {error && (
                <div className="p-5 bg-red-50 border border-red-100 text-red-600 text-xs font-black uppercase tracking-widest rounded-2xl flex items-center gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                  <AlertCircle size={20} />
                  {error}
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Company Access Email</label>
                  <div className="relative">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-14 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:ring-4 focus:ring-blue-500/5 focus:bg-white transition-all outline-none font-bold text-gray-800"
                      placeholder="name@marineos.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Secure Passkey</label>
                  <div className="relative">
                    <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-14 pr-6 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:ring-4 focus:ring-blue-500/5 focus:bg-white transition-all outline-none font-bold text-gray-800"
                      placeholder="••••••••"
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-black uppercase tracking-widest px-1">
                <label className="flex items-center gap-2 text-gray-400 cursor-pointer hover:text-gray-600 transition-colors">
                  <input type="checkbox" className="rounded-lg border-gray-200 text-[#0a192f] w-5 h-5" />
                  Persist Session
                </label>
                <a href="#" className="text-blue-600 hover:text-blue-700 transition-colors">Recover Key</a>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-6 bg-[#0a192f] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all flex items-center justify-center gap-3 group disabled:opacity-50 shadow-2xl shadow-blue-900/40 transform active:scale-95"
              >
                {loading ? 'Decrypting Credentials...' : 'Sign In and Sync'}
                {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
              </button>

              <div className="text-center pt-4">
                <p className="text-xs font-black text-gray-400 uppercase tracking-widest opacity-60 mb-4">— or access public portal —</p>
                <Link href="/register" className="text-blue-600 font-black text-xs uppercase tracking-widest hover:text-blue-700 transition-colors">
                    Create New Personnel Entry
                </Link>
              </div>
            </form>
          </div>
        </div>
        
        <p className="text-center mt-8 text-blue-300/40 text-[10px] font-black uppercase tracking-[0.4em]">
            Encoded & Secured by MarineOS Cyber-Security Unit
        </p>
      </div>
    </div>
  );
}
