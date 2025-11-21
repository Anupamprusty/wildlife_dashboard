import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChevronDown, ChevronUp } from 'lucide-react';

const data = [
    { name: '00:00', events: 2 },
    { name: '04:00', events: 5 },
    { name: '08:00', events: 1 },
    { name: '12:00', events: 0 },
    { name: '16:00', events: 3 },
    { name: '20:00', events: 8 },
];

const HistoryCharts = ({ isMinimized, onToggleMinimize }) => {
    return (
        <div className="bg-surface rounded-2xl border border-white/5 p-4 h-full flex flex-col shadow-xl transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-gray-300">24h Activity Trend</h3>
                <button
                    onClick={onToggleMinimize}
                    className="p-1 hover:bg-white/10 rounded-full transition-colors text-muted hover:text-text"
                >
                    {isMinimized ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
            </div>
            {!isMinimized && (
                <div className="flex-1 min-h-[100px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={data}
                            margin={{
                                top: 5,
                                right: 0,
                                left: -20,
                                bottom: 0,
                            }}
                        >
                            <defs>
                                <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#666' }} axisLine={false} tickLine={false} />
                            <YAxis tickCount={6} tick={{ fontSize: 10, fill: '#666' }} axisLine={false} tickLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="events" stroke="#10b981" fillOpacity={1} fill="url(#colorEvents)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}
        </div>
    );
};

export default HistoryCharts;
