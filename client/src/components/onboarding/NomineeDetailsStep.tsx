import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';
import { User, Heart, Percent } from 'lucide-react';

export const NomineeDetailsStep = () => {
    const { formData, actions } = useOnboardingStore();
    const { nominee } = formData;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        actions.updateNominee({ [e.target.name]: e.target.value });
    };

    const isFormValid = nominee.name && nominee.relation && nominee.percentage > 0;

    return (
        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <h2 className="text-2xl font-bold text-slate-800">Nominee Details</h2>
            <p className="text-slate-500">Nominate a beneficiary for your pension corpus.</p>

            <div className="space-y-6">
                {/* Nominee Name */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        Nominee Name <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            name="name"
                            value={nominee.name}
                            onChange={handleChange}
                            className="input-gov pl-12"
                            placeholder="e.g. Spouse Name"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Relation */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            Relationship <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <Heart className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="relation"
                                value={nominee.relation}
                                onChange={handleChange}
                                className="input-gov pl-12"
                                placeholder="e.g. Spouse / Son"
                            />
                        </div>
                    </div>

                    {/* Percentage */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            Share Percentage (%) <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <Percent className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type="number"
                                name="percentage"
                                value={nominee.percentage}
                                onChange={(e) => actions.updateNominee({ percentage: Number(e.target.value) })}
                                className="input-gov pl-12"
                                min={1}
                                max={100}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-amber-50 p-4 rounded-xl text-sm text-amber-800 border border-amber-200 flex items-start gap-3">
                <span className="text-xl">💡</span>
                <p><strong>Note:</strong> You can add more nominees after your PRAN is generated.</p>
            </div>

            <div className="flex justify-between pt-6">
                <Button onClick={actions.prevStep} variant="outline" className="btn-outline">
                    Back
                </Button>
                <Button onClick={actions.nextStep} disabled={!isFormValid} className="btn-primary">
                    Save & Continue
                </Button>
            </div>
        </div>
    );
};
