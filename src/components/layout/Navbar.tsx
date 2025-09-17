import React from 'react';
import { Bell, Search, Settings, User, Menu } from 'lucide-react';

interface NavbarProps {
  onToggleSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onToggleSidebar }) => {
  return (
    <nav className="bg-dark-surface border-b border-dark-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-dark-surfaceHover rounded-md transition-colors"
          >
            <Menu className="w-5 h-5 text-dark-textSecondary" />
          </button>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-dark-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search websites, incidents..."
              className="bg-dark-bg border border-dark-border rounded-md pl-10 pr-4 py-2 w-80 text-sm text-dark-textPrimary placeholder-dark-textSecondary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 hover:bg-dark-surfaceHover rounded-md transition-colors">
            <Bell className="w-5 h-5 text-dark-textSecondary" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full"></span>
          </button>
          
          <button className="p-2 hover:bg-dark-surfaceHover rounded-md transition-colors">
            <Settings className="w-5 h-5 text-dark-textSecondary" />
          </button>
          
          <div className="flex items-center gap-2 pl-2">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <User className="w-4 h-4 text-white" />
            </div>
            <span className="text-sm text-dark-textPrimary font-medium">Admin</span>
          </div>
        </div>
      </div>
    </nav>
  );
};