import React from 'react';
import { Plus, Zap, Monitor, AlertTriangle } from 'lucide-react';

export const QuickActions: React.FC = () => {
  return (
    <div className="flex flex-wrap gap-2">
      <button className="btn-primary flex items-center gap-2 text-sm">
        <Plus className="w-4 h-4" />
        Add Monitor
      </button>
      <button className="btn-secondary flex items-center gap-2 text-sm">
        <Zap className="w-4 h-4" />
        Create Playbook
      </button>
      <button className="btn-secondary flex items-center gap-2 text-sm">
        <AlertTriangle className="w-4 h-4" />
        View Incidents
      </button>
    </div>
  );
};