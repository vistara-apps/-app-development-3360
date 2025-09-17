import React, { useState } from 'react';
import { AlertTriangle, Clock, CheckCircle, XCircle, Brain, ExternalLink, Filter } from 'lucide-react';
import { StatusIndicator } from '../ui/StatusIndicator';

export const Incidents: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'open' | 'resolved'>('all');

  const incidents = [
    {
      id: 'INC-2024-001',
      title: 'API Gateway experiencing high latency',
      description: 'Multiple endpoints showing response times above 2000ms. Database connection pool may be exhausted.',
      status: 'investigating',
      severity: 'high',
      affected: ['api.myapp.com', 'app.myapp.com'],
      startTime: '2024-01-15T14:30:00Z',
      duration: '25m',
      assignee: 'AI Engine',
      aiDiagnosis: {
        rootCause: 'Database connection pool exhaustion due to long-running queries',
        confidence: 92,
        suggestedActions: [
          'Increase connection pool size',
          'Optimize slow queries',
          'Enable connection pooling timeout'
        ]
      },
      timeline: [
        { time: '14:30', event: 'Incident detected by synthetic monitoring', type: 'alert' },
        { time: '14:31', event: 'AI diagnosis started', type: 'system' },
        { time: '14:33', event: 'Root cause identified: Database connection pool exhaustion', type: 'diagnosis' },
        { time: '14:35', event: 'Auto-remediation playbook triggered', type: 'action' }
      ]
    },
    {
      id: 'INC-2024-002',
      title: 'CDN cache miss rate spike',
      description: 'Cache miss rate increased from 5% to 45% causing increased origin server load.',
      status: 'resolved',
      severity: 'medium',
      affected: ['cdn.myapp.com'],
      startTime: '2024-01-15T10:15:00Z',
      endTime: '2024-01-15T10:28:00Z',
      duration: '13m',
      assignee: 'Auto-resolved',
      resolvedBy: 'AI Playbook: CDN Cache Optimization',
      aiDiagnosis: {
        rootCause: 'CDN cache invalidation triggered by deployment',
        confidence: 98,
        suggestedActions: [
          'Implement gradual cache warming',
          'Add cache-control headers',
          'Configure CDN purge strategy'
        ]
      }
    },
    {
      id: 'INC-2024-003',
      title: 'SSL certificate expiring soon',
      description: 'SSL certificate for admin.myapp.com expires in 7 days.',
      status: 'open',
      severity: 'low',
      affected: ['admin.myapp.com'],
      startTime: '2024-01-15T09:00:00Z',
      duration: '6h',
      assignee: 'DevOps Team',
      aiDiagnosis: {
        rootCause: 'SSL certificate approaching expiration date',
        confidence: 100,
        suggestedActions: [
          'Renew SSL certificate',
          'Enable auto-renewal',
          'Set up expiration monitoring'
        ]
      }
    }
  ];

  const filteredIncidents = incidents.filter(incident => {
    if (filter === 'all') return true;
    if (filter === 'open') return incident.status !== 'resolved';
    if (filter === 'resolved') return incident.status === 'resolved';
    return true;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'resolved':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'investigating':
        return <Clock className="w-4 h-4 text-warning animate-pulse" />;
      case 'open':
        return <AlertTriangle className="w-4 h-4 text-danger" />;
      default:
        return <XCircle className="w-4 h-4 text-dark-textSecondary" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-danger/20 text-danger border-danger/30';
      case 'medium':
        return 'bg-warning/20 text-warning border-warning/30';
      case 'low':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-dark-textPrimary">Incidents</h1>
          <p className="text-dark-textSecondary mt-1">AI-powered incident detection and automated resolution</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-dark-surface border border-dark-border rounded-lg p-1">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-2 text-sm rounded transition-colors ${
                filter === 'all' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('open')}
              className={`px-3 py-2 text-sm rounded transition-colors ${
                filter === 'open' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
              }`}
            >
              Open
            </button>
            <button
              onClick={() => setFilter('resolved')}
              className={`px-3 py-2 text-sm rounded transition-colors ${
                filter === 'resolved' ? 'bg-primary text-white' : 'text-dark-textSecondary hover:text-dark-textPrimary'
              }`}
            >
              Resolved
            </button>
          </div>
        </div>
      </div>

      {/* Incident Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-8 h-8 text-danger" />
            <div>
              <p className="text-sm text-dark-textSecondary">Open Incidents</p>
              <p className="text-2xl font-bold text-dark-textPrimary">2</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <Brain className="w-8 h-8 text-accent" />
            <div>
              <p className="text-sm text-dark-textSecondary">AI Resolved</p>
              <p className="text-2xl font-bold text-dark-textPrimary">147</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-8 h-8 text-warning" />
            <div>
              <p className="text-sm text-dark-textSecondary">Avg MTTR</p>
              <p className="text-2xl font-bold text-dark-textPrimary">8m</p>
            </div>
          </div>
        </div>
        
        <div className="card p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-success" />
            <div>
              <p className="text-sm text-dark-textSecondary">This Month</p>
              <p className="text-2xl font-bold text-dark-textPrimary">23</p>
            </div>
          </div>
        </div>
      </div>

      {/* Incidents List */}
      <div className="space-y-4">
        {filteredIncidents.map((incident) => (
          <div key={incident.id} className="card p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-4 flex-1">
                <div className="flex-shrink-0 mt-1">
                  {getStatusIcon(incident.status)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-dark-textPrimary">{incident.title}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(incident.severity)}`}>
                      {incident.severity.toUpperCase()}
                    </span>
                    <span className="text-xs text-dark-textSecondary">#{incident.id}</span>
                  </div>
                  
                  <p className="text-dark-textSecondary mb-3">{incident.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-sm text-dark-textSecondary">
                    <span>Duration: {incident.duration}</span>
                    <span>Assignee: {incident.assignee}</span>
                    <span>Affected: {incident.affected.join(', ')}</span>
                  </div>
                </div>
              </div>
              
              <button className="flex items-center gap-1 text-sm text-primary hover:underline">
                View Details <ExternalLink className="w-3 h-3" />
              </button>
            </div>
            
            {incident.aiDiagnosis && (
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-3">
                  <Brain className="w-5 h-5 text-accent" />
                  <h4 className="font-semibold text-dark-textPrimary">AI Diagnosis</h4>
                  <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">
                    {incident.aiDiagnosis.confidence}% confidence
                  </span>
                </div>
                
                <p className="text-sm text-dark-textSecondary mb-3">
                  <strong>Root Cause:</strong> {incident.aiDiagnosis.rootCause}
                </p>
                
                <div>
                  <p className="text-sm font-medium text-dark-textPrimary mb-2">Suggested Actions:</p>
                  <ul className="text-sm text-dark-textSecondary space-y-1">
                    {incident.aiDiagnosis.suggestedActions.map((action, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
            
            {incident.timeline && (
              <div className="border-t border-dark-border pt-4">
                <h4 className="font-semibold text-dark-textPrimary mb-3">Timeline</h4>
                <div className="space-y-2">
                  {incident.timeline.map((event, index) => (
                    <div key={index} className="flex items-center gap-3 text-sm">
                      <span className="text-dark-textSecondary font-mono w-12">{event.time}</span>
                      <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        event.type === 'alert' ? 'bg-danger' :
                        event.type === 'diagnosis' ? 'bg-accent' :
                        event.type === 'action' ? 'bg-primary' :
                        'bg-dark-textSecondary'
                      }`}></div>
                      <span className="text-dark-textSecondary">{event.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};