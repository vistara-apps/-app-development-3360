import React from 'react';
import { clsx } from 'clsx';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'degraded' | 'maintenance';
  size?: 'sm' | 'md';
}

const statusConfig = {
  online: { label: 'Online', class: 'status-online' },
  offline: { label: 'Offline', class: 'status-offline' },
  degraded: { label: 'Degraded', class: 'status-degraded' },
  maintenance: { label: 'Maintenance', class: 'status-maintenance' },
};

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, size = 'sm' }) => {
  const config = statusConfig[status];
  
  return (
    <span className={clsx(config.class, {
      'text-xs px-2 py-1': size === 'sm',
      'text-sm px-3 py-1': size === 'md'
    })}>
      {config.label}
    </span>
  );
};