import { useOnboardingStore } from '../../store/useOnboardingStore';
import Stepper from '../../components/onboarding/Stepper';
import { PersonalDetailsStep } from '../../components/onboarding/PersonalDetailsStep';
import { DocumentUploadStep } from '../../components/onboarding/DocumentUploadStep';
import { FaceVerificationStep } from '../../components/onboarding/FaceVerificationStep';
import { ContributionStep } from '../../components/onboarding/ContributionStep';
import { BankDetailsStep } from '../../components/onboarding/BankDetailsStep';
import { NomineeDetailsStep } from '../../components/onboarding/NomineeDetailsStep';
import { ReviewSubmitStep } from '../../components/onboarding/ReviewSubmitStep';

export default function Onboarding() {
    const { currentStep } = useOnboardingStore();

    const steps = [
        "Identity Details",
        "Document Upload",
        "Face Verification",
        "Contribution",
        "Bank Details",
        "Nominee Details",
        "Review & Consent",
        "Confirmation"
    ];

    const renderStep = () => {
        switch (currentStep) {
            case 0: return <PersonalDetailsStep />;
            case 1: return <DocumentUploadStep />;
            case 2: return <FaceVerificationStep />;
            case 3: return <ContributionStep />;
            case 4: return <BankDetailsStep />;
            case 5: return <NomineeDetailsStep />;
            case 6: return <ReviewSubmitStep />;
            case 7: return <div className="p-10 text-center text-success font-bold text-2xl">Application Submitted Successfully!</div>;
            default: return <PersonalDetailsStep />;
        }
    };

    return (
        <div className="max-w-4xl mx-auto px-4 pb-20">
            <div className="py-6">
                <Stepper currentStep={currentStep} steps={steps} />
            </div>

            <div className="bg-white p-6 md:p-10 rounded-3xl shadow-card border border-blue-50 animate-in fade-in slide-in-from-bottom-5 duration-500">
                <div className="mb-6">
                    <h2 className="text-2xl font-bold text-primary">{steps[currentStep]}</h2>
                    <p className="text-slate-500">Please provide the required details below.</p>
                </div>

                {renderStep()}
            </div>

            {/* Voice Assistant is global in Layout, but we can also have context-aware hints here if needed */}
        </div>
    );
}
