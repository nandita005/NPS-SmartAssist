import { useMemo } from 'react';
import { analyzeRisk } from '../services/riskEngine';
import { useOnboardingStore } from '../store/useOnboardingStore';
import { AlertTriangle, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

export const RiskIndicator = () => {
    const { formData } = useOnboardingStore();

    const { score, riskLevel, warnings } = useMemo(() => analyzeRisk(formData), [formData]);

    const getColor = () => {
        if (score >= 80) return 'text-success bg-success/10 border-success/20';
        if (score >= 50) return 'text-warning bg-warning/10 border-warning/20';
        return 'text-error bg-error/10 border-error/20';
    };

    return (
        <div className={cn("p-4 rounded-xl border-2 flex flex-col gap-2 mt-6 transition-all duration-300", getColor())}>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    {score >= 80 ? <CheckCircle className="h-6 w-6" /> : <AlertTriangle className="h-6 w-6" />}
                    <div>
                        <div>
                            <h4 className="font-bold text-lg">Application Success Probability</h4>
                            <div className="flex items-center gap-2">
                                <p className="text-sm opacity-80">Based on data quality checks</p>
                                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white/50 border border-white/20">
                                    {riskLevel.toUpperCase()} RISK
                                </span>
                            </div>
                        </div>          </div>
                </div>
                <div className="text-3xl font-bold">{score}%</div>
            </div>

            {warnings.length > 0 && (
                <div className="mt-2 pl-9">
                    <ul className="list-disc text-sm space-y-1">
                        {warnings.map((w: string, i: number) => (
                            <li key={i}>{w}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
