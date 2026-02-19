import { create } from 'zustand';


export interface OnboardingState {
    currentStep: number;
    formData: {
        personalDetails: {
            fullName: string;
            dob: string;
            pan: string;
            aadhaar: string; // Will act as masked in UI but stored here for now (encryption later)
            gender: string;
            mobile: string;
            email?: string;
            address?: string;
        };
        documents: {
            photo: File | null;
            signature: File | null;
            aadharCard: File | null;
            panCard: File | null;
        };
        nominee: {
            name: string;
            relation: string;
            percentage: number;
        };
        bankDetails: {
            accountNumber: string;
            ifsc: string;
            bankName: string;
            accountType: string;
        };
        contribution: {
            amount: number;
            tier: string[]; // ['Tier I'] or ['Tier I', 'Tier II']
            fundManager: string;
        };
        isFaceVerified: boolean;
        isConsentGiven: boolean;
    };

    actions: {
        setStep: (step: number) => void;
        nextStep: () => void;
        prevStep: () => void;
        updatePersonalDetails: (data: Partial<OnboardingState['formData']['personalDetails']>) => void;
        updateDocuments: (data: Partial<OnboardingState['formData']['documents']>) => void;
        updateNominee: (data: Partial<OnboardingState['formData']['nominee']>) => void;
        updateBankDetails: (data: Partial<OnboardingState['formData']['bankDetails']>) => void;
        updateContribution: (data: Partial<OnboardingState['formData']['contribution']>) => void;
        setFaceVerified: (status: boolean) => void;
        setConsent: (status: boolean) => void;
        resetForm: () => void;
    };
}

export const useOnboardingStore = create<OnboardingState>()((set) => ({
    currentStep: 0,
    formData: {
        personalDetails: { fullName: '', dob: '', pan: '', aadhaar: '', gender: '', mobile: '' },
        documents: { photo: null, signature: null, aadharCard: null, panCard: null },
        nominee: { name: '', relation: '', percentage: 100 },
        bankDetails: { accountNumber: '', ifsc: '', bankName: '', accountType: 'Savings' },
        contribution: { amount: 500, tier: ['Tier I'], fundManager: 'SBI Pension Funds' },
        isFaceVerified: false,
        isConsentGiven: false,
    },

    actions: {
        setStep: (step) => set({ currentStep: step }),
        nextStep: () => set((state) => ({ currentStep: Math.min(state.currentStep + 1, 6) })),
        prevStep: () => set((state) => ({ currentStep: Math.max(state.currentStep - 1, 0) })),

        updatePersonalDetails: (data) => set((state) => ({
            formData: { ...state.formData, personalDetails: { ...state.formData.personalDetails, ...data } }
        })),
        updateDocuments: (data) => set((state) => ({
            formData: { ...state.formData, documents: { ...state.formData.documents, ...data } }
        })),
        updateNominee: (data) => set((state) => ({
            formData: { ...state.formData, nominee: { ...state.formData.nominee, ...data } }
        })),
        updateBankDetails: (data) => set((state) => ({
            formData: { ...state.formData, bankDetails: { ...state.formData.bankDetails, ...data } }
        })),
        updateContribution: (data) => set((state) => ({
            formData: { ...state.formData, contribution: { ...state.formData.contribution, ...data } }
        })),
        setFaceVerified: (status) => set((state) => ({
            formData: { ...state.formData, isFaceVerified: status }
        })),
        setConsent: (status) => set((state) => ({
            formData: { ...state.formData, isConsentGiven: status }
        })),
        resetForm: () => set({
            currentStep: 0, formData: {
                personalDetails: { fullName: '', dob: '', pan: '', aadhaar: '', gender: '', mobile: '' },
                documents: { photo: null, signature: null, aadharCard: null, panCard: null },
                nominee: { name: '', relation: '', percentage: 100 },
                bankDetails: { accountNumber: '', ifsc: '', bankName: '', accountType: 'Savings' },
                contribution: { amount: 500, tier: ['Tier I'], fundManager: 'SBI Pension Funds' },
                isFaceVerified: false,
                isConsentGiven: false,
            }
        }),
    }
}));
