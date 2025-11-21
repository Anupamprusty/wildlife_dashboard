import React, { useState } from 'react';
import { X, Shield, Send, CheckCircle } from 'lucide-react';

const RangerAction = ({ alert, onClose, onConfirm }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleConfirm = () => {
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSuccess(true);
            setTimeout(() => {
                onConfirm(alert.id);
                onClose();
            }, 1500);
        }, 1000);
    };

    if (!alert) return null;

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="bg-surface border border-white/10 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all scale-100">

                {/* Header */}
                <div className="bg-white/5 p-4 flex justify-between items-center border-b border-white/5">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <Shield className="text-primary" size={20} />
                        Confirm Response
                    </h3>
                    <button onClick={onClose} className="text-muted hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6">
                    {isSuccess ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center animate-in fade-in zoom-in duration-300">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 text-primary">
                                <CheckCircle size={32} />
                            </div>
                            <h4 className="text-xl font-bold text-white mb-2">Team Dispatched!</h4>
                            <p className="text-muted">Ranger Unit 4 is en route to the location.</p>
                        </div>
                    ) : (
                        <>
                            <div className="mb-6">
                                <p className="text-sm text-muted mb-1">Target Location</p>
                                <div className="bg-black/40 p-3 rounded-lg font-mono text-sm text-white border border-white/5">
                                    {alert.location.lat.toFixed(4)}, {alert.location.lng.toFixed(4)}
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="text-sm text-muted mb-1">Alert Details</p>
                                <div className="bg-black/40 p-3 rounded-lg border border-white/5">
                                    <div className="flex justify-between mb-1">
                                        <span className="text-sm text-gray-400">Type:</span>
                                        <span className="text-sm font-medium text-danger">{alert.source} Detection</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-gray-400">Confidence:</span>
                                        <span className="text-sm font-medium text-white">{(alert.confidence * 100).toFixed(0)}%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={onClose}
                                    className="flex-1 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleConfirm}
                                    disabled={isSubmitting}
                                    className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary/90 text-black font-bold transition-colors flex items-center justify-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <span className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            Dispatch
                                        </>
                                    )}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RangerAction;
