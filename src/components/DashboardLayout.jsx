import React, { useState } from 'react';
import { User, Bell, Menu } from 'lucide-react';
import GISMap from './CrisisCenter/GISMap';
import AlertQueue from './CrisisCenter/AlertQueue';
import StatusPanel from './SystemHealth/StatusPanel';
import HistoryCharts from './Analysis/HistoryCharts';

const DashboardLayout = ({ activeAlerts, onRespond, onFocusAlert, focusedLocation }) => {
    const [isMapMinimized, setIsMapMinimized] = useState(false);
    const [isTrendMinimized, setIsTrendMinimized] = useState(false);

    return (
        <div className="min-h-screen bg-background text-text font-sans overflow-hidden flex flex-col items-center">
            <div className="w-full max-w-[2400px] h-full flex flex-col shadow-2xl">
                {/* Header / Ranger Profile */}
                <header className="h-16 border-b border-surface bg-surface/50 backdrop-blur-md flex items-center justify-between px-4 md:px-6 z-50">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/20 rounded-lg">
                            <Menu className="w-6 h-6 text-primary" />
                        </div>
                        <h1 className="text-xl font-bold tracking-tight hidden md:block">
                            Wildlife Corridor <span className="text-primary">Monitor</span>
                        </h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-surface px-3 py-1.5 rounded-full border border-white/5">
                            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold">
                                RK
                            </div>
                            <div className="hidden md:block text-sm">
                                <p className="font-medium leading-none">Ranger Kumar</p>
                                <p className="text-xs text-muted">Unit 4 - Bandipur</p>
                            </div>
                        </div>
                        <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors">
                            <Bell className="w-6 h-6 text-muted hover:text-text" />
                            {activeAlerts.length > 0 && (
                                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-danger rounded-full animate-pulse" />
                            )}
                        </button>
                    </div>
                </header>

                {/* Main Grid Layout */}
                <main className="flex-1 p-2 md:p-4 grid grid-cols-1 md:grid-cols-12 grid-rows-[auto_1fr] gap-4 overflow-hidden h-[calc(100vh-4rem)]">

                    {/* System Health & Context (Top Left - Medium Priority) */}
                    <aside className="md:col-span-3 lg:col-span-3 flex flex-col gap-4 overflow-hidden h-full">
                        <StatusPanel activeAlerts={activeAlerts} />
                    </aside>

                    {/* Real-Time Crisis Center (Center/Right - High Priority) */}
                    <section className={`md:col-span-9 lg:col-span-9 grid gap-4 h-full transition-all duration-500 ${isMapMinimized ? 'grid-rows-[1fr_1fr]' :
                        isTrendMinimized ? 'grid-rows-[1fr_auto]' : 'grid-rows-[6fr_1fr]'
                        }`}>

                        {/* Map Area */}
                        <div className="relative bg-surface rounded-2xl overflow-hidden border border-white/5 shadow-2xl transition-all duration-300">
                            <div className="absolute top-4 left-4 z-[400] bg-black/60 backdrop-blur px-3 py-1 rounded-full border border-white/10">
                                <span className="text-xs font-bold text-danger tracking-wider uppercase flex items-center gap-2">
                                    <span className="w-2 h-2 bg-danger rounded-full animate-ping" />
                                    Live Monitoring Active
                                </span>
                            </div>
                            <GISMap
                                activeAlerts={activeAlerts}
                                onRespond={onRespond}
                                focusedLocation={focusedLocation}
                                isMinimized={isMapMinimized}
                                onToggleMinimize={() => setIsMapMinimized(!isMapMinimized)}
                            />
                        </div>

                        {/* Alert Queue & Analysis (Bottom Section) */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden">
                            <AlertQueue
                                activeAlerts={activeAlerts}
                                onRespond={onRespond}
                                onFocusAlert={onFocusAlert}
                            />
                            <div className="hidden md:block">
                                <HistoryCharts
                                    isMinimized={isTrendMinimized}
                                    onToggleMinimize={() => setIsTrendMinimized(!isTrendMinimized)}
                                />
                            </div>
                        </div>
                    </section>

                </main>
            </div>
        </div>
    );
};
export default DashboardLayout;
