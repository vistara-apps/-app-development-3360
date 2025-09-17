import React from 'react';
import { 
  BarChart3, 
  Monitor, 
  AlertTriangle, 
  Zap, 
  Settings,
  Shield
} from 'lucide-react';
import { PageType } from '../../App';

interface SidebarProps {
  collapsed: boolean;
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
}

const menuItems = [
  { id: 'dashboard' as PageType, label: 'Dashboard', icon: BarChart3 },
  { id: 'monitoring' as PageType, label: 'Monitoring', icon: Monitor },
  { id: 'incidents' as PageType, label: 'Incidents', icon: AlertTriangle },
  { id: 'playbooks' as PageType, label: 'Playbooks', icon: Zap },
  { id: 'settings' as PageType, label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ collapsed, currentPage, onPageChange }) => {
  return (
    <div className={`fixed left-0 top-0 h-full bg-dark-surface border-r border-dark-border transition-all duration-200 z-50 ${
      collapsed ? 'w-16' : 'w-64'
    }`}>
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          {!collapsed && (
            <div>
              <h1 className="text-lg font-bold text-dark-textPrimary">UptimeGuardian</h1>
              <p className="text-xs text-dark-textSecondary">Pro</p>
            </div>
          )}
        </div>
      </div>

      <nav className="px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg mb-1 transition-all duration-200 ${
                isActive 
                  ? 'bg-primary text-white' 
                  : 'text-dark-textSecondary hover:bg-dark-surfaceHover hover:text-dark-textPrimary'
              }`}
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
            </button>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-dark-textPrimary mb-1">Upgrade to Pro</h3>
            <p className="text-xs text-dark-textSecondary mb-3">Unlock AI-powered remediation</p>
            <button className="w-full btn-primary text-xs py-2">
              Upgrade Now
            </button>
          </div>
        </div>
      )}
    </div>
  );
};