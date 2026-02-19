import { Check } from 'lucide-react';

interface StepperProps {
    currentStep: number;
    steps: string[];
}

export default function Stepper({ currentStep, steps }: StepperProps) {
    return (
        <div className="w-full py-6">
            <div className="flex items-center justify-between relative">
                {/* Connecting Line */}
                <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 -z-10 rounded-full"></div>

                {/* Active Line Progress */}
                <div
                    className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-primary -z-10 rounded-full transition-all duration-500 ease-in-out"
                    style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
                ></div>

                {steps.map((step, index) => {
                    const isCompleted = index < currentStep;
                    const isCurrent = index === currentStep;

                    return (
                        <div key={index} className="flex flex-col items-center gap-2 group">
                            <div
                                className={`
                                    w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ring-4 ring-white
                                    ${isCompleted ? 'bg-success text-white scale-110' :
                                        isCurrent ? 'bg-primary text-white scale-125 shadow-lg ring-blue-100' :
                                            'bg-slate-200 text-slate-500'}
                                `}
                            >
                                {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
                            </div>
                            <div className="absolute top-12 flex flex-col items-center">
                                <span
                                    className={`
                                        text-[10px] sm:text-xs font-semibold text-center transition-all duration-300 w-24 leading-tight
                                        ${isCurrent ? 'text-primary opacity-100 transform -translate-y-0 scale-105' :
                                            isCompleted ? 'text-success opacity-80' :
                                                'text-slate-400 opacity-0 group-hover:opacity-100'}
                                    `}
                                >
                                    {step}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Mobile Step Text */}
            <div className="mt-8 text-center md:hidden">
                <p className="text-sm font-semibold text-slate-500">Step {currentStep + 1} of {steps.length}</p>
                <p className="text-lg font-bold text-primary">{steps[currentStep]}</p>
            </div>
        </div>
    );
}
