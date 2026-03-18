import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { time: '00:00', threats: 2 },
  { time: '04:00', threats: 5 },
  { time: '08:00', threats: 3 },
  { time: '12:00', threats: 8 },
  { time: '16:00', threats: 4 },
  { time: '20:00', threats: 12 },
  { time: '23:59', threats: 6 },
];

export const ThreatTrend = () => {
  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <h2 className="text-lg font-bold text-white mb-4">Threat Activity Trend</h2>
      <div className="flex-1 min-h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorThreat" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#38BDF8" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
            <XAxis 
              dataKey="time" 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
            />
            <YAxis 
              stroke="#64748b" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#1E293B', 
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '12px'
              }}
              itemStyle={{ color: '#38BDF8' }}
            />
            <Area 
              type="monotone" 
              dataKey="threats" 
              stroke="#38BDF8" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorThreat)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
