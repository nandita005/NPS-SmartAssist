import { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';
import { Wallet, TrendingUp, Shield, PieChart } from 'lucide-react';

export const ContributionStep = () => {
    const { formData, actions } = useOnboardingStore();
    const { contribution } = formData;

    const [amount, setAmount] = useState(contribution.amount || 500);
    const [selectedManager, setSelectedManager] = useState(contribution.fundManager || 'SBI Pension Funds');

    const managers = [
        "SBI Pension Funds",
        "LIC Pension Fund",
        "UTI Retirement Solutions",
        "HDFC Pension Management",
        "ICICI Prudential Pension"
    ];

    const handleSave = () => {
        actions.updateContribution({ amount, fundManager: selectedManager });
        actions.nextStep();
    };

    return (
        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <h2 className="text-2xl font-bold text-slate-800">Investment Details</h2>

            {/* Account Tier Selection */}
            <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full text-primary">
                    <Shield className="h-6 w-6" />
                </div>
                <div>
                    <h3 className="font-bold text-primary text-lg">Tier I Account (Mandatory)</h3>
                    <p className="text-sm text-slate-600 mt-1">
                        Long-term retirement savings with tax benefits. Withdrawals are restricted until retirement.
                    </p>
                    <div className="mt-3 flex gap-3">
                        <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-blue-800 border border-blue-200">Tax Deductible</span>
                        <span className="bg-white px-3 py-1 rounded-full text-xs font-bold text-blue-800 border border-blue-200">Low Cost</span>
                    </div>
                </div>
            </div>

            {/* Contribution Amount */}
            <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">
                    Initial Contribution Amount (Min ₹500)
                </label>
                <div className="relative">
                    <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(Number(e.target.value))}
                        min={500}
                        step={100}
                        className="input-gov pl-12 text-lg font-bold text-slate-900"
                    />
                </div>
                <div className="flex gap-2">
                    {[500, 1000, 2000, 5000].map((val) => (
                        <button
                            key={val}
                            onClick={() => setAmount(val)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${amount === val ? 'bg-primary text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                        >
                            ₹{val}
                        </button>
                    ))}
                </div>
            </div>

            {/* Fund Manager Selection */}
            <div className="space-y-4">
                <label className="block text-sm font-bold text-slate-700">
                    Select Pension Fund Manager
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {managers.map((mgr) => (
                        <div
                            key={mgr}
                            onClick={() => setSelectedManager(mgr)}
                            className={`
                                cursor-pointer p-4 rounded-xl border-2 flex items-center justify-between transition-all
                                ${selectedManager === mgr ? 'border-primary bg-blue-50 shadow-md' : 'border-slate-200 hover:border-slate-300'}
                            `}
                        >
                            <span className="font-semibold text-slate-700">{mgr}</span>
                            {selectedManager === mgr && <div className="w-4 h-4 rounded-full bg-primary" />}
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-between pt-6">
                <Button onClick={actions.prevStep} variant="outline" className="btn-outline">
                    Back
                </Button>
                <Button onClick={handleSave} className="btn-primary">
                    Save & Continue
                </Button>
            </div>
        </div>
    );
};
