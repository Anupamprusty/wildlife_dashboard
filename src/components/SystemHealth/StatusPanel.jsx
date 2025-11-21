import React from 'react';
import { Wifi, Battery, Wind, Droplets, Activity } from 'lucide-react';
import SensorHealth from './SensorHealth';

const StatusPanel = ({ activeAlerts }) => {
    return (
        <div className="flex flex-col gap-4 h-full">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-1 gap-4">
                {/* Sensors Online */}
                <div className="bg-surface rounded-2xl p-4 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <Wifi size={48} />
                    </div>
                    <p className="text-muted text-xs uppercase tracking-wider font-medium mb-1">System Status</p>
                    <div className="flex items-end gap-2">
                        <span className="text-2xl font-bold text-primary">48/50</span>
                        <span className="text-xs text-primary mb-1.5">Online</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 mt-3 rounded-full overflow-hidden">
                        <div className="bg-primary h-full w-[96%]" />
                    </div>
                </div>

                {/* Active Alerts */}
                <div className="bg-surface rounded-2xl p-4 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-10">
                        <Activity size={48} />
                    </div>
                    <p className="text-muted text-xs uppercase tracking-wider font-medium mb-1">Active Threats</p>
                    <div className="flex items-end gap-2">
                        <span className={`text-2xl font-bold ${activeAlerts.length > 0 ? 'text-danger' : 'text-primary'}`}>
                            {activeAlerts.length}
                        </span>
                        <span className="text-xs text-muted mb-1.5">Detected</span>
                    </div>
                    {activeAlerts.length > 0 && (
                        <div className="mt-2 text-xs text-danger animate-pulse font-medium">
                            Action Required
                        </div>
                    )}
                </div>
            </div>

            {/* Environmental Data */}
            <div className="bg-surface rounded-2xl border border-white/5 p-4 flex-1">
                <h3 className="text-sm font-semibold mb-4 flex items-center gap-2 text-gray-300">
                    <Wind size={16} />
                    Environmental Context
                </h3>

                <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 bg-background/50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-500/20 text-orange-500 rounded-lg">
                                <Wind size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-muted">Temperature</p>
                                <p className="font-mono font-medium">28°C</p>
                            </div>
                        </div>
                        <span className="text-xs text-muted">Avg</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background/50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-500/20 text-blue-500 rounded-lg">
                                <Droplets size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-muted">Humidity</p>
                                <p className="font-mono font-medium">65%</p>
                            </div>
                        </div>
                        <span className="text-xs text-muted">Avg</span>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-background/50 rounded-xl">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-green-500/20 text-green-500 rounded-lg">
                                <Battery size={18} />
                            </div>
                            <div>
                                <p className="text-xs text-muted">Avg Battery</p>
                                <p className="font-mono font-medium">88%</p>
                            </div>
                        </div>
                        <span className="text-xs text-primary">Good</span>
                    </div>
                </div>

                <div className="mt-4">
                    <SensorHealth />
                </div>
            </div>
        </div>
    );
};

export default StatusPanel;
