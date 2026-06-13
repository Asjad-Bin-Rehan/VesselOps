"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    Bot, Search, ShieldCheck, AlertTriangle, FileText, 
    Zap, HelpCircle, Activity, Globe, Cpu, ChevronRight
} from 'lucide-react';
import { useState } from 'react';
import ComplianceForm from '@/components/ComplianceForm';

export default function CompliancePage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate AI Regulation Lookup
    setTimeout(() => {
      setResults([
        { title: 'STCW Regulation I/9 (Medical Standards)', summary: 'Mandatory medical fitness and eyesight requirements for all bridge personnel.', category: 'Medical' },
        { title: 'MLC 2006 Standard A1.4 (Recruitment)', summary: 'Ensures seafarers have access to an efficient, adequate and accountable system for finding employment on board ship without charge.', category: 'HR/Law' },
        { title: 'SOLAS Chapter II-2 (Fire Protection)', summary: 'Detailed specifications for structural fire protection and firefighting equipment deployment.', category: 'Safety' },
      ]);
      setLoading(false);
    }, 1200);
  };

  return (
    <DashboardLayout>
      <div className="space-y-10">
        {/* Hero Section */}
        <div className="bg-[#0a192f] rounded-[40px] p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-48"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex-1 space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 text-blue-300 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-blue-500/20">
                    <Cpu size={14} className="animate-pulse" /> AI Regulatory Kernel Active
                </div>
                <h2 className="text-6xl font-black tracking-tighter leading-none">
                    Intelligent <br/><span className="text-[#ffcc00]">Compliance</span> Assistant
                </h2>
                <p className="text-gray-400 text-lg max-w-xl font-medium leading-relaxed">
                    Verify fleet status against global maritime law. Our AI indexes STCW, MLC, and SOLAS mandates to provide real-time risk assessments.
                </p>
            </div>
            <div className="w-80 h-80 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl flex items-center justify-center relative group">
                <Bot size={160} className="text-[#ffcc00] transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-600/20 to-transparent"></div>
            </div>
          </div>
        </div>

        {/* Live Entry Section */}
        <section className="bg-white rounded-[48px] p-12 border border-gray-100 shadow-xl shadow-blue-900/5">
            <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-black text-[#0a192f] tracking-tighter uppercase">Operational Logbook Entry</h3>
                <div className="flex gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Syncing with Flag State</span>
                </div>
            </div>
            <ComplianceForm />
        </section>

        {/* AI Regulation Lookup */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-4 rounded-[32px] shadow-2xl shadow-blue-900/5 border border-gray-50 flex items-center gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
                <input 
                  type="text" 
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask about 'Drill frequency', 'Rest hours' or 'MLC leave'..." 
                  className="w-full pl-16 pr-8 py-6 rounded-[24px] border-none focus:ring-4 focus:ring-blue-500/5 text-xl font-black text-[#0a192f] placeholder:text-gray-300"
                />
              </div>
              <button 
                onClick={handleSearch}
                className="bg-[#0a192f] text-white px-10 py-6 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-900/20"
              >
                {loading ? 'Consulting AI...' : 'Query Statutes'}
              </button>
            </div>

            <div className="space-y-6">
              {results.map((res, i) => (
                <div key={i} className="bg-white p-10 rounded-[40px] border border-gray-100 hover:border-blue-200 transition-all shadow-sm group relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                    <FileText size={120} />
                  </div>
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-5 py-2 bg-blue-50 text-blue-700 text-[10px] font-black rounded-full uppercase tracking-widest border border-blue-100">{res.category}</span>
                    <HelpCircle size={24} className="text-gray-200 group-hover:text-blue-500 transition-colors" />
                  </div>
                  <h4 className="text-3xl font-black text-[#0a192f] mb-4 tracking-tighter uppercase">{res.title}</h4>
                  <p className="text-gray-500 text-lg leading-relaxed font-medium max-w-2xl">{res.summary}</p>
                  
                  <button className="mt-8 flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest group-hover:gap-4 transition-all">
                    Full Legal Document <ChevronRight size={16} />
                  </button>
                </div>
              ))}
              
              {results.length === 0 && !loading && (
                <div className="text-center py-32 bg-gray-50 rounded-[48px] border-4 border-dashed border-gray-100 shadow-inner">
                  <Activity className="mx-auto text-gray-200 mb-6" size={80} />
                  <p className="text-gray-400 font-black uppercase tracking-widest text-sm">Regulatory Database Awaiting Input</p>
                </div>
              )}
            </div>
          </div>

          {/* Insights Sidebox */}
          <div className="space-y-8">
            <div className="bg-white p-10 rounded-[40px] border border-gray-100 shadow-xl shadow-blue-900/5">
              <h3 className="text-xl font-black text-[#0a192f] mb-8 flex items-center gap-3 border-b border-gray-50 pb-6 uppercase tracking-tighter">
                <AlertTriangle className="text-amber-500" size={28} />
                Risk Intelligence
              </h3>
              <div className="space-y-6">
                <div className="p-6 bg-red-50 rounded-[28px] border border-red-100">
                  <p className="text-xs font-black text-red-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-red-600 rounded-full"></div> MLC Violation Risk
                  </p>
                  <p className="text-sm text-red-700 leading-tight font-medium">Vessel 'Gulf Explorer' reaching max sea service limit for 4 crew members.</p>
                </div>
                <div className="p-6 bg-[#ffcc00]/10 rounded-[28px] border border-[#ffcc00]/20">
                  <p className="text-xs font-black text-amber-800 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-amber-600 rounded-full"></div> Expiry Forecast
                  </p>
                  <p className="text-sm text-amber-700 leading-tight font-medium">12 STCW certificates expiring in the next 90 days across fleet assets.</p>
                </div>
              </div>
            </div>

            <div className="bg-[#0a192f] p-10 rounded-[40px] text-white shadow-2xl shadow-blue-900/40 relative overflow-hidden group">
               <div className="absolute inset-0 bg-blue-600/10 group-hover:scale-110 transition-transform duration-700"></div>
              <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-4 flex items-center gap-2 text-blue-400">
                <ShieldCheck size={18} /> Fleet Compliance Index
              </h3>
              <div className="flex items-end gap-3 mb-8">
                <span className="text-7xl font-black tracking-tighter">94%</span>
                <span className="text-blue-400 mb-2 font-black uppercase text-[10px] tracking-widest">A-Grade</span>
              </div>
              <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/5">
                <div className="h-full bg-[#ffcc00] w-[94%] shadow-[0_0_20px_rgba(255,204,0,0.5)]"></div>
              </div>
              <p className="mt-8 text-[11px] font-bold text-gray-400 uppercase tracking-widest">+2.4% PERFORMANCE INCREASE</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
