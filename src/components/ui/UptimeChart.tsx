import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';

const data = [
  { time: '00:00', uptime: 100, responseTime: 120 },
  { time: '04:00', uptime: 99.9, responseTime: 135 },
  { time: '08:00', uptime: 100, responseTime: 89 },
  { time: '12:00', uptime: 99.8, responseTime: 156 },
  { time: '16:00', uptime: 100, responseTime: 98 },
  { time: '20:00', uptime: 99.95, responseTime: 142 },
  { time: '24:00', uptime: 100, responseTime: 127 },
];

export const UptimeChart: React.FC = () => {
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="uptimeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(140 60% 45%)" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="hsl(140 60% 45%)" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 20%)" />
          <XAxis 
            dataKey="time" 
            stroke="hsl(220 20% 70%)" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            domain={[99.5, 100]}
            stroke="hsl(220 20% 70%)" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'hsl(220 20% 12%)',
              border: '1px solid hsl(220 20% 20%)',
              borderRadius: '8px',
              color: 'hsl(220 20% 95%)'
            }}
            formatter={(value: number) => [`${value}%`, 'Uptime']}
          />
          <Area
            type="monotone"
            dataKey="uptime"
            stroke="hsl(140 60% 45%)"
            strokeWidth={2}
            fill="url(#uptimeGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};