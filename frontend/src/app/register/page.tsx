"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Ship, User, Mail, Lock, Flag, Briefcase, Globe } from 'lucide-react';
import { apiRequest } from '@/lib/api';

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'Seafarer',
    firstName: '',
    lastName: '',
    rank: '',
    nationality: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify(formData),
      });
      router.push('/login');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a192f] flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Branding Panel */}
        <div className="md:w-1/3 bg-[#0a192f] p-8 text-white flex flex-col justify-between items-center text-center">
            <div className="mt-8 flex flex-col items-center">
                <Ship size={64} className="text-[#ffcc00] mb-4" />
                <h1 className="text-3xl font-bold">Join MarineOS</h1>
                <p className="text-gray-400 text-sm mt-4 italic">Register your profile for global maritime deployments.</p>
            </div>
            <div className="mb-8 p-4 bg-white/5 rounded-2xl border border-white/10 text-[10px] text-gray-500">
                Authorized Regulatory Registry • STCW/SOLAS Compliant
            </div>
        </div>

        {/* Right Form Panel */}
        <form onSubmit={handleRegister} className="flex-1 p-8 md:p-12 space-y-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Account</h2>
          
          {error && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-medium border border-red-100 flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div>
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">First Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                <input 
                  type="text" required
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none transition-all"
                  placeholder="John"
                  onChange={e => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 uppercase">Last Name</label>
              <input 
                type="text" required
                className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none"
                placeholder="Doe"
                onChange={e => setFormData({...formData, lastName: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <input 
                type="email" required
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none"
                placeholder="john@example.com"
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <input 
                type="password" required
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none"
                placeholder="••••••••"
                onChange={e => setFormData({...formData, password: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Role</label>
                <select 
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none transition-all"
                    onChange={e => setFormData({...formData, role: e.target.value})}
                >
                    <option>Seafarer</option>
                    <option>Crew Manager</option>
                    <option>Port Authority</option>
                </select>
            </div>
            <div className="space-y-1">
                <label className="text-xs font-bold text-gray-400 uppercase">Rank</label>
                <div className="relative">
                    <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
                    <input 
                        type="text" required
                        className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none"
                        placeholder="e.g. Master"
                        onChange={e => setFormData({...formData, rank: e.target.value})}
                    />
                </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 uppercase">Nationality</label>
            <div className="relative">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" size={16} />
              <input 
                type="text" required
                className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#0a192f] outline-none"
                placeholder="e.g. British"
                onChange={e => setFormData({...formData, nationality: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#0a192f] text-white rounded-xl font-bold hover:bg-[#112240] transition-all transform active:scale-[0.98] mt-6"
          >
            {loading ? 'Creating Account...' : 'Register as Crew'}
          </button>
        </form>
      </div>
    </div>
  );
}
