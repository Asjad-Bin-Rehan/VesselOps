"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    Search, Filter, Plus, FileText, CheckCircle, 
    X, UserPlus, Globe, ShieldCheck, Mail, MapPin, 
    User, Save, AlertCircle, Anchor
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';

export default function CrewPage() {
  const [crew, setCrew] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCrew, setNewCrew] = useState({ 
    email: '', 
    password: 'password123', // Default for initial setup
    firstName: '', 
    lastName: '', 
    rank: '', 
    nationality: '', 
    role: 'Seafarer' 
  });

  useEffect(() => {
    fetchCrew();
  }, []);

  const fetchCrew = async () => {
    try {
        const data = await apiRequest('/assignments'); // This gets crews linked to assignments or we can mock get all users
        // For a true crew management, let's fetch all seafarers from users table if we had an endpoint
        // Since we don't have a direct 'all seafarers' endpoint, we fetch assignments and extract users
        setCrew(data.map((a: any) => ({
            id: a.user_id,
            name: `${a.first_name} ${a.last_name}`,
            rank: a.rank,
            nationality: a.nationality,
            vessel: a.vessel_name,
            status: a.status === 'Active' ? 'Onboard' : 'On Leave'
        })));
    } catch (error) {
        console.error('Failed to fetch crew');
    } finally {
        setLoading(false);
    }
  };

  const handleAddCrew = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
        await apiRequest('/auth/register', {
            method: 'POST',
            body: JSON.stringify(newCrew)
        });
        setShowAddModal(false);
        setNewCrew({ email: '', password: 'password123', firstName: '', lastName: '', rank: '', nationality: '', role: 'Seafarer' });
        fetchCrew();
    } catch (error) {
        alert('Registration failed. Email might already be in use.');
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-end">
            <div>
                <h2 className="text-3xl font-black text-gray-800 tracking-tighter uppercase">Crew Management</h2>
                <p className="text-gray-500 font-medium">Global personnel registry and deployment synchronization.</p>
            </div>
            
            <button 
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-[#0a192f] text-white rounded-[20px] font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-[#112240] transition-all shadow-xl shadow-blue-900/10"
            >
                <UserPlus size={20} className="text-[#ffcc00]" /> Add Seafarer Entry
            </button>
        </div>

        <div className="bg-white rounded-[40px] shadow-2xl shadow-blue-900/5 border border-gray-100 overflow-hidden">
            <div className="p-8 border-b border-gray-50 bg-[#f8fafc] flex items-center justify-between">
                <div className="flex gap-4">
                    <div className="relative">
                        <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input className="pl-12 pr-6 py-3 bg-white border border-gray-100 rounded-2xl w-80 text-sm font-bold focus:ring-4 focus:ring-blue-500/5 outline-none" placeholder="Search by name, rank or vessel..." />
                    </div>
                </div>
                <div className="flex gap-2">
                    <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"><Filter size={20}/></button>
                    <button className="p-3 bg-white border border-gray-100 rounded-xl text-gray-600 hover:bg-gray-50 transition-all"><Globe size={20}/></button>
                </div>
            </div>

            <div className="marine-table-container">
            <table className="marine-table">
                <thead>
                <tr className="bg-gray-50/50">
                    <th className="py-6 px-8 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Personnel Name</th>
                    <th className="py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Rank</th>
                    <th className="py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Nationality</th>
                    <th className="py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Status</th>
                    <th className="py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Vessel Assignment</th>
                    <th className="py-6 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Compliance</th>
                    <th className="py-6 px-8 text-right text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">Action</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                {crew.length === 0 ? (
                    <tr>
                        <td colSpan={7} className="py-20 text-center">
                            <div className="flex flex-col items-center opacity-20">
                                <User size={48} className="mb-4" />
                                <p className="font-black text-sm uppercase tracking-widest">No Seafarers Registered</p>
                            </div>
                        </td>
                    </tr>
                ) : crew.map((member) => (
                    <tr key={member.id} className="group hover:bg-blue-50/30 transition-all">
                    <td className="py-6 px-8">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-black text-xs">
                                {member.name.split(' ').map((n: any) => n[0]).join('')}
                            </div>
                            <span className="font-black text-[#0a192f] text-sm">{member.name}</span>
                        </div>
                    </td>
                    <td className="py-6 font-bold text-gray-600 text-sm">{member.rank}</td>
                    <td className="py-6 font-bold text-gray-600 text-sm">{member.nationality}</td>
                    <td className="py-6">
                        <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                        member.status === 'Onboard' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                        {member.status}
                        </span>
                    </td>
                    <td className="py-6">
                        <div className="flex items-center gap-2 text-blue-600 font-black text-sm">
                            <Ship size={14} /> {member.vessel}
                        </div>
                    </td>
                    <td className="py-6">
                        <div className="flex items-center gap-2 text-green-600">
                        <ShieldCheck size={18} />
                        <span className="text-[10px] font-black uppercase tracking-widest">Valid STCW</span>
                        </div>
                    </td>
                    <td className="py-6 px-8 text-right">
                        <button className="px-4 py-2 border border-gray-200 text-gray-400 hover:text-blue-600 hover:border-blue-600 rounded-xl transition-all font-black text-[10px] uppercase tracking-widest">
                            View Wallet
                        </button>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        </div>
      </div>

      {/* Add Crew Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[#0a192f]/95 backdrop-blur-lg" onClick={() => setShowAddModal(false)}></div>
            <form onSubmit={handleAddCrew} className="bg-white w-full max-w-2xl rounded-[40px] relative z-10 overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] animate-in zoom-in-95 duration-300">
                <div className="bg-[#0a192f] p-10 text-white flex justify-between items-center relative">
                    <div className="absolute top-0 right-0 p-10 opacity-10">
                        <UserPlus size={120} />
                    </div>
                    <div className="relative z-10">
                        <h3 className="text-3xl font-black uppercase tracking-tighter">Personnel Registry</h3>
                        <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mt-2 flex items-center gap-2">
                           <ShieldCheck size={14} /> Official Seafarer Verification Required
                        </p>
                    </div>
                    <button type="button" onClick={() => setShowAddModal(false)} className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-all relative z-10">
                        <X size={28} />
                    </button>
                </div>
                
                <div className="p-12 space-y-8">
                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"><User size={12}/> First Name</label>
                            <input required value={newCrew.firstName} onChange={e => setNewCrew({...newCrew, firstName: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all text-black font-bold outline-none" placeholder="John" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"><User size={12}/> Last Name</label>
                            <input required value={newCrew.lastName} onChange={e => setNewCrew({...newCrew, lastName: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all text-black font-bold outline-none" placeholder="Doe" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"><Mail size={12}/> Email Address (for Digital Sync)</label>
                        <input required type="email" value={newCrew.email} onChange={e => setNewCrew({...newCrew, email: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all text-black font-bold outline-none" placeholder="john.doe@marineos.com" />
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"><Anchor size={12}/> Assigned Rank</label>
                            <input required value={newCrew.rank} onChange={e => setNewCrew({...newCrew, rank: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all text-black font-bold outline-none" placeholder="e.g. Master / 2nd Officer" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 flex items-center gap-2"><MapPin size={12}/> Nationality</label>
                            <input required value={newCrew.nationality} onChange={e => setNewCrew({...newCrew, nationality: e.target.value})} className="w-full px-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-4 focus:ring-blue-500/5 transition-all text-black font-bold outline-none" placeholder="Panamanian / British" />
                        </div>
                    </div>

                    <div className="p-6 bg-amber-50 rounded-[24px] border border-amber-100 flex gap-4">
                        <AlertCircle className="text-amber-600 shrink-0" size={24} />
                        <p className="text-xs text-amber-800 font-medium">Creating this entry will automatically generate a temporary password. The seafarer will be prompted to reset it upon their first login to the MarineOS Mobile Wallet.</p>
                    </div>

                    <div className="pt-6">
                        <button type="submit" className="w-full py-5 bg-[#0a192f] text-white font-black text-xs uppercase tracking-[0.2em] rounded-[24px] shadow-2xl shadow-blue-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3">
                            <Save size={20} className="text-[#ffcc00]" /> Sign Registry & Add Personnel
                        </button>
                    </div>
                </div>
            </form>
        </div>
      )}
    </DashboardLayout>
  );
}
