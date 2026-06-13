"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    Activity, Globe, TrendingUp, Users, AlertCircle, 
    Calendar, Shield, ArrowUpRight, Search, Ship 
} from 'lucide-react';
import { useState, useEffect } from 'react';

export default function AnalyticsPage() {
  const [utilization, setUtilization] = useState(78);
  const [successors, setSuccessors] = useState([
    { name: 'Alisa Volkova', current: 'Second Officer', target: 'Chief Officer', cert: 'Unlimited CoC' },
    { name: 'Chen Wei', current: 'Third Engineer', target: 'Second Engineer', cert: 'Class 2 ME' },
  ]);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">Advanced Pool Analytics</h2>
          <p className="text-gray-500">Global crew utilization and predictive risk modeling.</p>
        </div>

        {/* Top Row: Analytics Widgets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Utilization Gauge Widget */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                <Activity size={18} className="text-blue-500" />
                Crew Utilization
            </h3>
            <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-gray-100" />
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="12" fill="transparent" 
                        strokeDasharray={2 * Math.PI * 80} 
                        strokeDashoffset={2 * Math.PI * 80 * (1 - utilization / 100)} 
                        className="text-blue-600 transition-all duration-1000" 
                    />
                </svg>
                <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-black text-gray-800">{utilization}%</span>
                    <span className="text-xs text-gray-400 font-bold uppercase">Onboard</span>
                </div>
            </div>
            <p className="mt-4 text-[10px] text-gray-400 font-bold">148 Active / 190 Total Pool</p>
          </div>

          {/* Nationality Spread (Donut) */}
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Globe size={18} className="text-green-500" />
                Nationality Spread
            </h3>
            <div className="flex-1 flex items-center gap-6">
                <div className="w-32 h-32 rounded-full border-[16px] border-b-blue-500 border-l-green-500 border-r-amber-500 border-t-red-500"></div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div> Philippine (45%)
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div> British (20%)
                    </div>
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
                        <div className="w-2 h-2 bg-amber-500 rounded-full"></div> Chinese (15%)
                    </div>
                </div>
            </div>
          </div>

          {/* PSG Inspection Risk Panel */}
          <div className="bg-[#0a192f] p-6 rounded-3xl text-white flex flex-col justify-between">
            <div>
                <h3 className="font-bold mb-4 flex items-center gap-2 text-[#ffcc00]">
                    <Shield size={18} />
                    PSC Risk Calculator
                </h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                        <span className="text-xs text-gray-400">Vessel Age</span>
                        <span className="font-bold font-mono">14yr</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                        <span className="text-xs text-gray-400">Paris MOU Flag</span>
                        <span className="text-green-400 font-bold">White</span>
                    </div>
                    <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl border-l-4 border-amber-500">
                        <span className="text-xs text-gray-400">Risk Score</span>
                        <span className="text-xl font-black">12.5</span>
                    </div>
                </div>
            </div>
            <div className="mt-4 p-3 bg-amber-500/20 text-amber-400 rounded-xl text-center font-bold text-sm tracking-widest uppercase">
                Medium Risk
            </div>
          </div>
        </div>

        {/* Bottom Row: Tables and Predictions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Succession Planning Matrix */}
            <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-800">Succession Planning Matrix</h3>
                    <div className="px-3 py-1 bg-blue-50 text-blue-700 text-[10px] font-black rounded-lg">PROMOTABLE OFFICERS</div>
                </div>
                <div className="marine-table-container">
                    <table className="marine-table">
                        <thead>
                            <tr>
                                <th>Officer Name</th>
                                <th>Current Rank</th>
                                <th>Next Target Rank</th>
                                <th>Ready Certifications</th>
                            </tr>
                        </thead>
                        <tbody>
                            {successors.map((s, i) => (
                                <tr key={i}>
                                    <td className="font-bold">{s.name}</td>
                                    <td><span className="text-gray-400">{s.current}</span></td>
                                    <td className="text-blue-600 font-bold">{s.target}</td>
                                    <td><div className="flex items-center gap-1 text-[10px] bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-bold">{s.cert}</div></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Document Expiry Forecaster */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
                <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
                    <Calendar size={18} className="text-red-500" />
                    Predictive Expiry Alerts
                </h3>
                <div className="space-y-4">
                    <div className="flex gap-4 items-start p-4 bg-red-50 rounded-2xl border border-red-100">
                        <div className="p-2 bg-red-600 text-white rounded-lg"><AlertCircle size={20} /></div>
                        <div>
                            <p className="text-xs font-black text-red-900 tracking-tight">CRITICAL BREACH</p>
                            <p className="text-[10px] text-red-600 mt-1">2 CoC Certificates Expired</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-4 bg-amber-50 rounded-2xl border border-amber-100">
                        <div className="p-2 bg-amber-600 text-white rounded-lg"><TrendingUp size={20} /></div>
                        <div>
                            <p className="text-xs font-black text-amber-900 tracking-tight">HIGH WARNING (&lt;30d)</p>
                            <p className="text-[10px] text-amber-600 mt-1">5 Medical ENG1 Certificates due</p>
                        </div>
                    </div>
                    <div className="flex gap-4 items-start p-4 bg-blue-50 rounded-2xl border border-blue-100">
                        <div className="p-2 bg-blue-600 text-white rounded-lg"><Calendar size={20} /></div>
                        <div>
                            <p className="text-xs font-black text-blue-900 tracking-tight">LOW WARNING (&lt;90d)</p>
                            <p className="text-[10px] text-blue-600 mt-1">12 STCW Modular courses due renewal</p>
                        </div>
                    </div>
                </div>
                
                {/* Manning Gap Finder Quick View */}
                <div className="mt-8 pt-6 border-t border-gray-100">
                    <h4 className="text-xs font-black text-gray-400 uppercase mb-4 tracking-widest">Predictive Manning Gaps</h4>
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                        <div className="flex items-center gap-3">
                            <Ship size={20} className="text-gray-400" />
                            <div>
                                <p className="text-xs font-bold text-gray-800">MV Atlantic Star</p>
                                <p className="text-[10px] text-red-500 font-bold">Gap detected in Voyage #902</p>
                            </div>
                        </div>
                        <ArrowUpRight className="text-gray-300" size={16} />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
