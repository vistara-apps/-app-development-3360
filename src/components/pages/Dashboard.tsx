import React from 'react';
import { DashboardCard } from '../ui/DashboardCard';
import { StatusIndicator } from '../ui/StatusIndicator';
import { UptimeChart } from '../ui/UptimeChart';
import { RecentIncidents } from '../ui/RecentIncidents';
import { QuickActions } from '../ui/QuickActions';
import { Monitor, Clock, AlertTriangle, TrendingUp, Globe, Zap } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const metrics = [
    {
      title: 'Overall Uptime',
      value: '99.97%',
      change: '+0.12%',
      trend: 'up' as const,
      icon: TrendingUp,
      color: 'success'
    },
    {
      title: 'Active Monitors',
      value: '24',
      change: '+3',
      trend: 'up' as const,
      icon: Monitor,
      color: 'primary'
    },
    {
      title: 'Avg Response Time',
      value: '127ms',
      change: '-23ms',
      trend: 'down' as const,
      icon: Clock,
      color: 'accent'
    },
    {
      title: 'Active Incidents',
      value: '2',
      change: '+1',
      trend: 'up' as const,
      icon: AlertTriangle,
      color: 'warning'
    },
  ];

  const websites = [
    { name: 'api.myapp.com', status: 'online' as const, uptime: '99.99%', responseTime: '89ms' },
    { name: 'app.myapp.com', status: 'online' as const, uptime: '99.97%', responseTime: '124ms' },
    { name: 'admin.myapp.com', status: 'degraded' as const, uptime: '99.85%', responseTime: '267ms' },
    { name: 'docs.myapp.com', status: 'online' as const, uptime: '100%', responseTime: '76ms' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Dashboard</h1>
          <p className="text-dark-textSecondary mt-1">Monitor your services and AI-powered incident response</p>
        </div>
        <QuickActions />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <DashboardCard key={index} {...metric} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Uptime Chart */}
        <div className="lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-textPrimary">Uptime Overview</h2>
              <div className="flex items-center gap-2">
                <button className="text-sm text-dark-textSecondary hover:text-dark-textPrimary px-3 py-1 rounded border border-dark-border hover:bg-dark-surfaceHover transition-colors">
                  24h
                </button>
                <button className="text-sm bg-primary text-white px-3 py-1 rounded">
                  7d
                </button>
                <button className="text-sm text-dark-textSecondary hover:text-dark-textPrimary px-3 py-1 rounded border border-dark-border hover:bg-dark-surfaceHover transition-colors">
                  30d
                </button>
              </div>
            </div>
            <UptimeChart />
          </div>
        </div>

        {/* Website Status */}
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <Globe className="w-5 h-5 text-dark-textSecondary" />
            <h2 className="text-xl font-semibold text-dark-textPrimary">Website Status</h2>
          </div>
          <div className="space-y-4">
            {websites.map((website, index) => (
              <div key={index} className="flex items-center justify-between p-3 border border-dark-border rounded-lg hover:bg-dark-surfaceHover transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-medium text-dark-textPrimary">{website.name}</h3>
                    <StatusIndicator status={website.status} />
                  </div>
                  <div className="flex items-center gap-4 text-xs text-dark-textSecondary">
                    <span>Uptime: {website.uptime}</span>
                    <span>Response: {website.responseTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentIncidents />
        
        <div className="card p-6">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="w-5 h-5 text-dark-textSecondary" />
            <h2 className="text-xl font-semibold text-dark-textPrimary">AI Recommendations</h2>
          </div>
          <div className="space-y-4">
            <div className="p-4 border border-amber-500/20 bg-amber-500/5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-warning rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-sm font-medium text-dark-textPrimary mb-1">Performance Optimization</h3>
                  <p className="text-xs text-dark-textSecondary mb-2">admin.myapp.com response time increased by 45% in the last hour</p>
                  <button className="text-xs text-warning hover:underline">Create auto-scaling playbook →</button>
                </div>
              </div>
            </div>
            
            <div className="p-4 border border-blue-500/20 bg-blue-500/5 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <h3 className="text-sm font-medium text-dark-textPrimary mb-1">Proactive Monitoring</h3>
                  <p className="text-xs text-dark-textSecondary mb-2">Consider adding synthetic checks for critical user flows</p>
                  <button className="text-xs text-primary hover:underline">Setup synthetic monitoring →</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};