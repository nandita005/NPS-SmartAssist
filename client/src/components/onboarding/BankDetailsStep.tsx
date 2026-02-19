import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';
import { Building2, Hash } from 'lucide-react';
import { useState } from 'react';

export const BankDetailsStep = () => {
    const { formData, actions } = useOnboardingStore();
    const { bankDetails } = formData;
    const [isVerifying, setIsVerifying] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        actions.updateBankDetails({ [e.target.name]: e.target.value });
    };

    const handleVerify = () => {
        setIsVerifying(true);
        setTimeout(() => {
            setIsVerifying(false);
            alert("Bank Account Verified Successfully! (Penny drop simulated)");
        }, 1500);
    };

    const isFormValid = bankDetails.accountNumber.length > 5 && bankDetails.ifsc.length === 11 && bankDetails.bankName.length > 2;

    return (
        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <h2 className="text-2xl font-bold text-slate-800">Bank Account Details</h2>
            <p className="text-slate-500">Link your bank account for rapid withdrawals and auto-debit.</p>

            <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Account Number */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            Account Number <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="accountNumber"
                                value={bankDetails.accountNumber}
                                onChange={handleChange}
                                className="input-gov pl-12"
                                placeholder="Enter Account Number"
                            />
                        </div>
                    </div>

                    {/* Account Type */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            Account Type <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <select
                                name="accountType"
                                value={bankDetails.accountType}
                                onChange={handleChange}
                                className="input-gov"
                            >
                                <option value="Savings">Savings</option>
                                <option value="Current">Current</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* IFSC */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            IFSC Code <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="ifsc"
                                value={bankDetails.ifsc}
                                onChange={handleChange}
                                className="input-gov pl-12 uppercase"
                                placeholder="e.g. SBIN0001234"
                                maxLength={11}
                            />
                        </div>
                    </div>

                    {/* Bank Name */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-slate-700">
                            Bank Name <span className="text-error">*</span>
                        </label>
                        <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input
                                type="text"
                                name="bankName"
                                value={bankDetails.bankName}
                                onChange={handleChange}
                                className="input-gov pl-12"
                                placeholder="e.g. State Bank of India"
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-xl text-sm text-blue-800 border border-blue-200 flex items-center justify-between">
                    <span>We will verify your bank account by depositing ₹1.</span>
                    <Button
                        size="sm"
                        variant="ghost"
                        onClick={handleVerify}
                        className="text-blue-700 hover:bg-blue-100"
                        disabled={!isFormValid || isVerifying}
                    >
                        {isVerifying ? "Verifying..." : "Verify Now"}
                    </Button>
                </div>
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
