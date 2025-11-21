import React from 'react';
import { AlertTriangle, Thermometer, Mic, ChevronRight } from 'lucide-react';

const AlertQueue = ({ activeAlerts, onRespond }) => {
    return (
        <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden flex flex-col h-full shadow-xl">
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                <h2 className="font-semibold flex items-center gap-2">
                    <span className="w-2 h-2 bg-danger rounded-full animate-pulse" />
                    Active Alert Queue
                </h2>
                <span className="text-xs bg-danger/20 text-danger px-2 py-0.5 rounded-full font-mono">
                    {activeAlerts.length} PENDING
                </span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-2 custom-scrollbar">
                {activeAlerts.map((alert) => (
                    <div
                        key={alert.id}
                        onClick={() => onFocusAlert(alert.location)}
                        className="group bg-background/50 hover:bg-white/5 border border-white/5 hover:border-danger/30 rounded-xl p-3 transition-all cursor-pointer relative overflow-hidden"
                    >
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-danger" />

                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                {alert.source === 'Acoustic' ? (
                                    <Mic size={16} className="text-accent" />
                                ) : (
                                    <Thermometer size={16} className="text-danger" />
                                )}
                                <span className="text-sm font-medium text-gray-200">{alert.source} Detection</span>
                            </div>
                            <span className="text-xs font-mono text-muted">
                                {new Date(alert.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>

                        <div className="pl-6">
                            <p className="text-sm text-gray-400 mb-2">{alert.description}</p>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-muted">
                                        Conf: {(alert.confidence * 100).toFixed(0)}%
                                    </span>
                                    <span className="text-xs bg-white/5 px-2 py-1 rounded text-muted">
                                        Sensor #{alert.id + 12}
                                    </span>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onRespond(alert.id);
                                    }}
                                    className="text-xs bg-danger text-white px-3 py-1.5 rounded-lg font-medium hover:bg-danger/80 transition-colors shadow-lg shadow-danger/20"
                                >
                                    Respond
                                </button>
                            </div>
                        </div>
                    </div>
                ))}

                {activeAlerts.length === 0 && (
                    <div className="text-center py-10 text-muted">
                        <p>No active alerts</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AlertQueue;
