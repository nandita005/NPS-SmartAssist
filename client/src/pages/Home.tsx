import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { UserPlus, ShieldCheck, LayoutDashboard } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
            <div className="text-center mb-12 animate-in slide-in-from-bottom-5 duration-700">
                <h1 className="text-5xl font-bold text-slate-900 mb-4 tracking-tight">
                    NPS <span className="text-primary">SmartAssist</span>
                </h1>
                <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                    The next-generation National Pension System onboarding platform.
                    Experience seamless, AI-powered registration.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl w-full">
                {/* Subscriber Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group">
                    <div className="h-14 w-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <UserPlus className="h-7 w-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">New Subscriber</h2>
                    <p className="text-slate-500 mb-8">Start your pension journey with our 7-step guided wizard.</p>
                    <Link to="/subscriber">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg shadow-lg shadow-blue-200">
                            Start Registration
                        </Button>
                    </Link>
                </div>

                {/* PoP Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group">
                    <div className="h-14 w-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <ShieldCheck className="h-7 w-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">PoP Operator</h2>
                    <p className="text-slate-500 mb-8">Manage applications, verify documents, and handle overrides.</p>
                    <Link to="/pop">
                        <Button variant="outline" className="w-full h-12 text-lg border-indigo-200 text-indigo-700 hover:bg-indigo-50">
                            PoP Console
                        </Button>
                    </Link>
                </div>

                {/* Admin Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 border border-slate-100 group">
                    <div className="h-14 w-14 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                        <LayoutDashboard className="h-7 w-7" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">System Admin</h2>
                    <p className="text-slate-500 mb-8">Monitor system health, view audit logs, and compliance reports.</p>
                    <Link to="/admin">
                        <Button variant="ghost" className="w-full h-12 text-lg hover:bg-slate-100 text-slate-600">
                            Admin Dashboard
                        </Button>
                    </Link>
                </div>
            </div>

            <footer className="mt-16 text-slate-400 text-sm">
                &copy; 2024 PFRDA | NPS SmartAssist v2.0
            </footer>
        </div>
    );
}
