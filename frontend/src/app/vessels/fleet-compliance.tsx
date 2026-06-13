"use client";

import DashboardLayout from '../dashboard/layout';
import { Shield, AlertCircle, CheckCircle2, TrendingUp, Ship, ArrowUpRight } from 'lucide-react';

export default function FleetCompliancePage() {
  const fleetData = [
    { name: 'Atlantic Star', type: 'Container', score: 98, alerts: 0, status: 'Compliant' },
    { name: 'Pacific Mariner', type: 'Bulk', score: 82, alerts: 3, status: 'At Risk' },
    { name: 'Gulf Explorer', type: 'Tanker', score: 91, alerts: 1, status: 'Compliant' },
    { name: 'Nordic Sun', type: 'LNG Carrier', score: 75, alerts: 5, status: 'Action Required' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Fleet Operations Dashboard</h2>
            <p className="text-gray-500">Global multi-vessel coordination and compliance monitoring.</p>
          </div>
          <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-sm flex items-center gap-4 px-6 py-3">
             <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 font-bold uppercase">System Health</span>
                <span className="text-green-600 font-bold text-sm flex items-center gap-1">
                    <CheckCircle2 size={14} /> All Systems Nominal
                </span>
             </div>
          </div>
        </div>

        {/* Fleet Overview Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-6">
                {fleetData.map((vessel, i) => (
                    <div key={i} className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm group hover:border-[#0077be] hover:shadow-xl transition-all relative overflow-hidden">
                        <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 rounded-full opacity-5 ${
                            vessel.status === 'Compliant' ? 'bg-green-500' : 
                            vessel.status === 'At Risk' ? 'bg-amber-500' : 'bg-red-500'
                        }`}></div>

                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-3 bg-gray-50 rounded-2xl">
                                    <Ship size={24} className="text-[#0a192f]" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900 uppercase tracking-tight">{vessel.name}</h3>
                                    <p className="text-xs text-gray-500">{vessel.type} • Compliance Group A</p>
                                </div>
                            </div>
                            <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ${
                                vessel.status === 'Compliant' ? 'bg-green-100 text-green-700' : 
                                vessel.status === 'At Risk' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                            }`}>
                                {vessel.status}
                            </span>
                        </div>

                        <div className="grid grid-cols-2 gap-8 mb-6">
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Compliance Score</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-3xl font-bold text-gray-800">{vessel.score}%</span>
                                    <TrendingUp size={16} className={vessel.score > 80 ? 'text-green-500' : 'text-amber-500'} />
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] text-gray-400 font-bold uppercase mb-1">Active Alerts</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-3xl font-bold text-gray-800">{vessel.alerts}</span>
                                    {vessel.alerts > 0 && <AlertCircle size={16} className="text-red-500 animate-pulse" />}
                                </div>
                            </div>
                        </div>

                        <button className="w-full py-3 bg-[#0a192f] text-white text-xs font-bold rounded-xl hover:bg-[#112240] transition-all flex items-center justify-center gap-2">
                            View Full Vessel Profile
                            <ArrowUpRight size={14} />
                        </button>
                    </div>
                ))}
            </div>

            {/* Global Summary Panel */}
            <div className="bg-[#0a192f] rounded-3xl p-8 text-white flex flex-col justify-between">
                <div>
                    <Shield className="text-[#ffcc00] mb-4" size={40} />
                    <h3 className="text-2xl font-bold mb-2">Fleet Audit Trail</h3>
                    <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                        Automated monitoring of 48 active seafarers. Compliance checks performed every 6 hours.
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                            <span className="text-sm font-medium">Regulatory Updates</span>
                            <span className="bg-blue-500 text-[10px] font-bold px-2 py-0.5 rounded-full">3 NEW</span>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-4 rounded-2xl border border-white/5">
                            <span className="text-sm font-medium">Audit Readiness</span>
                            <span className="text-green-400 text-sm font-bold">98.2%</span>
                        </div>
                    </div>
                </div>

                <div className="mt-12 bg-[#ffcc00] p-6 rounded-2xl text-[#0a192f]">
                    <p className="font-bold text-sm mb-1 uppercase tracking-wider">Upcoming PSC</p>
                    <h4 className="text-xl font-bold mb-3">Rotterdam Port State Control</h4>
                    <p className="text-xs font-semibold opacity-70">Scheduled: 2026-06-18</p>
                    <button className="mt-4 w-full py-3 bg-[#0a192f] text-white text-xs font-bold rounded-xl">Review Ship Documents</button>
                </div>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
