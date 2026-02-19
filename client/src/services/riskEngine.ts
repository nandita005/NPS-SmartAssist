import { OnboardingState } from '../store/useOnboardingStore';

export interface RiskAnalysisResult {
    score: number; // 0-100 (100 = High Success Probability)
    riskLevel: 'Low' | 'Medium' | 'High';
    warnings: string[];
}

export const analyzeRisk = async (formData: OnboardingState['formData']): Promise<RiskAnalysisResult> => {
    try {
        const response = await fetch('/api/compliance/risk-check', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ formData })
        });

        if (!response.ok) throw new Error('Risk assessment failed');

        return await response.json();
    } catch (error) {
        console.error("Risk Engine Offline, switching to local mode:", error);

        // Fallback Local Logic (Simplified)
        let score = 100;
        const warnings: string[] = [];
        const { personalDetails } = formData;

        if (personalDetails.fullName.length < 3) {
            score -= 20;
            warnings.push("Name too short (Local Check).");
        }

        return {
            score,
            riskLevel: score < 50 ? 'High' : 'Low',
            warnings
        };
    }
};
