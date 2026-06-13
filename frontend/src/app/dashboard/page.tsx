"use client";

import { 
    Ship, Users, FileWarning, Anchor, AlertCircle, 
    TrendingUp, RefreshCw, Activity, ShieldCheck, 
    Globe, Clock, ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<string>('Master');
  const [stats, setStats] = useState<any[]>([]);
  const [vessels, setVessels] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initDashboard = async () => {
        try {
            const userData = await apiRequest('/auth/me');
            setUserRole(userData.user.role);
            await fetchDashboardData();
        } catch (err) {
            console.error('Session validation failed on dashboard');
        }
    };
    initDashboard();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [statsData, vesselsData] = await Promise.all([
        apiRequest('/dashboard/stats'),
        apiRequest('/vessels')
      ]);
      setStats(statsData);
      setVessels(vesselsData);
    } catch (err: any) {
      console.error('Failed to load dashboard data', err);
      setError(err.message || 'Authorized dataset access rejected.');
    } finally {
      setLoading(false);
    }
  };

  const renderAdminDashboard = () => (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
            <div key={i} className={`p-8 rounded-[32px] border border-gray-100 shadow-sm font-black text-[#0a192f] flex flex-col justify-between h-40 ${i % 2 === 0 ? 'bg-white' : 'bg-blue-50/50'}`}>
                <span className="text-[10px] uppercase tracking-widest text-gray-400">{stat.label}</span>
                <span className="text-4xl tracking-tighter">{stat.value} units</span>
            </div>
        ))}
      </div>
      <div className="bg-[#0a192f] p-10 rounded-[48px] text-white overflow-hidden relative group">
        <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-125 transition-transform duration-700">
            <Activity size={120} />
        </div>
        <h4 className="text-2xl font-black uppercase tracking-tighter mb-6 relative z-10 flex items-center gap-3">
            <ShieldCheck className="text-[#ffcc00]" /> System Integrity Log
        </h4>
        <div className="space-y-4 relative z-10">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center">
                <span className="text-sm font-medium">Automatic STCW Validation Check</span>
                <span className="text-[10px] font-black uppercase text-green-400 bg-green-400/10 px-2 py-1 rounded">Passed</span>
            </div>
            <div className="p-4 bg-white/5 rounded-2xl border border-white/5 flex justify-between items-center">
                <span className="text-sm font-medium">Flag State Database Sync</span>
                <span className="text-[10px] font-black uppercase text-blue-400 bg-blue-400/10 px-2 py-1 rounded">Syncing</span>
            </div>
        </div>
      </div>
    </div>
  );

  const renderPortAuthorityDashboard = () => (
    <div className="space-y-8">
      <div className="bg-[#0077be] p-12 rounded-[48px] text-white relative overflow-hidden group shadow-2xl shadow-blue-900/20">
        <div className="absolute inset-0 bg-white/10 group-hover:scale-110 transition-transform duration-1000"></div>
        <div className="relative z-10">
          <h3 className="text-5xl font-black tracking-tighter">Vessel Traffic Control</h3>
          <p className="text-blue-100 text-lg mt-4 max-w-lg font-medium">Currently monitoring 14 active vessel approaches within the harbor limits.</p>
          <button className="mt-8 bg-white text-[#0a192f] px-8 py-4 rounded-[24px] font-black uppercase text-xs tracking-widest hover:scale-[1.02] transition-all">Launch Radar Array</button>
        </div>
      </div>
      <div className="bg-white rounded-[40px] border border-gray-100 p-10 shadow-xl shadow-blue-900/5">
        <h4 className="text-xl font-black text-[#0a192f] uppercase tracking-tighter mb-8 border-b border-gray-50 pb-6">Active Port Berthing Queue</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vessels.slice(0, 4).map((v, i) => (
                <div key={i} className="flex justify-between items-center p-6 bg-[#f8fafc] rounded-[28px] border border-gray-100 hover:border-blue-200 transition-all">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white rounded-2xl text-blue-600 shadow-sm"><Anchor size={20} /></div>
                        <span className="font-black text-[#0a192f] text-lg">{v.name}</span>
                    </div>
                    <span className="text-[10px] px-3 py-1 font-black uppercase tracking-widest bg-blue-100 text-blue-700 rounded-full">{v.flag}</span>
                </div>
            ))}
        </div>
      </div>
    </div>
  );

  const renderMasterDashboard = () => (
    <div className="space-y-10 text-black">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, i) => {
          const Icon = i === 0 ? Ship : i === 1 ? Users : i === 2 ? FileWarning : Anchor;
          return (
            <div key={i} className="bg-white p-8 rounded-[40px] shadow-xl shadow-blue-900/5 border border-gray-50 flex items-center justify-between hover:-translate-y-2 transition-all group">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                <h3 className="text-4xl font-black text-[#0a192f] mt-2 tracking-tighter">{stat.value}</h3>
              </div>
              <div className={`${stat.color} p-5 rounded-[24px] text-white shadow-2xl transition-transform duration-300 group-hover:rotate-12`}>
                <Icon size={32} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 bg-white rounded-[48px] shadow-2xl shadow-blue-900/5 border border-gray-50 overflow-hidden">
          <div className="p-10 border-b border-gray-50 flex justify-between items-center bg-[#f8fafc]/50">
            <h3 className="text-xl font-black text-[#0a192f] uppercase tracking-tighter flex items-center gap-3">
                <Globe size={20} className="text-blue-500" /> Active Fleet Deployment
            </h3>
            <button className="text-blue-600 text-xs font-black uppercase tracking-widest hover:underline flex items-center gap-2">
                Operational Map <ChevronRight size={14} />
            </button>
          </div>
          <div className="marine-table-container">
            <table className="marine-table">
              <thead>
                <tr>
                  <th className="py-6 px-10 text-[10px] font-black uppercase tracking-widest text-gray-400">Vessel Identity</th>
                  <th className="py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">IMO Register</th>
                  <th className="py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Current Status</th>
                  <th className="py-6 px-10 text-[10px] font-black uppercase tracking-widest text-gray-400">Flag</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {vessels.map((v, i) => (
                  <tr key={i} className="hover:bg-blue-50/30 transition-all">
                    <td className="py-6 px-10 font-black text-[#0a192f]">{v.name}</td>
                    <td className="py-6 font-bold text-gray-500">{v.imo_number}</td>
                    <td className="py-6">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] border ${
                            v.status === 'At Sea' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-blue-50 text-blue-700 border-blue-100'
                        }`}>
                            <div className={`w-1.5 h-1.5 rounded-full inline-block mr-2 ${v.status === 'At Sea' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                            {v.status || 'Active'}
                        </span>
                    </td>
                    <td className="py-6 px-10 font-black text-gray-400">{v.flag}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-[#0a192f] rounded-[48px] shadow-2xl shadow-blue-900/10 overflow-hidden text-white">
          <div className="p-10 border-b border-white/5">
            <h3 className="text-xl font-black uppercase tracking-tighter text-[#ffcc00] flex items-center gap-3">
                <Activity size={20} /> Operational Focus
            </h3>
          </div>
          <div className="p-10 space-y-6">
            <div className="flex gap-6 p-6 bg-white/5 rounded-[32px] border border-white/5 hover:bg-white/10 transition-all">
              <AlertCircle className="text-red-500 shrink-0" size={32} />
              <div>
                <p className="font-black text-red-100 text-xs uppercase tracking-widest mb-1">Critical Alert</p>
                <p className="text-gray-400 text-sm leading-tight">Review urgent manning gap identified on MV Atlantic Star. Immediate rotation required.</p>
              </div>
            </div>
            <div className="flex gap-6 p-6 bg-white/5 rounded-[32px] border border-white/5 hover:bg-white/10 transition-all">
              <TrendingUp className="text-[#ffcc00] shrink-0" size={32} />
              <div>
                <p className="font-black text-yellow-100 text-xs uppercase tracking-widest mb-1">Efficiency Log</p>
                <p className="text-gray-400 text-sm leading-tight">Fleet-wide fuel consumption is 4% above benchmark. Check engine load profiles.</p>
              </div>
            </div>
            <button className="w-full py-5 bg-white/5 rounded-[24px] font-black text-xs uppercase tracking-widest text-blue-400 border border-white/5 mt-4 hover:bg-blue-500/10 transition-all">
                Access Full Intel Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-6">
            <h2 className="text-3xl font-black text-[#0a192f] uppercase tracking-tighter">
                Executive <span className="text-blue-600">Command Control</span>
            </h2>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                Real-Time Perspective: <span className="text-blue-600">{userRole}</span>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <button 
                onClick={fetchDashboardData}
                className={`p-3 bg-white rounded-2xl text-gray-400 hover:text-blue-600 transition-all border border-gray-100 shadow-sm ${loading ? 'animate-spin' : ''}`}
            >
                <RefreshCw size={24} />
            </button>
            <select 
              className="p-4 border-2 border-gray-100 rounded-[20px] text-xs font-black uppercase tracking-widest bg-white cursor-pointer hover:bg-gray-50 focus:ring-4 focus:ring-blue-500/5 outline-none shadow-xl shadow-blue-900/5"
              value={userRole}
              onChange={(e) => setUserRole(e.target.value)}
            >
              <option>Super Admin</option>
              <option>Master</option>
              <option>Port Authority</option>
              <option>Fleet Operations</option>
              <option>Crew Manager</option>
              <option>Compliance Officer</option>
              <option>Crew Agency</option>
              <option>HR Coordinator</option>
            </select>
        </div>
      </div>

      <div className="transition-all duration-500">
        {loading ? (
            <div className="flex flex-col items-center justify-center py-60 gap-6 bg-white rounded-[48px] border border-gray-50 shadow-inner">
                <div className="w-16 h-16 border-[6px] border-[#0a192f]/10 border-t-[#0a192f] rounded-full animate-spin"></div>
                <div className="text-center">
                    <p className="text-[#0a192f] font-black text-sm uppercase tracking-[0.3em] animate-pulse">Syncing Maritime Data Backbone</p>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-2 italic">Awaiting Fleet Telemetry Sync...</p>
                </div>
            </div>
        ) : error ? (
            <div className="flex flex-col items-center justify-center py-40 bg-white rounded-[40px] border-4 border-dashed border-red-50/50 shadow-inner">
                <div className="bg-red-50 p-10 rounded-[48px] mb-8">
                    <FileWarning size={80} className="text-red-400" />
                </div>
                <h4 className="text-2xl font-black text-gray-800 uppercase tracking-tighter">Connection Failed</h4>
                <p className="text-gray-400 max-w-sm text-center mt-4 font-medium leading-relaxed px-10">
                    We couldn't establish a secure handshake with the MarineOS backbone. 
                    <br/><span className="text-red-400">Error: {error}</span>
                </p>
                <div className="flex gap-4 mt-10">
                    <button onClick={() => window.location.reload()} className="px-10 py-5 border border-gray-100 rounded-3xl font-black text-xs uppercase tracking-widest text-gray-500 hover:bg-gray-50">Reload Engine</button>
                    <button onClick={fetchDashboardData} className="px-10 py-5 bg-[#0a192f] text-white rounded-[24px] font-black text-xs uppercase tracking-widest shadow-2xl shadow-blue-900/40 hover:scale-[1.02] transition-all">Retry Secure Connection</button>
                </div>
            </div>
        ) : (
            <>
                {userRole === 'Super Admin' && renderAdminDashboard()}
                {userRole === 'Port Authority' && renderPortAuthorityDashboard()}
                {userRole !== 'Super Admin' && userRole !== 'Port Authority' && renderMasterDashboard()}
            </>
        )}
      </div>
    </div>
  );
}
