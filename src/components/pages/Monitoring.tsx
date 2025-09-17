import React, { useState } from 'react';
import { Monitor, Plus, Play, Pause, Settings, Globe, BarChart3, Clock } from 'lucide-react';
import { StatusIndicator } from '../ui/StatusIndicator';

export const Monitoring: React.FC = () => {
  const [view, setView] = useState<'list' | 'grid'>('list');

  const monitors = [
    {
      id: '1',
      name: 'Main API Endpoint',
      url: 'https://api.myapp.com/health',
      type: 'HTTP',
      status: 'online',
      uptime: '99.99%',
      responseTime: '89ms',
      lastCheck: '30s ago',
      interval: '1m',
      locations: ['US-East', 'EU-West', 'Asia-Pacific'],
      enabled: true
    },
    {
      id: '2',
      name: 'Web Application',
      url: 'https://app.myapp.com',
      type: 'HTTP',
      status: 'online',
      uptime: '99.97%',
      responseTime: '124ms',
      lastCheck: '1m ago',
      interval: '2m',
      locations: ['US-East', 'EU-West'],
      enabled: true
    },
    {
      id: '3',
      name: 'Admin Dashboard',
      url: 'https://admin.myapp.com',
      type: 'HTTP',
      status: 'degraded',
      uptime: '99.85%',
      responseTime: '267ms',
      lastCheck: '45s ago',
      interval: '5m',
      locations: ['US-East'],
      enabled: true
    },
    {
      id: '4',
      name: 'Database Connection',
      url: 'postgresql://db.myapp.com:5432',
      type: 'TCP',
      status: 'online',
      uptime: '100%',
      responseTime: '12ms',
      lastCheck: '2m ago',
      interval: '5m',
      locations: ['US-East'],
      enabled: false
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Monitoring</h1>
          <p className="text-dark-textSecondary mt-1">Manage your website monitors and synthetic checks</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 bg-dark-surface border border-dark-border rounded-lg p-1">
            <button
              onClick={() => setView('list')}
              className={`px-3 py-2 text-sm rounded transition-colors ${
                view === 'list' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
              }`}
            >
              List
            </button>
            <button
              onClick={() => setView('grid')}
              className={`px-3 py-2 text-sm rounded transition-colors ${
                view === 'grid' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
              }`}
            >
              Grid
            </button>
          </div>
          
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Monitor
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 text-success rounded-lg flex items-center justify-center">
              <Monitor className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-dark-textSecondary">Active Monitors</p>
              <p className="text-xl font-semibold text-dark-textPrimary">24</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-dark-textSecondary">Avg Uptime</p>
              <p className="text-xl font-semibold text-dark-textPrimary">99.97%</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 text-accent rounded-lg flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-dark-textSecondary">Avg Response</p>
              <p className="text-xl font-semibold text-dark-textPrimary">127ms</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-warning/10 text-warning rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-dark-textSecondary">Locations</p>
              <p className="text-xl font-semibold text-dark-textPrimary">8</p>
            </div>
          </div>
        </div>
      </div>

      {/* Monitors List */}
      <div className="card">
        <div className="p-6 border-b border-dark-border">
          <h2 className="text-lg font-semibold text-dark-textPrimary">Your Monitors</h2>
        </div>
        
        <div className="divide-y divide-dark-border">
          {monitors.map((monitor) => (
            <div key={monitor.id} className="p-6 hover:bg-dark-surfaceHover transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex items-center gap-3">
                    <button
                      className={`p-2 rounded-lg transition-colors ${
                        monitor.enabled 
                          ? 'bg-success/10 text-success hover:bg-success/20' 
                          : 'bg-gray-500/10 text-gray-500 hover:bg-gray-500/20'
                      }`}
                    >
                      {monitor.enabled ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    </button>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium text-dark-textPrimary">{monitor.name}</h3>
                        <StatusIndicator status={monitor.status as any} />
                        <span className="text-xs px-2 py-1 bg-dark-border text-dark-textSecondary rounded">
                          {monitor.type}
                        </span>
                      </div>
                      <p className="text-xs text-dark-textSecondary">{monitor.url}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-6 text-sm">
                  <div className="text-center">
                    <p className="text-dark-textSecondary text-xs">Uptime</p>
                    <p className="text-dark-textPrimary font-medium">{monitor.uptime}</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-dark-textSecondary text-xs">Response</p>
                    <p className="text-dark-textPrimary font-medium">{monitor.responseTime}</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-dark-textSecondary text-xs">Interval</p>
                    <p className="text-dark-textPrimary font-medium">{monitor.interval}</p>
                  </div>
                  
                  <div className="text-center">
                    <p className="text-dark-textSecondary text-xs">Locations</p>
                    <p className="text-dark-textPrimary font-medium">{monitor.locations.length}</p>
                  </div>
                  
                  <button className="p-2 hover:bg-dark-border rounded-lg transition-colors">
                    <Settings className="w-4 h-4 text-dark-textSecondary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};