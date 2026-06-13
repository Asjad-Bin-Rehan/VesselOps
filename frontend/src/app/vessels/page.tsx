"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    Ship, MapPin, Anchor, ShieldCheck, Info, 
    X, CheckCircle, AlertTriangle, ExternalLink, Plus, Save
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';

export default function VesselsPage() {
    const [vessels, setVessels] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedVessel, setSelectedVessel] = useState<any>(null);
    const [view, setView] = useState<'particulars' | 'compliance' | null>(null);
    const [showAddModal, setShowAddModal] = useState(false);
    const [newVessel, setNewVessel] = useState({ name: '', type: '', imoNumber: '', flag: '' });

    useEffect(() => {
        fetchVessels();
    }, []);

    const fetchVessels = async () => {
        try {
            const data = await apiRequest('/vessels');
            setVessels(data);
        } catch (error) {
            console.error('Failed to fetch vessels');
        } finally {
            setLoading(false);
        }
    };

    const handleAddVessel = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await apiRequest('/vessels', {
                method: 'POST',
                body: JSON.stringify(newVessel)
            });
            setShowAddModal(false);
            setNewVessel({ name: '', type: '', imoNumber: '', flag: '' });
            fetchVessels();
        } catch (error) {
            alert('Failed to add vessel. Check if IMO number is unique.');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-6">
                <div className="flex justify-between items-end">
                    <div>
                        <h2 className="text-3xl font-black text-gray-800">Fleet Management</h2>
                        <p className="text-gray-500">Live technical specifications and regulatory status of the global fleet.</p>
                    </div>
                    <button 
                        onClick={() => setShowAddModal(true)}
                        className="px-6 py-3 bg-[#0a192f] text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-[#112240] transition-all shadow-lg shadow-blue-900/10"
                    >
                        <Plus size={20} /> Register New Vessel
                    </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
                    {loading ? (
                        [1,2,3,4].map(i => <div key={i} className="h-48 bg-gray-100 animate-pulse rounded-3xl"></div>)
                    ) : vessels.map((vessel) => (
                        <div key={vessel.id} className="bg-white rounded-[40px] border border-gray-100 shadow-sm flex flex-col md:flex-row overflow-hidden hover:shadow-2xl transition-all group border-b-4 border-b-blue-600/20">
                            <div className="w-full md:w-64 bg-[#0a192f] flex flex-col items-center justify-center p-10 text-center text-white relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-full bg-blue-600/10 pointer-events-none"></div>
                                <Ship size={80} className="text-[#ffcc00] mb-6 relative z-10" />
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-40 mb-2 relative z-10">Vessel Status</span>
                                <span className="text-sm font-black text-green-400 relative z-10 flex items-center gap-2">
                                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div> Active / On Track
                                </span>
                            </div>
                            
                            <div className="flex-1 p-10 flex flex-col justify-between">
                                <div>
                                    <h3 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-2 leading-none">{vessel.name}</h3>
                                    <p className="text-sm text-gray-400 font-bold mb-8 uppercase tracking-widest bg-gray-50 w-fit px-4 py-2 rounded-xl border border-gray-100">
                                        IMO: {vessel.imo_number} • {vessel.type}
                                    </p>

                                    <div className="grid grid-cols-2 gap-8 mb-10">
                                        <div className="space-y-1">
                                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Registry Flag</p>
                                            <p className="text-xl font-black text-[#0a192f] flex items-center gap-2">
                                                <Anchor size={20} className="text-blue-600" /> {vessel.flag}
                                            </p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Current Range</p>
                                            <p className="text-xl font-black text-green-600 flex items-center gap-2">
                                                <MapPin size={20} className="text-red-500" /> Trans-Atlantic
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button 
                                        onClick={() => { setSelectedVessel(vessel); setView('particulars'); }}
                                        className="flex-1 py-4 bg-[#0a192f] text-white text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-[#112240] transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/10"
                                    >
                                        <Info size={16} /> Technical Spec
                                    </button>
                                    <button 
                                        onClick={() => { setSelectedVessel(vessel); setView('compliance'); }}
                                        className="flex-1 py-4 bg-blue-50 text-blue-700 text-xs font-black uppercase tracking-widest rounded-2xl hover:bg-blue-100 transition-all flex items-center justify-center gap-2"
                                    >
                                        <ShieldCheck size={16} /> Compliance
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Vessel Detail Overlay */}
            {selectedVessel && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#0a192f]/90 backdrop-blur-md" onClick={() => setSelectedVessel(null)}></div>
                    <div className="bg-white w-full max-w-2xl rounded-[40px] relative z-10 overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="bg-[#0a192f] p-10 text-white flex justify-between items-center">
                            <div>
                                <h4 className="text-4xl font-black uppercase tracking-tighter">{selectedVessel.name}</h4>
                                <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mt-2">{view === 'particulars' ? 'Fleet Technical Archive' : 'Global Regulatory Compliance'}</p>
                            </div>
                            <button onClick={() => setSelectedVessel(null)} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                                <X size={28} />
                            </button>
                        </div>

                        <div className="p-12">
                            {view === 'particulars' ? (
                                <div className="grid grid-cols-2 gap-10">
                                    <div className="space-y-6">
                                        <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Gross Tonnage (GRT)</p><p className="text-2xl font-black text-[#0a192f]">45,302 MT</p></div>
                                        <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Deadweight (DWT)</p><p className="text-2xl font-black text-[#0a192f]">62,900 MT</p></div>
                                    </div>
                                    <div className="space-y-6">
                                        <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Length Overall (LOA)</p><p className="text-2xl font-black text-[#0a192f]">228.0 m</p></div>
                                        <div><p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Year of Construction</p><p className="text-2xl font-black text-[#0a192f]">2018</p></div>
                                    </div>
                                    <div className="col-span-2 pt-10 border-t border-gray-100">
                                        <button className="w-full py-5 bg-[#0a192f] rounded-[24px] text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all">
                                            <ExternalLink size={18} className="text-[#ffcc00]" /> Access Internal Technical Drawings
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-8">
                                    <div className="flex items-center justify-between p-8 bg-green-50 rounded-[32px] border border-green-100">
                                        <div className="flex items-center gap-6">
                                            <div className="p-4 bg-green-500 text-white rounded-2xl shadow-lg shadow-green-500/20"><CheckCircle size={32} /></div>
                                            <div>
                                                <p className="text-lg font-black text-[#0a192f]">Manning Compliance</p>
                                                <p className="text-sm font-bold text-green-700 opacity-60 uppercase tracking-widest mt-1">All ranks filled per MIN Safe Manning</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between p-8 bg-amber-50 rounded-[32px] border border-amber-100">
                                        <div className="flex items-center gap-6">
                                            <div className="p-4 bg-amber-500 text-white rounded-2xl shadow-lg shadow-amber-500/20"><AlertTriangle size={32} /></div>
                                            <div>
                                                <p className="text-lg font-black text-[#0a192f]">Certification Audit</p>
                                                <p className="text-sm font-bold text-amber-700 opacity-60 uppercase tracking-widest mt-1">Lifeboat Drill logs (3 units) pending review</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Add Vessel Modal */}
            {showAddModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#0a192f]/90 backdrop-blur-md" onClick={() => setShowAddModal(false)}></div>
                    <form onSubmit={handleAddVessel} className="bg-white w-full max-w-xl rounded-[40px] relative z-10 overflow-hidden shadow-2xl animate-in fade-in duration-300">
                        <div className="bg-[#0a192f] p-8 text-white">
                            <h3 className="text-2xl font-black uppercase tracking-tighter">Register Fleet Unit</h3>
                            <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mt-1">Internal Asset Registration Protocol</p>
                        </div>
                        <div className="p-10 space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Vessel Full Name</label>
                                <input 
                                    required
                                    value={newVessel.name}
                                    onChange={e => setNewVessel({...newVessel, name: e.target.value})}
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-black"
                                    placeholder="e.g. MS Atlantic Star"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Vessel Type</label>
                                    <input 
                                        required
                                        value={newVessel.type}
                                        onChange={e => setNewVessel({...newVessel, type: e.target.value})}
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-black"
                                        placeholder="Tanker / Bulk"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">IMO Number</label>
                                    <input 
                                        required
                                        value={newVessel.imoNumber}
                                        onChange={e => setNewVessel({...newVessel, imoNumber: e.target.value})}
                                        className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-black"
                                        placeholder="9123456"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Registry Flag</label>
                                <input 
                                    required
                                    value={newVessel.flag}
                                    onChange={e => setNewVessel({...newVessel, flag: e.target.value})}
                                    className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold text-black"
                                    placeholder="Liberia / Panama"
                                />
                            </div>
                            <div className="pt-6 flex gap-4">
                                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-4 bg-gray-100 text-gray-500 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all">Cancel</button>
                                <button type="submit" className="flex-2 py-4 bg-[#0a192f] text-white font-black text-xs uppercase tracking-widest rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 px-8">
                                    <Save size={18} className="text-[#ffcc00]" /> Save Registry
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}
        </DashboardLayout>
    );
}
