import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Button } from '../ui/Button';
import { Mic, User, Calendar, CreditCard, Phone } from 'lucide-react';

export const PersonalDetailsStep = () => {
    const { formData, actions } = useOnboardingStore();
    const { personalDetails } = formData;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        actions.updatePersonalDetails({ [e.target.name]: e.target.value });
    };

    const handleVoiceInput = (field: string) => {
        // Placeholder for triggering specific voice input focus
        console.log(`Listening for ${field}...`);
    };

    // Assuming personalDetails has pan and aadhaar fields now
    const isFormValid = personalDetails.fullName && personalDetails.dob && personalDetails.pan && personalDetails.mobile && personalDetails.aadhaar;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Full Name */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        Full Name (as per Aadhaar) <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            name="fullName"
                            value={personalDetails.fullName}
                            onChange={handleChange}
                            className="input-gov pl-12 pr-12"
                            placeholder="e.g. Amit Kumar Sharma"
                        />
                        <button onClick={() => handleVoiceInput('fullName')} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary hover:scale-110 transition-transform">
                            <Mic className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* DOB */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        Date of Birth <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="date"
                            name="dob"
                            value={personalDetails.dob}
                            onChange={handleChange}
                            className="input-gov pl-12"
                        />
                    </div>
                </div>

                {/* Aadhaar */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        Aadhaar Number <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            name="aadhaar"
                            maxLength={12}
                            value={personalDetails.aadhaar || ''}
                            onChange={handleChange}
                            className="input-gov pl-12 pr-12"
                            placeholder="12-digit Aadhaar"
                        />
                        <button onClick={() => handleVoiceInput('aadhaar')} className="absolute right-4 top-1/2 -translate-y-1/2 text-primary hover:scale-110 transition-transform">
                            <Mic className="h-5 w-5" />
                        </button>
                    </div>
                </div>

                {/* PAN */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        PAN Number <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="text"
                            name="pan"
                            maxLength={10}
                            value={personalDetails.pan}
                            onChange={handleChange}
                            className="input-gov pl-12 uppercase"
                            placeholder="ABCDE1234F"
                        />
                    </div>
                </div>

                {/* Mobile */}
                <div className="space-y-2">
                    <label className="block text-sm font-bold text-slate-700">
                        Mobile Number <span className="text-error">*</span>
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                        <input
                            type="tel"
                            name="mobile"
                            maxLength={10}
                            value={personalDetails.mobile}
                            onChange={handleChange}
                            className="input-gov pl-12"
                            placeholder="9876543210"
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end pt-6">
                <Button
                    onClick={actions.nextStep}
                    disabled={!isFormValid}
                    className="btn-primary" // Using global class via className props if Button supports it
                >
                    Save & Continue
                </Button>
            </div>
        </div>
    );
};
