import React, { useState } from 'react';
import { Settings as SettingsIcon, Bell, Zap, Globe, Shield, CreditCard, Users } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'general' | 'integrations' | 'notifications' | 'billing'>('general');

  const integrations = [
    {
      name: 'Slack',
      description: 'Send alerts and notifications to your Slack workspace',
      connected: true,
      icon: '💬'
    },
    {
      name: 'PagerDuty',
      description: 'Trigger incidents and manage escalations',
      connected: true,
      icon: '📟'
    },
    {
      name: 'Datadog',
      description: 'Import metrics and logs for enhanced monitoring',
      connected: false,
      icon: '📊'
    },
    {
      name: 'GitHub',
      description: 'Automate deployments and rollback procedures',
      connected: true,
      icon: '🔧'
    },
    {
      name: 'AWS',
      description: 'Manage AWS resources and auto-scaling',
      connected: false,
      icon: '☁️'
    }
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Organization Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                    Organization Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Acme Corp"
                    className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                    Time Zone
                  </label>
                  <select className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary">
                    <option>UTC</option>
                    <option>America/New_York</option>
                    <option>Europe/London</option>
                    <option>Asia/Tokyo</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-dark-textPrimary mb-2">
                    Default Check Interval
                  </label>
                  <select className="w-full bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary">
                    <option>30 seconds</option>
                    <option>1 minute</option>
                    <option>5 minutes</option>
                    <option>15 minutes</option>
                  </select>
                </div>
              </div>
              
              <button className="btn-primary mt-6">Save Changes</button>
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">AI Configuration</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-dark-textPrimary">Auto-Remediation</h4>
                    <p className="text-sm text-dark-textSecondary">Allow AI to automatically execute remediation playbooks</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-medium text-dark-textPrimary">Confidence Threshold</h4>
                    <p className="text-sm text-dark-textSecondary">Minimum confidence required for auto-remediation</p>
                  </div>
                  <select className="bg-dark-bg border border-dark-border rounded-md px-3 py-2 text-dark-textPrimary focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary">
                    <option>70%</option>
                    <option>80%</option>
                    <option>90%</option>
                    <option>95%</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        );

      case 'integrations':
        return (
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Connected Services</h3>
              <div className="space-y-4">
                {integrations.map((integration, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-dark-border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl">{integration.icon}</div>
                      <div>
                        <h4 className="text-sm font-medium text-dark-textPrimary">{integration.name}</h4>
                        <p className="text-sm text-dark-textSecondary">{integration.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        integration.connected 
                          ? 'bg-success/20 text-success' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {integration.connected ? 'Connected' : 'Not Connected'}
                      </span>
                      
                      <button className={`text-sm px-3 py-1 rounded transition-colors ${
                        integration.connected
                          ? 'text-danger hover:bg-danger/10 border border-danger/20'
                          : 'btn-primary'
                      }`}>
                        {integration.connected ? 'Disconnect' : 'Connect'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Notification Preferences</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-dark-textPrimary mb-3">Incident Alerts</h4>
                  <div className="space-y-2">
                    {['High Severity', 'Medium Severity', 'Low Severity'].map((severity) => (
                      <div key={severity} className="flex items-center justify-between">
                        <span className="text-sm text-dark-textSecondary">{severity}</span>
                        <div className="flex items-center gap-4">
                          <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" defaultChecked className="rounded" />
                            Email
                          </label>
                          <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" defaultChecked className="rounded" />
                            Slack
                          </label>
                          <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="rounded" />
                            SMS
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-dark-textPrimary mb-3">AI Recommendations</h4>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-dark-textSecondary">Weekly summary reports</span>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'billing':
        return (
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Current Plan</h3>
              <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <div>
                  <h4 className="text-lg font-semibold text-dark-textPrimary">Pro Plan</h4>
                  <p className="text-sm text-dark-textSecondary">100 monitors, AI remediation, 24/7 support</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-dark-textPrimary">$99<span className="text-sm font-normal">/month</span></p>
                  <button className="text-sm text-primary hover:underline">Change Plan</button>
                </div>
              </div>
            </div>
            
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-dark-textPrimary mb-4">Usage This Month</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="text-center p-4 border border-dark-border rounded-lg">
                  <p className="text-2xl font-bold text-dark-textPrimary">24</p>
                  <p className="text-sm text-dark-textSecondary">Active Monitors</p>
                  <p className="text-xs text-success">76 remaining</p>
                </div>
                <div className="text-center p-4 border border-dark-border rounded-lg">
                  <p className="text-2xl font-bold text-dark-textPrimary">147</p>
                  <p className="text-sm text-dark-textSecondary">AI Remediations</p>
                  <p className="text-xs text-success">Unlimited</p>
                </div>
                <div className="text-center p-4 border border-dark-border rounded-lg">
                  <p className="text-2xl font-bold text-dark-textPrimary">2.3TB</p>
                  <p className="text-sm text-dark-textSecondary">Data Processed</p>
                  <p className="text-xs text-success">Unlimited</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const tabs = [
    { id: 'general' as const, label: 'General', icon: SettingsIcon },
    { id: 'integrations' as const, label: 'Integrations', icon: Zap },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
    { id: 'billing' as const, label: 'Billing', icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark-textPrimary">Settings</h1>
        <p className="text-dark-textSecondary mt-1">Configure your UptimeGuardian Pro workspace</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar */}
        <div className="lg:w-64 flex-shrink-0">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-dark-textSecondary hover:bg-dark-surfaceHover hover:text-dark-textPrimary'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};