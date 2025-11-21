import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Battery, Signal } from 'lucide-react';

const batteryData = [
    { name: 'High', value: 42, color: '#10b981' },
    { name: 'Med', value: 10, color: '#f59e0b' },
    { name: 'Low', value: 5, color: '#ef4444' },
    { name: 'Crit', value: 3, color: '#7f1d1d' },
];

const signalData = [
    { name: 'Strong', value: 38, color: '#10b981' },
    { name: 'Weak', value: 12, color: '#f59e0b' },
    { name: 'None', value: 4, color: '#ef4444' },
    { name: 'Off', value: 6, color: '#7f1d1d' },
];

const SensorHealth = () => {
    return (
        <div className="bg-surface rounded-2xl border border-white/5 p-4 flex flex-col gap-4 shadow-xl flex-1 min-h-0">
            <h3 className="text-sm font-semibold text-gray-300 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                    Sensor Network Health
                </div>
                <span className="text-[10px] text-muted font-mono">{new Date().toLocaleDateString()}</span>
            </h3>

            <div className="flex-1 flex flex-col gap-2 min-h-0">
                {/* Battery Levels */}
                <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <Battery size={20} className="text-primary" />
                            <span>Battery Levels</span>
                        </div>
                        <span className="text-sm font-mono font-bold text-primary">88%</span>
                    </div>
                    <div className="flex-1 min-h-[80px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={batteryData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={40} tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', fontSize: '12px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12} label={{ position: 'right', fill: '#fff', fontSize: 10 }}>
                                    {batteryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Signal Strength */}
                <div className="flex-1 min-h-0 flex flex-col">
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                            <Signal size={20} className="text-primary" />
                            <span>Signal Strength</span>
                        </div>
                        <span className="text-sm font-mono font-bold text-primary">92%</span>
                    </div>
                    <div className="flex-1 min-h-[80px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={signalData} layout="vertical" margin={{ top: 0, right: 20, left: 0, bottom: 0 }}>
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" width={40} tick={{ fontSize: 10, fill: '#888' }} axisLine={false} tickLine={false} />
                                <Tooltip
                                    cursor={{ fill: 'transparent' }}
                                    contentStyle={{ backgroundColor: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', fontSize: '12px' }}
                                    itemStyle={{ color: '#fff' }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={12} label={{ position: 'right', fill: '#fff', fontSize: 10 }}>
                                    {signalData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SensorHealth;
