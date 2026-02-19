import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { logAudit, AuditAction } from '../../services/auditLogService';
import { FileText, Download, CheckCircle } from 'lucide-react';

export default function Consent() {
    const { actions } = useOnboardingStore();
    const [agreed, setAgreed] = useState(false);
    const [downloaded, setDownloaded] = useState(false);

    const handleConsent = () => {
        if (!agreed) return;

        // Log consent
        logAudit(AuditAction.FORM_UPDATE, 'SUBSCRIBER_TEMP', 'User agreed to DPDP terms', 'SUCCESS');

        // Proceed
        actions.nextStep();
    };

    const downloadReceipt = () => {
        // Simulate PDF generation
        setTimeout(() => {
            setDownloaded(true);
            alert("Consent Receipt Downloaded (Simulated)");
        }, 1000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div className="text-center">
                <h1 className="text-3xl font-bold text-primary mb-2">Privacy & Consent</h1>
                <p className="text-gray-600">In compliance with the Digital Personal Data Protection (DPDP) Act, 2023</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 space-y-6 h-96 overflow-y-auto">
                <h3 className="font-bold text-lg">1. Data Collection Purpose</h3>
                <p className="text-gray-600">We collect your Name, PAN, and Aadhaar solely for the purpose of opening your National Pension System (NPS) account and complying with PFRDA KYC regulations.</p>

                <h3 className="font-bold text-lg">2. Data Sharing</h3>
                <p className="text-gray-600">Your data will be shared with the Central Recordkeeping Agency (CRA), Trustee Bank, and Annuity Service Providers as required by law.</p>

                <h3 className="font-bold text-lg">3. User Rights</h3>
                <p className="text-gray-600">You have the right to access, correct, and erase your personal data, subject to regulatory retention requirements.</p>

                <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3">
                    <FileText className="h-5 w-5 text-blue-600 mt-1" />
                    <div className="text-sm text-blue-800">
                        <strong>Retention Policy:</strong> Your data is retained for the duration of your NPS subscription + 10 years as per PMLA guidelines.
                    </div>
                </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <label className="flex items-start gap-4 cursor-pointer">
                    <input
                        type="checkbox"
                        className="mt-1 w-6 h-6 text-primary rounded focus:ring-primary"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                    />
                    <span className="text-lg font-medium text-gray-800">
                        I have read and understood the privacy terms. I explicitly consent to the processing of my personal data for NPS registration.
                    </span>
                </label>
            </div>

            <div className="flex flex-col md:flex-row gap-4 justify-between items-center">
                <Button
                    variant="outline"
                    onClick={downloadReceipt}
                    className="flex items-center gap-2"
                >
                    {downloaded ? <CheckCircle className="h-5 w-5" /> : <Download className="h-5 w-5" />}
                    {downloaded ? 'Receipt Downloaded' : 'Download Consent Receipt'}
                </Button>

                <Button
                    size="xl"
                    disabled={!agreed}
                    onClick={handleConsent}
                    className="w-full md:w-auto px-12"
                >
                    Accept & Continue
                </Button>
            </div>
        </div>
    );
}
