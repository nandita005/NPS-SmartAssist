const API_BASE_URL = '/api';

export const apiService = {
    validatePan: async (pan: string) => {
        try {
            const response = await fetch(`${API_BASE_URL}/onboarding/validate-pan`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pan }),
            });
            return await response.json();
        } catch (error) {
            console.error("PAN Validation Error", error);
            return { status: 'ERROR', message: 'Network Error' };
        }
    },

    validateAadhaar: async (aadhaar: string) => {
        try {
            const response = await fetch(`${API_BASE_URL}/onboarding/validate-aadhaar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ aadhaar }),
            });
            return await response.json();
        } catch (error) {
            return { status: 'ERROR', message: 'Validation Failed' };
        }
    },

    submitApplication: async (formData: any) => {
        try {
            const response = await fetch(`${API_BASE_URL}/onboarding/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ formData }),
            });
            return await response.json();
        } catch (error) {
            return { status: 'ERROR', message: 'Submission Failed' };
        }
    },

    logAudit: async (entry: any) => {
        try {
            await fetch(`${API_BASE_URL}/audit/logs`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(entry),
            });
        } catch (error) {
            console.error("Audit Log Failed", error);
        }
    }
};
