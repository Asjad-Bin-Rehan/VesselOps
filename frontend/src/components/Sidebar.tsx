import Link from 'next/link';
import { Home, Users, Ship, FileText, Settings, ShieldAlert, LogOut, Anchor } from 'lucide-react';

const Sidebar = ({ role }: { role: string }) => {
  const menuItems = [
    { name: 'Dashboard', icon: Home, href: '/dashboard' },
    { name: 'Crew Management', icon: Users, href: '/crew', roles: ['Super Admin', 'Crew Manager', 'Crew Agency', 'HR Coordinator'] },
    { name: 'Vessel Fleet', icon: Ship, href: '/vessels', roles: ['Super Admin', 'Fleet Operations', 'Master'] },
    { name: 'Document Wallet', icon: FileText, href: '/documents' },
    { name: 'Compliance & AI', icon: ShieldAlert, href: '/compliance', roles: ['Super Admin', 'Compliance Officer', 'Fleet Operations'] },
    { name: 'Port Clearance', icon: Anchor, href: '/port-clearance', roles: ['Super Admin', 'Port Authority', 'Master'] },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];

  //  const filteredItems = menuItems.filter(item => !item.roles || item.roles.includes(role));
  const filteredItems = menuItems; // Show all items for demo visibility

  return (
    <div className="w-64 bg-[#0a192f] h-screen text-white flex flex-col fixed left-0 top-0">
      <div className="p-6 text-2xl font-bold border-b border-[#233554] text-[#ffcc00] flex items-center gap-2">
        <Ship size={32} />
        <span>MarineOS</span>
      </div>

      <nav className="flex-1 mt-6 px-4">
        {filteredItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#112240] transition-colors mb-2 text-gray-300 hover:text-white"
          >
            <item.icon size={20} />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-[#233554]">
        <button className="flex items-center gap-3 p-3 w-full rounded-lg hover:bg-red-900/20 text-red-400 transition-colors">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
