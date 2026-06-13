"use client";

import { useState } from 'react';
import { ShieldCheck, ShieldAlert, Clock, Ship, UserPlus, Save, CheckCircle2 } from 'lucide-react';

export default function ComplianceForm() {
    const [crewName, setCrewName] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [restHours, setRestHours] = useState(0);
    const [crewOnboard, setCrewOnboard] = useState(0);
    const [minManning, setMinManning] = useState(10);
    const [submitted, setSubmitted] = useState(false);
    
    // Step 2: Math/Logic
    const stcwPassed = expiryDate ? new Date(expiryDate) > new Date() : true;
    const mlcPassed = restHours >= 10;
    const solasPassed = crewOnboard >= minManning;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Step 1: Create the Form */}
            <div className="bg-white p-10 rounded-[32px] border border-gray-100 shadow-sm space-y-8">
                <div>
                    <h3 className="text-xl font-black text-[#0a192f] flex items-center gap-3 uppercase tracking-tighter">
                        <UserPlus size={24} className="text-blue-600" />
                        Live Security Entry
                    </h3>
                </div>
                
                <div className="space-y-5">
                    <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Personnel Legal Name</label>
                        <input 
                            required
                            type="text" 
                            className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 focus:ring-4 focus:ring-blue-500/5 outline-none font-bold text-gray-800"
                            placeholder="e.g. Jonathan Reeve"
                            onChange={(e) => setCrewName(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">STCW Expiration</label>
                            <input 
                                required
                                type="date" 
                                className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-gray-800"
                                onChange={(e) => setExpiryDate(e.target.value)}
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Rest Hours</label>
                            <input 
                                required
                                type="number" 
                                className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-gray-800"
                                placeholder="Units"
                                onChange={(e) => setRestHours(Number(e.target.value))}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 block ml-1">Personnel Onboard (Vessel Global)</label>
                        <input 
                            required
                            type="number" 
                            className="w-full px-6 py-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-gray-800"
                            placeholder="Current Manning Count"
                            onChange={(e) => setCrewOnboard(Number(e.target.value))}
                        />
                    </div>
                </div>

                <button 
                    type="submit"
                    className={`w-full py-5 rounded-[24px] font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                        submitted ? 'bg-green-500 text-white shadow-xl shadow-green-500/20' : 'bg-[#0a192f] text-white hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                >
                    {submitted ? <CheckCircle2 size={20} /> : <Save size={20} />}
                    {submitted ? 'Verified & Authenticated' : 'Submit to Digital Logbook'}
                </button>
            </div>

            {/* Step 3: Traffic Light UI */}
            <div className="space-y-8">
                <div className="bg-[#0a192f] p-10 rounded-[40px] text-white relative overflow-hidden group shadow-2xl shadow-blue-900/20">
                    <div className="absolute inset-0 bg-blue-600/5 group-hover:scale-110 transition-transform duration-700"></div>
                    <h3 className="font-black text-xs uppercase tracking-[0.2em] mb-10 flex items-center gap-3 relative z-10">
                        <ShieldCheck className="text-[#ffcc00]" /> Real-Time Regulatory Radar
                    </h3>
                    
                    <div className="space-y-6 relative z-10">
                        {[
                            { label: 'STCW Certification Status', passed: stcwPassed, ok: 'VALID', fail: 'EXPIRED' },
                            { label: 'MLC Work/Rest Hours', passed: mlcPassed, ok: 'COMPLIANT', fail: 'REST VIOLATION' },
                            { label: 'SOLAS Manpower Rule', passed: solasPassed, ok: 'SAFE MANNING', fail: 'UNDERMANNED' }
                        ].map((rule, index) => (
                            <div key={index} className={`flex items-center justify-between p-6 rounded-[28px] border transition-all duration-500 ${rule.passed ? 'border-green-500/20 bg-green-500/5' : 'border-red-500/40 bg-red-500/10'}`}>
                                <div className="flex items-center gap-4">
                                    <div className={`w-3 h-3 rounded-full ${rule.passed ? 'bg-green-500 shadow-[0_0_15px_#22c55e]' : 'bg-red-500 shadow-[0_0_15px_#ef4444] animate-pulse'}`}></div>
                                    <span className="text-sm font-black uppercase tracking-tight opacity-80">{rule.label}</span>
                                </div>
                                <span className={`text-[10px] font-black tracking-widest px-3 py-1 rounded-lg ${rule.passed ? 'text-green-400 bg-green-400/10' : 'text-red-400 bg-red-400/10'}`}>
                                    {rule.passed ? rule.ok : rule.fail}
                                </span>
                            </div>
                        ))}
                    </div>

                    {(!stcwPassed || !mlcPassed || !solasPassed) && (
                        <div className="mt-10 p-6 bg-red-500 text-white rounded-[28px] flex items-center justify-center gap-4 font-black text-xs uppercase tracking-widest animate-pulse border-2 border-red-400 shadow-2xl shadow-red-500/40">
                            <ShieldAlert size={24} />
                            <span>Vessel Blocked for Launch</span>
                        </div>
                    )}
                </div>
                
                <div className="p-8 bg-white border border-gray-100 rounded-[32px] flex items-center gap-6">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><Clock size={32} /></div>
                    <div>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Protocol Audit</p>
                        <p className="text-lg font-black text-[#0a192f] tracking-tighter leading-none mt-1">Next Regulatory Verification in <span className="text-blue-600">04:12:00</span></p>
                    </div>
                </div>
            </div>
        </form>
    );
}
