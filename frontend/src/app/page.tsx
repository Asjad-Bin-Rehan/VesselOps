import Link from 'next/link';
import { Ship, ShieldCheck, Users, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0a192f] text-white flex flex-col">
      {/* Hero Section */}
      <nav className="p-8 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-2 text-[#ffcc00] font-bold text-2xl">
          <Ship size={32} />
          <span>MarineOS</span>
        </div>
        <Link href="/login" className="px-6 py-2 border border-white/20 rounded-full hover:bg-white/10 transition-all font-medium">
          Sign In
        </Link>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-center p-8 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
          Next-Gen Maritime <span className="text-[#ffcc00]">Compliance</span>
        </h1>
        <p className="text-xl text-gray-400 mb-10 max-w-2xl">
          Streamline crew management, vessel tracking, and maritime certification compliance with our premium digital ecosystem.
        </p>

        <div className="flex flex-col md:flex-row gap-4 mb-20">
          <Link href="/register" className="px-8 py-4 bg-[#ffcc00] text-[#0a192f] rounded-full font-bold text-lg hover:bg-white transition-all flex items-center gap-2 group">
            Get Started <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <button className="px-8 py-4 bg-white/5 rounded-full font-bold text-lg border border-white/10 hover:bg-white/10 transition-all">
            Watch Technical Demo
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left">
            <div className="bg-blue-500/20 p-3 rounded-xl w-fit mb-4">
              <ShieldCheck className="text-blue-400" />
            </div>
            <h3 className="font-bold text-xl mb-2">Auto-Compliance</h3>
            <p className="text-gray-400 text-sm">Smart validation for STCW and vessel-specific certifications.</p>
          </div>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left">
            <div className="bg-green-500/20 p-3 rounded-xl w-fit mb-4">
              <Users className="text-green-400" />
            </div>
            <h3 className="font-bold text-xl mb-2">Crew Planning</h3>
            <p className="text-gray-400 text-sm">Automated rotation planning and crew wallet synchronization.</p>
          </div>
          <div className="p-6 bg-white/5 rounded-2xl border border-white/5 text-left">
            <div className="bg-amber-500/20 p-3 rounded-xl w-fit mb-4">
              <Ship className="text-amber-400" />
            </div>
            <h3 className="font-bold text-xl mb-2">Fleet Visibility</h3>
            <p className="text-gray-400 text-sm">Real-time status updates and vessel specification tracking.</p>
          </div>
        </div>
      </main>

      <footer className="p-8 border-top border-white/5 text-gray-500 text-sm text-center">
        © 2026 MarineOS Clone • Built for Advanced Maritime Management
      </footer>
    </div>
  );
}
