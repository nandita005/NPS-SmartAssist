import { useState } from 'react';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';
import { Loader2, Edit } from 'lucide-react';
import { apiService } from '../../services/api';
import { useNetworkStatus } from '../../hooks/useNetworkStatus';

export const ReviewSubmitStep = () => {
    const { formData, actions } = useOnboardingStore();
    const [submitting, setSubmitting] = useState(false);
    const isOnline = useNetworkStatus();

    const handleSubmit = async () => {
        if (!isOnline) {
            alert("No internet connection. Please try again when online.");
            return;
        }

        setSubmitting(true);
        try {
            const data = await apiService.submitApplication(formData);

            if (data.status === 'SUCCESS') {
                actions.nextStep(); // Move to confirmation step (Step 6)
            } else {
                alert('Submission Failed: ' + data.message);
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const Section = ({ title, children, stepIndex }: { title: string, children: React.ReactNode, stepIndex: number }) => (
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <h3 className="font-bold text-slate-700">{title}</h3>
                <button onClick={() => actions.setStep(stepIndex)} className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                    <Edit className="h-4 w-4" /> Edit
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                {children}
            </div>
        </div>
    );

    const Field = ({ label, value }: { label: string, value: string | number }) => (
        <div>
            <span className="block text-slate-500 text-xs uppercase tracking-wider font-semibold">{label}</span>
            <span className="font-medium text-slate-900">{value || '-'}</span>
        </div>
    );

    return (
        <div className="space-y-8 animate-in slide-in-from-right-10 duration-500">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Review Application</h2>
                <p className="text-slate-500">Please review all details before final submission.</p>
            </div>

            <Section title="Identity Details" stepIndex={0}>
                <Field label="Full Name" value={formData.personalDetails.fullName} />
                <Field label="Date of Birth" value={formData.personalDetails.dob} />
                <Field label="Mobile" value={formData.personalDetails.mobile} />
                <Field label="PAN" value={formData.personalDetails.pan} />
            </Section>

            <Section title="Investment Details" stepIndex={3}>
                <Field label="Contribution Amount" value={`₹${formData.contribution.amount}`} />
                <Field label="Account Tier" value={formData.contribution.tier.join(", ")} />
                <Field label="Fund Manager" value={formData.contribution.fundManager} />
            </Section>

            <Section title="Bank Detail" stepIndex={4}>
                <Field label="Account Number" value={formData.bankDetails.accountNumber} />
                <Field label="IFSC Code" value={formData.bankDetails.ifsc} />
                <Field label="Bank Name" value={formData.bankDetails.bankName} />
                <Field label="Account Type" value={formData.bankDetails.accountType} />
            </Section>

            <Section title="Nominee Details" stepIndex={5}>
                <Field label="Nominee Name" value={formData.nominee.name} />
                <Field label="Relationship" value={formData.nominee.relation} />
                <Field label="Share %" value={`${formData.nominee.percentage}%`} />
            </Section>

            <div className="bg-white p-4 rounded-xl border-2 border-primary/20 flex gap-3 items-start">
                <input type="checkbox" className="mt-1 w-5 h-5 accent-primary" id="declaration" />
                <label htmlFor="declaration" className="text-sm text-slate-600 leading-relaxed cursor-pointer">
                    I hereby declare that the details furnished above are true and correct to the best of my knowledge and belief and I undertake to inform you of any changes therein, immediately. In case any of the above information is found to be false or untrue or misleading or misrepresenting, I am aware that I may be held liable for it.
                </label>
            </div>

            <div className="flex justify-between pt-6">
                <Button variant="outline" onClick={actions.prevStep} disabled={submitting} className="btn-outline">
                    Back
                </Button>
                <Button onClick={handleSubmit} disabled={submitting} className="btn-primary w-full md:w-auto px-12">
                    {submitting ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Processing...
                        </>
                    ) : (
                        'Submit Application'
                    )}
                </Button>
            </div>
        </div>
    );
};

