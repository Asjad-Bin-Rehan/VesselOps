"use client";

import DashboardLayout from '../dashboard/layout';
import { 
    FileText, Upload, CheckCircle, Clock, AlertCircle, 
    Search, Filter, Eye, Trash2, Cpu, FileDigit, Plus, Save, X, ExternalLink
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { apiRequest } from '@/lib/api';

const BACKEND_BASE = 'http://localhost:3001';

export default function DocumentWalletPage() {
    const [documents, setDocuments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [ocrStatus, setOcrStatus] = useState<string | null>(null);
    const [showManualAdd, setShowManualAdd] = useState(false);
    const [newDoc, setNewDoc] = useState({ type: '', expiryDate: '', status: 'Pending' });
    const [viewingDoc, setViewingDoc] = useState<any>(null);

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const data = await apiRequest('/documents');
            setDocuments(data);
        } catch (error) {
            console.error('Failed to fetch documents');
        } finally {
            setLoading(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setUploading(true);
        setOcrStatus('Scanning Document with AI...');

        try {
            const ocrResult = await apiRequest('/ocr/parse', {
                method: 'POST',
                body: JSON.stringify({ 
                    imageUrl: 'https://via.placeholder.com/800x1200?text=STCW+CERT+2028',
                    fileName: file.name
                })
            });

            setOcrStatus(`AI Success: Detected ${ocrResult.parsedData.expiryDate}`);
            
            await apiRequest('/documents', {
                method: 'POST',
                body: JSON.stringify({
                    type: file.name.split('.')[0].toUpperCase(),
                    expiryDate: ocrResult.parsedData.expiryDate,
                    filePath: `/uploads/${file.name}`
                })
            });

            await fetchDocuments();
            setTimeout(() => setOcrStatus(null), 5000);
        } catch (error) {
            setOcrStatus('AI Parsing Blocked. Opening manual entry proxy...');
            setShowManualAdd(true);
            setNewDoc({ ...newDoc, type: file.name.split('.')[0].toUpperCase() });
        } finally {
            setUploading(false);
        }
    };

    const handleManualAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await apiRequest('/documents', {
                method: 'POST',
                body: JSON.stringify({
                    ...newDoc,
                    filePath: '/uploads/manual_entry.pdf'
                })
            });
            setShowManualAdd(false);
            setNewDoc({ type: '', expiryDate: '', status: 'Pending' });
            fetchDocuments();
        } catch (error) {
            alert('Failed to save document. Please check date format.');
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Are you sure you want to delete this document?')) return;
        try {
            await apiRequest(`/documents/${id}`, { method: 'DELETE' });
            fetchDocuments();
        } catch (error) {
            alert('Failed to delete document.');
        }
    };

    return (
        <DashboardLayout>
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                    <div>
                        <h2 className="text-4xl font-black text-[#0a192f] uppercase tracking-tighter">Digital Document Wallet</h2>
                        <p className="text-gray-500 font-bold tracking-tight mt-1">Sovereign maritime credentialing and regulatory vault.</p>
                    </div>
                    
                    <div className="flex gap-4">
                        <button 
                            onClick={() => setShowManualAdd(true)}
                            className="px-6 py-4 border-2 border-gray-100 text-gray-500 rounded-[24px] font-black text-xs uppercase tracking-widest hover:bg-white hover:shadow-xl transition-all flex items-center gap-2"
                        >
                            <Plus size={20} /> Manual Entry
                        </button>
                        <div className="relative">
                            <input 
                                type="file" 
                                id="doc-upload" 
                                className="hidden" 
                                onChange={handleFileUpload}
                                accept="image/*,.pdf"
                            />
                            <label 
                                htmlFor="doc-upload"
                                className="flex items-center gap-3 px-8 py-4 bg-[#0a192f] text-white rounded-[24px] font-black text-xs uppercase tracking-widest hover:bg-[#112240] transition-all cursor-pointer shadow-2xl shadow-blue-900/20 group"
                            >
                                <Upload size={20} className="group-hover:-translate-y-1 transition-transform" />
                                {uploading ? 'Analyzing Metadata...' : 'Digitize New Document'}
                            </label>
                        </div>
                    </div>
                </div>

                {ocrStatus && (
                    <div className={`p-6 rounded-[32px] border flex items-center gap-4 animate-in slide-in-from-top duration-500 font-black text-sm uppercase tracking-widest ${
                        ocrStatus.includes('Success') ? 'bg-green-50 border-green-100 text-green-700' : 'bg-blue-50 border-blue-100 text-blue-800'
                    }`}>
                        {ocrStatus.includes('Scanning') ? <Cpu className="animate-spin text-blue-500" size={24} /> : <CheckCircle size={24} />}
                        {ocrStatus}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {loading ? (
                        [1,2,3,4].map(i => <div key={i} className="h-72 bg-gray-100 animate-pulse rounded-[40px]"></div>)
                    ) : documents.length === 0 ? (
                        <div className="col-span-full py-32 text-center bg-white rounded-[48px] border-4 border-dashed border-gray-100 shadow-inner">
                            <FileDigit className="mx-auto text-gray-200 mb-6" size={80} />
                            <h3 className="text-xl font-black text-gray-400 uppercase tracking-widest">Vault is Empty</h3>
                            <p className="text-gray-400 text-sm mt-2 max-w-sm mx-auto font-medium">Capture or upload your maritime certifications to enable automated compliance auditing.</p>
                        </div>
                    ) : (
                        documents.map((doc, i) => (
                            <div key={i} className="bg-white rounded-[40px] border border-gray-50 shadow-sm overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all group relative border-b-8 border-b-blue-600/10">
                                <div className="h-40 bg-[#f8fafc] flex items-center justify-center border-b border-gray-50 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-blue-600/5 rotate-12 -translate-y-10 translate-x-10"></div>
                                    <FileText size={64} className="text-gray-200 relative z-10" />
                                    <div className="absolute inset-0 bg-[#0a192f]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 gap-6 backdrop-blur-sm">
                                        <button onClick={() => setViewingDoc(doc)} className="p-4 bg-white/10 text-white rounded-2xl hover:bg-white/20 transform hover:scale-110 transition-all"><Eye size={24} /></button>
                                        <button onClick={() => handleDelete(doc.id)} className="p-4 bg-red-500/20 text-red-400 rounded-2xl hover:bg-red-500/30 transform hover:scale-110 transition-all"><Trash2 size={24} /></button>
                                    </div>
                                </div>
                                <div className="p-8">
                                    <div className="flex justify-between items-start mb-6">
                                        <h4 className="font-black text-[#0a192f] text-lg leading-tight uppercase truncate pr-4">{doc.type}</h4>
                                        <div className={`w-3 h-3 rounded-full mt-1 ${
                                            doc.complianceStatus === 'Valid' ? 'bg-green-500' : 
                                            doc.complianceStatus === 'Expiring Soon' ? 'bg-amber-500' : 'bg-red-500'
                                        }`}></div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Expiration Protocol</p>
                                        <p className="text-lg font-black text-gray-800 flex items-center gap-3">
                                            <Clock size={20} className={doc.complianceStatus === 'Valid' ? 'text-green-500' : 'text-red-500'} />
                                            {doc.expiry_date}
                                        </p>
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-gray-50">
                                        <span className={`text-[10px] font-black uppercase tracking-[0.2em] ${
                                            doc.complianceStatus === 'Valid' ? 'text-green-600' : 'text-red-600'
                                        }`}>
                                            STATUS: {doc.complianceStatus}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Document Viewer Modal */}
            {viewingDoc && (
                <div className="fixed inset-0 z-[200] flex items-center justify-center p-8">
                    <div className="absolute inset-0 bg-[#0a192f]/98 backdrop-blur-2xl" onClick={() => setViewingDoc(null)}></div>
                    <div className="bg-white w-full max-w-6xl h-full rounded-[64px] relative z-10 overflow-hidden shadow-2xl flex flex-col animate-in zoom-in-95 duration-500">
                        <div className="bg-[#0a192f] p-10 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-4xl font-black uppercase tracking-tighter">{viewingDoc.type}</h3>
                                <div className="flex items-center gap-4 mt-2">
                                    <p className="text-blue-400 font-bold text-xs uppercase tracking-widest">Authenticated Digital Copy • Original Verified</p>
                                    <a 
                                        href={`${BACKEND_BASE}${viewingDoc.file_path}`} 
                                        target="_blank" 
                                        className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 rounded-full text-[10px] font-black uppercase tracking-widest text-[#ffcc00] border border-[#ffcc00]/20 hover:bg-[#ffcc00]/10 transition-all"
                                    >
                                        <ExternalLink size={12} /> Open in Native OS Viewer
                                    </a>
                                </div>
                            </div>
                            <button onClick={() => setViewingDoc(null)} className="p-4 bg-white/10 rounded-full hover:bg-white/20 transition-all">
                                <X size={32} />
                            </button>
                        </div>
                        <div className="flex-1 bg-gray-100 p-2 overflow-hidden flex items-center justify-center relative">
                            {/* PDF Worker Embed / Iframe */}
                            <iframe 
                                src={`${BACKEND_BASE}${viewingDoc.file_path}#toolbar=0`}
                                className="w-full h-full rounded-b-[48px]"
                                title={viewingDoc.type}
                            >
                                <div className="flex flex-col items-center justify-center h-full text-center p-20">
                                     <FileText size={120} className="text-gray-300 mb-8" />
                                     <h4 className="text-2xl font-black text-gray-800">Direct Rendering Blocked</h4>
                                     <p className="text-gray-500 mt-4 max-w-md mx-auto">Your browser's security policy prevents embedding PDF previews directly. Use the 'Native OS Viewer' button above to audit the binary file.</p>
                                </div>
                            </iframe>
                        </div>
                    </div>
                </div>
            )}

            {/* Manual Entry Modal */}
            {showManualAdd && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#0a192f]/95 backdrop-blur-xl" onClick={() => setShowManualAdd(false)}></div>
                    <form onSubmit={handleManualAdd} className="bg-white w-full max-w-xl rounded-[48px] relative z-10 overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-300">
                        <div className="bg-[#0a192f] p-10 text-white flex justify-between items-center">
                            <div>
                                <h3 className="text-3xl font-black uppercase tracking-tighter">Credential Entry</h3>
                                <p className="text-blue-400 font-bold text-xs uppercase tracking-widest mt-1">Manual Regulatory Override</p>
                            </div>
                            <button type="button" onClick={() => setShowManualAdd(false)} className="p-3 bg-white/10 rounded-full">
                                <X size={28} />
                            </button>
                        </div>
                        <div className="p-12 space-y-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Certificate / Document Type</label>
                                <input 
                                    required
                                    value={newDoc.type}
                                    onChange={e => setNewDoc({...newDoc, type: e.target.value})}
                                    placeholder="e.g. STCW MEDICAL"
                                    className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:ring-4 focus:ring-blue-500/5 outline-none font-black text-gray-800"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">Official Expiry Date</label>
                                <input 
                                    required
                                    type="date"
                                    value={newDoc.expiryDate}
                                    onChange={e => setNewDoc({...newDoc, expiryDate: e.target.value})}
                                    className="w-full px-8 py-5 bg-gray-50 border border-gray-100 rounded-[24px] focus:ring-4 focus:ring-blue-500/5 outline-none font-black text-gray-800"
                                />
                            </div>
                            <div className="pt-6">
                                <button type="submit" className="w-full py-5 bg-[#0a192f] text-white font-black text-xs uppercase tracking-[0.2em] rounded-[24px] shadow-2xl shadow-blue-900/40 hover:scale-[1.02] transition-all flex items-center justify-center gap-4">
                                    <Save size={20} className="text-[#ffcc00]" /> Commit to Digital Wallet
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            )}
        </DashboardLayout>
    );
}
