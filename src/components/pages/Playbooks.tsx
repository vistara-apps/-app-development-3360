import React, { useState } from 'react';
import { Zap, Plus, Play, Edit, Trash2, Clock, CheckCircle, AlertTriangle } from 'lucide-react';

export const Playbooks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'active' | 'templates'>('all');

  const playbooks = [
    {
      id: 'pb-001',
      name: 'Auto-Scale on High CPU',
      description: 'Automatically scale up instances when CPU usage exceeds 80% for 5 minutes',
      trigger: 'cpu_usage > 80% for 5min',
      enabled: true,
      lastRun: '2 hours ago',
      successRate: '98%',
      executions: 24,
      actions: [
        'Scale up EC2 instances by 2',
        'Send Slack notification to #devops',
        'Update incident status'
      ],
      category: 'Performance'
    },
    {
      id: 'pb-002',
      name: 'Database Connection Recovery',
      description: 'Restart application servers when database connections are exhausted',
      trigger: 'db_connections_active >= 95%',
      enabled: true,
      lastRun: '1 day ago',
      successRate: '95%',
      executions: 12,
      actions: [
        'Restart application servers',
        'Clear connection pool',
        'Send PagerDuty alert',
        'Log incident details'
      ],
      category: 'Database'
    },
    {
      id: 'pb-003',
      name: 'SSL Certificate Renewal',
      description: 'Automatically renew SSL certificates before expiration',
      trigger: 'ssl_expires_in <= 30days',
      enabled: false,
      lastRun: 'Never',
      successRate: 'N/A',
      executions: 0,
      actions: [
        'Generate new SSL certificate',
        'Update load balancer config',
        'Verify certificate installation',
        'Send confirmation email'
      ],
      category: 'Security'
    },
    {
      id: 'pb-004',
      name: 'CDN Cache Optimization',
      description: 'Optimize CDN cache when miss rate is high',
      trigger: 'cdn_miss_rate > 40%',
      enabled: true,
      lastRun: '3 hours ago',
      successRate: '100%',
      executions: 8,
      actions: [
        'Warm up popular content',
        'Adjust cache TTL settings',
        'Monitor cache performance',
        'Send optimization report'
      ],
      category: 'Performance'
    }
  ];

  const templates = [
    {
      id: 'tpl-001',
      name: 'HTTP Endpoint Down',
      description: 'Standard response for when HTTP endpoints become unavailable',
      category: 'Monitoring'
    },
    {
      id: 'tpl-002',
      name: 'Memory Leak Detection',
      description: 'Automated memory cleanup and service restart procedures',
      category: 'Performance'
    },
    {
      id: 'tpl-003',
      name: 'Security Incident Response',
      description: 'Immediate lockdown and investigation procedures',
      category: 'Security'
    }
  ];

  const filteredPlaybooks = playbooks.filter(playbook => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return playbook.enabled;
    return false;
  });

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Performance':
        return 'bg-primary/20 text-primary';
      case 'Database':
        return 'bg-success/20 text-success';
      case 'Security':
        return 'bg-danger/20 text-danger';
      case 'Monitoring':
        return 'bg-warning/20 text-warning';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Playbooks</h1>
          <p className="text-dark-textSecondary mt-1">Automated incident response and remediation workflows</p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Play className="w-4 h-4" />
            Test Playbook
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Create Playbook
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-accent" />
            <div>
              <p className="text-sm text-dark-textSecondary">Active Playbooks</p>
              <p className="text-2xl font-bold text-dark-textPrimary">12</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <Play className="w-8 h-8 text-primary" />
            <div>
              <p className="text-sm text-dark-textSecondary">Executions Today</p>
              <p className="text-2xl font-bold text-dark-textPrimary">47</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-dark-textSecondary">Success Rate</p>
              <p className="text-2xl font-bold text-dark-textPrimary">97.2%</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-dark-textSecondary">Avg Runtime</p>
              <p className="text-2xl font-bold text-dark-textPrimary">2.3s</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 bg-dark-surface border border-dark-border rounded-lg p-1 w-fit">
        <button
          onClick={() => setActiveTab('all')}
          className={`px-4 py-2 text-sm rounded transition-colors ${
            activeTab === 'all' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
          }`}
        >
          All Playbooks
        </button>
        <button
          onClick={() => setActiveTab('active')}
          className={`px-4 py-2 text-sm rounded transition-colors ${
            activeTab === 'active' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
          }`}
        >
          Active
        </button>
        <button
          onClick={() => setActiveTab('templates')}
          className={`px-4 py-2 text-sm rounded transition-colors ${
            activeTab === 'templates' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
          }`}
        >
          Templates
        </button>
      </div>

      {/* Content */}
      {activeTab === 'templates' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map((template) => (
            <div key={template.id} className="card p-6 hover:bg-dark-surfaceHover transition-colors cursor-pointer">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-dark-textPrimary mb-2">{template.name}</h3>
                  <p className="text-sm text-dark-textSecondary mb-3">{template.description}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(template.category)}`}>
                    {template.category}
                  </span>
                </div>
              </div>
              
              <button className="w-full btn-primary mt-4">
                Use Template
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPlaybooks.map((playbook) => (
            <div key={playbook.id} className="card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className={`p-2 rounded-lg ${playbook.enabled ? 'bg-success/10 text-success' : 'bg-gray-500/10 text-gray-500'}`}>
                    <Zap className="w-5 h-5" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-dark-textPrimary">{playbook.name}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(playbook.category)}`}>
                        {playbook.category}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        playbook.enabled ? 'bg-success/20 text-success' : 'bg-gray-500/20 text-gray-500'
                      }`}>
                        {playbook.enabled ? 'Active' : 'Disabled'}
                      </span>
                    </div>
                    
                    <p className="text-dark-textSecondary mb-3">{playbook.description}</p>
                    
                    <div className="bg-dark-bg border border-dark-border rounded-lg p-3 mb-4">
                      <p className="text-xs text-dark-textSecondary mb-1">Trigger Condition:</p>
                      <code className="text-sm text-accent font-mono">{playbook.trigger}</code>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-4 text-sm text-dark-textSecondary mb-4">
                      <span>Last run: {playbook.lastRun}</span>
                      <span>Success rate: {playbook.successRate}</span>
                      <span>Executions: {playbook.executions}</span>
                    </div>
                    
                    <div>
                      <p className="text-sm font-medium text-dark-textPrimary mb-2">Actions:</p>
                      <ul className="text-sm text-dark-textSecondary space-y-1">
                        {playbook.actions.map((action, index) => (
                          <li key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0"></div>
                            {action}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-dark-surfaceHover rounded-lg transition-colors">
                    <Play className="w-4 h-4 text-dark-textSecondary" />
                  </button>
                  <button className="p-2 hover:bg-dark-surfaceHover rounded-lg transition-colors">
                    <Edit className="w-4 h-4 text-dark-textSecondary" />
                  </button>
                  <button className="p-2 hover:bg-dark-surfaceHover rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4 text-dark-textSecondary" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};