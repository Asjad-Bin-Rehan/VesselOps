import { Bell, User, Search } from 'lucide-react';

const Header = ({ title, userName }: { title: string, userName: string }) => {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <h1 className="text-xl font-semibold text-gray-800">{title}</h1>
      
      <div className="flex items-center gap-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search vessels or crew..." 
            className="pl-10 pr-4 py-2 bg-gray-100 border-none rounded-full text-sm focus:ring-2 focus:ring-[#0a192f] w-64"
          />
        </div>
        
        <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 text-gray-700 font-medium">
          <div className="w-8 h-8 bg-[#0a192f] rounded-full flex items-center justify-center text-white text-xs uppercase">
            {userName.substring(0, 2)}
          </div>
          <span>{userName}</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
