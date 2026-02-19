import { CheckCircle, XCircle, Circle } from 'lucide-react';

export type Status = 'submitted' | 'kyc_verified' | 'bank_verified' | 'pran_generated' | 'rejected';

interface StatusTrackerProps {
    currentStatus: Status;
    history: {
        status: Status;
        timestamp: string;
        details?: string;
    }[];
}

const steps = [
    { key: 'submitted', label: 'Application Submitted' },
    { key: 'kyc_verified', label: 'KYC Verified' },
    { key: 'bank_verified', label: 'Bank Details Verified' },
    { key: 'pran_generated', label: 'PRAN Generated' }
];

export const StatusTracker = ({ currentStatus, history }: StatusTrackerProps) => {
    // Determine current step index
    const getCurrentStepIndex = () => {
        if (currentStatus === 'rejected') return -1; // Handle rejection separately
        return steps.findIndex(s => s.key === currentStatus);
    };

    const currentStepIndex = getCurrentStepIndex();

    return (
        <div className="py-6 px-4">
            <h3 className="text-lg font-semibold mb-6 text-gray-800">Application Timeline</h3>
            <div className="relative flex items-center justify-between w-full">
                {/* Connecting Line */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 -z-10 rounded-full" />
                <div
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 -z-10 transition-all duration-1000 rounded-full"
                    style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
                />

                {steps.map((step, index) => {
                    const isCompleted = index <= currentStepIndex;
                    const isCurrent = index === currentStepIndex;
                    const stepHistory = history.find(h => h.status === step.key);

                    return (
                        <div key={step.key} className="flex flex-col items-center gap-3 relative group">
                            <div className={`w-14 h-14 rounded-full flex items-center justify-center border-4 transition-all duration-300 z-10 bg-white ${isCompleted
                                    ? 'border-emerald-500 text-emerald-600'
                                    : isCurrent
                                        ? 'border-blue-500 text-blue-600 animate-pulse'
                                        : 'border-slate-200 text-slate-300'
                                }`}>
                                {isCompleted ? <CheckCircle className="w-8 h-8" /> : isCurrent ? <div className="w-4 h-4 bg-blue-600 rounded-full" /> : <Circle className="w-8 h-8" />}
                            </div>
                            <div className="text-center">
                                <p className={`text-sm font-bold tracking-tight ${isCurrent ? 'text-slate-900' : 'text-slate-500'}`}>
                                    {step.label}
                                </p>
                                {stepHistory && (
                                    <div className="inline-block px-2 py-0.5 mt-1 bg-slate-50 rounded-md border border-slate-100">
                                        <p className="text-xs text-slate-500 font-mono">{stepHistory.timestamp}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {currentStatus === 'rejected' && (
                <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                    <XCircle className="w-6 h-6 text-red-600 mt-0.5" />
                    <div>
                        <h4 className="font-bold text-red-800">Application Rejected</h4>
                        <p className="text-sm text-red-700 mt-1">
                            Reason: Document verification failed. Please check the remarks and re-submit.
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};
