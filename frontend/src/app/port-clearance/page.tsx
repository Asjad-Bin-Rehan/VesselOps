"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    Anchor, MapPin, Shield, Info, Phone, 
    MessageSquare, Ship, CheckCircle, XCircle, 
    ChevronRight, Download, Globe, Clock
} from 'lucide-react';
import { useState } from 'react';

export default function PortClearancePage() {
  const [selectedPort, setSelectedPort] = useState<any>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);

  const ports = [
    { 
        name: 'Rotterdam, NL', status: 'Approved', eta: '2026-06-16', security: 'Level 1',
        agent: 'Capt. Van Der Berg', contact: '+31 10 284 3942', coordinates: '51.9225° N, 4.4792° E'
    },
    { 
        name: 'Singapore, SG', status: 'Pending', eta: '2026-07-02', security: 'Level 1',
        agent: 'Lee Wei', contact: '+65 6778 9021', coordinates: '1.2903° N, 103.8519° E'
    },
    { 
        name: 'Houston, US', status: 'Reviewing', eta: '2026-07-15', security: 'Level 2',
        agent: 'Michael Scott', contact: '+1 713 670 2400', coordinates: '29.7604° N, 95.3698° W'
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Port Operations & Clearance</h2>
            <p className="text-gray-500">Automated vessel rotations and cross-authority coordination.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-3 border border-gray-200 text-gray-700 rounded-2xl font-bold hover:bg-gray-50 transition-all flex items-center gap-2">
              <Globe size={18} /> Global Traffic
            </button>
            <button className="px-5 py-3 bg-[#0a192f] text-white rounded-2xl font-bold hover:bg-[#112240] transition-all flex items-center gap-2">
              <Ship size={18} /> Initialize Call
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ports.map((port, i) => (
            <div 
                key={i} 
                onClick={() => setSelectedPort(port)}
                className={`bg-white rounded-3xl border transition-all cursor-pointer overflow-hidden group ${
                    selectedPort?.name === port.name ? 'border-blue-500 ring-4 ring-blue-500/10' : 'border-gray-100 hover:border-blue-200 shadow-sm'
                }`}
            >
              <div className="bg-[#f8fafc] p-6 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                    <Anchor size={20} />
                  </div>
                  <h3 className="font-bold text-gray-900">{port.name}</h3>
                </div>
                {port.status === 'Approved' ? <CheckCircle size={20} className="text-green-500" /> : <Clock size={20} className="text-amber-500" />}
              </div>
              
              <div className="p-8 space-y-6">
                <div className="flex justify-between text-sm font-black">
                    <span className="text-gray-400 uppercase tracking-widest text-[10px]">ETA Schedule</span>
                    <span className="text-gray-900 text-lg">{port.eta}</span>
                </div>
                <div className="flex justify-between text-sm font-black">
                    <span className="text-gray-400 uppercase tracking-widest text-[10px]">Security Level</span>
                    <span className="text-red-600 flex items-center gap-2 text-lg"><Shield size={18}/> {port.security}</span>
                </div>
                
                <div className="pt-6 border-t border-gray-100 grid grid-cols-1 gap-4">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Port Agent</span>
                    <span className="text-xl font-black text-[#0a192f]">{port.agent}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Direct Contact</span>
                    <span className="text-xl font-black text-blue-600">{port.contact}</span>
                  </div>
                </div>

                <button 
                  onClick={(e) => { e.stopPropagation(); setSelectedPort(port); setShowSpecs(true); }}
                  className="w-full py-5 bg-[#0a192f]/5 text-[#0a192f] text-xs font-black uppercase tracking-widest rounded-[20px] group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  View Port Specifications <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Port Detail / Briefing */}
        <div className="bg-[#0a192f] rounded-[40px] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl border border-white/5">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] -mr-48 -mt-48"></div>
            
            <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
                <div className="w-full lg:w-1/3 bg-white/5 rounded-[32px] p-8 border border-white/10 backdrop-blur-3xl shadow-inner">
                    <div className="p-4 bg-[#ffcc00] rounded-2xl w-fit mb-6 shadow-[0_0_20px_rgba(255,204,0,0.3)]">
                        <MapPin size={32} className="text-[#0a192f]" />
                    </div>
                    <h3 className="text-3xl font-black mb-2 text-white drop-shadow-sm">{selectedPort ? selectedPort.name : 'Vessel Rotation'}</h3>
                    <p className="text-blue-300/80 text-sm mb-8 font-mono tracking-tighter bg-blue-500/10 w-fit px-3 py-1 rounded-lg border border-blue-500/20">
                        {selectedPort ? selectedPort.coordinates : 'Awaiting AIS Selection'}
                    </p>
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-5 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400">
                                <Phone size={20} />
                            </div>
                            <div>
                                <p className="text-[11px] font-black text-blue-300 uppercase tracking-[0.2em] mb-1">Emergency Channel</p>
                                <p className="text-2xl font-black text-white">{selectedPort ? selectedPort.contact : 'VHF CH-16 Master'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex-1 space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#ffcc00] text-[#0a192f] rounded-full text-xs font-black uppercase tracking-widest shadow-lg shadow-yellow-500/10">
                        <Shield size={14} /> Intelligence Protocol
                    </div>
                    <h4 className="text-5xl font-black tracking-tighter leading-none text-white">Harbor Arrival <br/><span className="text-blue-400">Operational Briefing</span></h4>
                    <p className="text-gray-300 text-xl leading-relaxed font-medium max-w-3xl">
                        {selectedPort?.name === 'Rotterdam, NL' ? 
                            "Vessels entering the Eurogeul must report to Maas Approach. Ensure low-sulfur bunkers are verified. Local pilotage is mandatory for all vessels exceeding 70m LoA. Shore leave requires pre-approved digital transit visa." :
                            "Awaiting arrival intelligence from local coast guard. All vessel certificates must be synchronized with the digital wallet 24 hours prior to entering the territorial waters."
                        }
                    </p>
                    
                    <div className="flex flex-col md:flex-row gap-5 pt-8">
                        <button 
                            disabled={acknowledged}
                            onClick={() => setAcknowledged(true)}
                            className={`px-10 py-5 rounded-[24px] font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-3 shadow-xl ${
                                acknowledged ? 'bg-green-500 text-white shadow-green-500/20' : 'bg-white text-[#0a192f] hover:bg-blue-50 hover:scale-[1.02] active:scale-[0.98]'
                            }`}
                        >
                            {acknowledged ? <CheckCircle size={24} /> : <div className="w-6 h-6 border-2 border-[#0a192f]/20 rounded-full"></div>}
                            {acknowledged ? 'Briefing Acknowledged' : 'Acknowledge Protocol'}
                        </button>
                        <button className="px-10 py-5 border border-white/20 hover:bg-white/5 rounded-[24px] font-black text-sm uppercase tracking-widest text-white transition-all flex items-center justify-center gap-3 active:scale-[0.98]">
                             <Download size={20} className="text-blue-400" /> Official Maritime Notice
                        </button>
                    </div>
                </div>
            </div>
        </div>

        {/* Port Specifications Modal */}
        {showSpecs && selectedPort && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#0a192f]/90 backdrop-blur-md" onClick={() => setShowSpecs(false)}></div>
            <div className="bg-white w-full max-w-4xl rounded-[40px] relative z-10 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
               <div className="bg-[#0a192f] p-10 text-white flex justify-between items-center">
                  <div>
                    <h2 className="text-4xl font-black uppercase tracking-tighter">{selectedPort.name}</h2>
                    <p className="text-blue-400 font-bold tracking-widest uppercase text-xs mt-2">Technical Harbor Specifications</p>
                  </div>
                  <button onClick={() => setShowSpecs(false)} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                    <XCircle size={32} />
                  </button>
               </div>
               
               <div className="p-12 grid grid-cols-1 md:grid-cols-2 gap-12 text-black">
                  <div className="space-y-8">
                     <h3 className="text-xl font-black text-gray-800 border-b pb-4 border-gray-100">Berthing & Depth</h3>
                     <div className="grid grid-cols-2 gap-6">
                        <div>
                           <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Max Draft</p>
                           <p className="text-2xl font-black text-[#0a192f]">
                             {selectedPort.name.includes('Rotterdam') ? '24.0 m' : selectedPort.name.includes('Singapore') ? '18.5 m' : '14.2 m'}
                           </p>
                        </div>
                        <div>
                           <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Tidal Range</p>
                           <p className="text-2xl font-black text-[#0a192f]">1.8 m</p>
                        </div>
                     </div>
                  </div>
                  
                  <div className="space-y-8">
                     <h3 className="text-xl font-black text-gray-800 border-b pb-4 border-gray-100">Pilotage & Towage</h3>
                     <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                           <span className="text-sm font-bold text-gray-600 uppercase">Tugs Required</span>
                           <span className="text-lg font-black text-blue-600">Min 2 (80T BP)</span>
                        </div>
                        <div className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl">
                           <span className="text-sm font-bold text-gray-600 uppercase">Pilot Boarding</span>
                           <span className="text-lg font-black text-blue-600">Maas Approach</span>
                        </div>
                     </div>
                  </div>

                  <div className="md:col-span-2 p-8 bg-blue-50 rounded-[32px] border border-blue-100 italic text-blue-800 text-lg text-center font-medium">
                     "Notice to Mariners: All vessels must maintain VHF link with Port Control and verify position every 30 minutes via AIS."
                  </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
