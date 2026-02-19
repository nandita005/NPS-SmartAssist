import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useOnboardingStore } from '../../store/useOnboardingStore';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { apiService } from '../../services/api';
import { CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const kycSchema = z.object({
    pan: z.string().regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Invalid PAN format'),
    aadhaar: z.string().regex(/^\d{12}$/, 'Aadhaar must be 12 digits'),
});

type KYCForm = z.infer<typeof kycSchema>;

export const KYCVerificationStep = () => {
    const { formData, actions } = useOnboardingStore();
    const [verifying, setVerifying] = useState<'pan' | 'aadhaar' | null>(null);

    const { register, handleSubmit, formState: { errors }, setError, clearErrors } = useForm<KYCForm>({
        resolver: zodResolver(kycSchema),
        defaultValues: formData.personalDetails,
        mode: 'onBlur'
    });

    const verifyPan = async (pan: string) => {
        if (!pan || pan.length !== 10) return;
        setVerifying('pan');
        try {
            const res = await apiService.validatePan(pan);
            if (res.status === 'SUCCESS') {
                actions.setKycStatus('isPanVerified', true);
                clearErrors('pan');
            } else {
                setError('pan', { type: 'manual', message: res.message || 'PAN Verification Failed' });
                actions.setKycStatus('isPanVerified', false);
            }
        } catch (e) {
            setError('pan', { type: 'manual', message: 'Network Error' });
        } finally {
            setVerifying(null);
        }
    };

    const verifyAadhaar = async (aadhaar: string) => {
        if (!aadhaar || aadhaar.length !== 12) return;
        setVerifying('aadhaar');
        try {
            const res = await apiService.validateAadhaar(aadhaar);
            if (res.status === 'SUCCESS') {
                actions.setKycStatus('isAadhaarVerified', true);
                if (res.data) {
                    // Auto-fill details from Aadhaar
                    actions.setField('personalDetails', 'fullName', res.data.name);
                    actions.setField('personalDetails', 'dob', res.data.dob);
                    actions.setField('personalDetails', 'gender', res.data.gender === 'M' ? 'Male' : 'Female');
                }
                clearErrors('aadhaar');
            } else {
                setError('aadhaar', { type: 'manual', message: res.message || 'Aadhaar Verification Failed' });
                actions.setKycStatus('isAadhaarVerified', false);
            }
        } catch (e) {
            setError('aadhaar', { type: 'manual', message: 'Network Error' });
        } finally {
            setVerifying(null);
        }
    };

    const onSubmit = (data: KYCForm) => {
        actions.setField('personalDetails', 'pan', data.pan);
        actions.setField('personalDetails', 'aadhaar', data.aadhaar);

        if (!formData.kycStatus.isPanVerified || !formData.kycStatus.isAadhaarVerified) {
            alert("Please verify both PAN and Aadhaar before proceeding.");
            return;
        }

        console.log('Step 2 Submitted', data);
        actions.nextStep();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-blue-50 p-4 rounded-lg flex items-start gap-3 border border-blue-100">
                <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                <div className="text-sm text-blue-800">
                    <strong>KYC Requirement:</strong> As per PFRDA regulations, valid PAN and Aadhaar are mandatory. We verify these in real-time with NSDL/UIDAI.
                </div>
            </div>

            <div className="space-y-4">
                <div className="relative">
                    <Input
                        label="Permanent Account Number (PAN)"
                        placeholder="ABCDE1234F"
                        maxLength={10}
                        className="uppercase pr-10"
                        {...register('pan', {
                            onBlur: (e) => verifyPan(e.target.value)
                        })}
                        error={errors.pan?.message}
                        disabled={formData.kycStatus.isPanVerified}
                    />
                    {verifying === 'pan' && (
                        <div className="absolute right-3 top-9">
                            <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        </div>
                    )}
                    {formData.kycStatus.isPanVerified && !verifying && (
                        <div className="absolute right-3 top-9 text-success">
                            <CheckCircle className="h-5 w-5" />
                        </div>
                    )}
                </div>

                <div className="relative">
                    <Input
                        label="Aadhaar Number"
                        placeholder="1234 5678 9012"
                        maxLength={12}
                        type="text" // using text to avoid number spin buttons
                        {...register('aadhaar', {
                            onBlur: (e) => verifyAadhaar(e.target.value)
                        })}
                        error={errors.aadhaar?.message}
                        disabled={formData.kycStatus.isAadhaarVerified}
                    />
                    {verifying === 'aadhaar' && (
                        <div className="absolute right-3 top-9">
                            <Loader2 className="h-5 w-5 animate-spin text-primary" />
                        </div>
                    )}
                    {formData.kycStatus.isAadhaarVerified && !verifying && (
                        <div className="absolute right-3 top-9 text-success">
                            <CheckCircle className="h-5 w-5" />
                        </div>
                    )}
                    <p className="text-xs text-gray-500 mt-1">
                        We will send an OTP to the mobile number linked with your Aadhaar.
                    </p>
                </div>
            </div>

            <div className="pt-4 flex items-center justify-between">
                <Button type="button" variant="outline" onClick={actions.prevStep} size="xl">
                    Back
                </Button>
                <Button type="submit" size="xl" className="px-12" disabled={!formData.kycStatus.isPanVerified || !formData.kycStatus.isAadhaarVerified}>
                    Save & Next
                </Button>
            </div>
        </form>
    );
};
