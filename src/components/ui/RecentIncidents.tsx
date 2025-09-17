import React from 'react';
import { AlertTriangle, CheckCircle, Clock, ExternalLink } from 'lucide-react';
import { StatusIndicator } from './StatusIndicator';

const incidents = [
  {
    id: 'INC-001',
    title: 'API Gateway Timeout',
    website: 'api.myapp.com',
    status: 'resolved',
    severity: 'high',
    duration: '12m',
    resolvedBy: 'AI Playbook',
    timestamp: '2 hours ago'
  },
  {
    id: 'INC-002',
    title: 'Database Connection Pool Exhausted',
    website: 'app.myapp.com',
    status: 'investigating',
    severity: 'medium',
    duration: '5m',
    resolvedBy: null,
    timestamp: '23 minutes ago'
  },
  {
    id: 'INC-003',
    title: 'CDN Cache Miss Rate High',
    website: 'cdn.myapp.com',
    status: 'resolved',
    severity: 'low',
    duration: '8m',
    resolvedBy: 'Manual',
    timestamp: '1 day ago'
  }
];

export const RecentIncidents: React.FC = () => {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-dark-textSecondary" />
          <h2 className="text-xl font-semibold text-dark-textPrimary">Recent Incidents</h2>
        </div>
        <button className="text-sm text-primary hover:underline flex items-center gap-1">
          View all <ExternalLink className="w-3 h-3" />
        </button>
      </div>
      
      <div className="space-y-4">
        {incidents.map((incident) => (
          <div key={incident.id} className="p-4 border border-dark-border rounded-lg hover:bg-dark-surfaceHover transition-colors">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                {incident.status === 'resolved' ? (
                  <CheckCircle className="w-4 h-4 text-success" />
                ) : (
                  <Clock className="w-4 h-4 text-warning animate-pulse" />
                )}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-dark-textPrimary truncate">{incident.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    incident.severity === 'high' ? 'bg-danger/20 text-danger' :
                    incident.severity === 'medium' ? 'bg-warning/20 text-warning' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {incident.severity}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-xs text-dark-textSecondary mb-2">
                  <span>{incident.website}</span>
                  <span>Duration: {incident.duration}</span>
                  <span>{incident.timestamp}</span>
                </div>
                
                {incident.resolvedBy && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-dark-textSecondary">Resolved by:</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      incident.resolvedBy === 'AI Playbook' 
                        ? 'bg-accent/20 text-accent' 
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {incident.resolvedBy}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};