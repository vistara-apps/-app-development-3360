import React from 'react';
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react';
import { clsx } from 'clsx';

interface DashboardCardProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: LucideIcon;
  color: 'primary' | 'success' | 'warning' | 'danger' | 'accent';
}

const colorClasses = {
  primary: 'text-primary bg-primary/10',
  success: 'text-success bg-success/10',
  warning: 'text-warning bg-warning/10',
  danger: 'text-danger bg-danger/10',
  accent: 'text-accent bg-accent/10',
};

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  change,
  trend,
  icon: Icon,
  color
}) => {
  return (
    <div className="card p-6 hover:bg-dark-surfaceHover transition-colors">
      <div className="flex items-center justify-between mb-4">
        <div className={clsx('p-2 rounded-lg', colorClasses[color])}>
          <Icon className="w-5 h-5" />
        </div>
        <div className={clsx('flex items-center gap-1 text-xs', {
          'text-success': trend === 'down' && title.includes('Response Time'),
          'text-success': trend === 'up' && !title.includes('Response Time') && !title.includes('Incidents'),
          'text-danger': trend === 'up' && (title.includes('Response Time') || title.includes('Incidents')),
          'text-danger': trend === 'down' && !title.includes('Response Time')
        })}>
          {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold text-dark-textPrimary mb-1">{value}</h3>
        <p className="text-sm text-dark-textSecondary">{title}</p>
      </div>
    </div>
  );
};