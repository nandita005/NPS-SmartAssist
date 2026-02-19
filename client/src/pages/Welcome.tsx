import { useNavigate } from 'react-router-dom';
import { ShieldCheck, UserCheck, ArrowRight } from 'lucide-react';

export default function Welcome() {
    const navigate = useNavigate();

    return (
        <div className="flex-grow flex flex-col items-center justify-center p-6 text-center max-w-4xl mx-auto w-full animate-in fade-in zoom-in duration-500">

            {/* Hero Icon */}
            <div className="mb-8 relative">
                <div className="absolute inset-0 bg-blue-100 rounded-full scale-150 blur-3xl opacity-50"></div>
                <div className="bg-white p-6 rounded-full shadow-xl relative z-10 border-4 border-blue-50">
                    <ShieldCheck className="h-20 w-20 text-primary" />
                </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4 tracking-tight">
                Welcome to NPS SmartAssist
            </h1>
            <p className="text-xl text-slate-600 mb-12 max-w-2xl leading-relaxed">
                The easiest, most secure way to open your National Pension System account.
                <span className="block font-semibold text-accent mt-2">Paperless. Voice-Guided. Instant.</span>
            </p>

            {/* Language Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
                <button className="card-premium group hover:border-primary text-left group-hover:scale-105 transition-transform">
                    <div className="text-3xl mb-2">🇬🇧</div>
                    <div className="font-bold text-lg text-primary">English</div>
                    <div className="text-sm text-slate-500">I want to continue in English</div>
                </button>
                <button className="card-premium group hover:border-primary text-left group-hover:scale-105 transition-transform bg-blue-50/50 border-blue-200">
                    <div className="text-3xl mb-2">🇮🇳</div>
                    <div className="font-bold text-lg text-primary">हिंदी (Hindi)</div>
                    <div className="text-sm text-slate-500">मुझे हिंदी में जारी रखना है</div>
                </button>
                <button className="card-premium group hover:border-primary text-left group-hover:scale-105 transition-transform">
                    <div className="text-3xl mb-2">🇮🇳</div>
                    <div className="font-bold text-lg text-primary">தமிழ் (Tamil)</div>
                    <div className="text-sm text-slate-500">தமிழில் தொடரவும்</div>
                </button>
            </div>

            {/* Primary Action */}
            <div className="flex flex-col gap-4 w-full max-w-md">
                <button
                    onClick={() => navigate('/subscriber/onboarding')}
                    className="btn-primary w-full justify-between group px-8 py-5 text-xl shadow-blue-900/10"
                >
                    <span className="flex items-center gap-3">
                        <UserCheck className="h-6 w-6" />
                        Start Onboarding
                    </span>
                    <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                </button>

                <p className="text-slate-400 text-sm mt-4 flex items-center justify-center gap-2">
                    <ShieldCheck className="h-4 w-4" />
                    100% Secure & Government Regulated
                </p>
            </div>
        </div>
    );
}
