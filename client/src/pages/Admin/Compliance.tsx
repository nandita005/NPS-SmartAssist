import { useState, useEffect } from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, FileCheck, Filter } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { KPICard } from '../../components/ui/KPICard';

export default function Compliance() {
    const [stats, setStats] = useState<any>(null);

    useEffect(() => {
        // Fetch compliance metrics
        fetch('/api/regulatory/metrics')
            .then(res => res.json())
            .then(data => setStats(data))
            .catch(err => console.error("Error fetching compliance stats:", err));
    }, []);

    const mockFlaggedApps = [
        { id: 'APP001', name: 'Rajesh Kumar', risk: 'High', reason: 'Identity Mismatch (DOB)', date: '2024-02-19' },
        { id: 'APP004', name: 'Simran Kaur', risk: 'Medium', reason: 'Duplicate PAN found', date: '2024-02-18' },
        { id: 'APP009', name: 'Amitabh B', risk: 'High', reason: 'Age > 70 Eligibility', date: '2024-02-18' },
        { id: 'APP012', name: 'John Doe', risk: 'Low', reason: 'Address Verification Pending', date: '2024-02-17' },
    ];

    if (!stats) return <div className="p-8 text-center text-slate-500">Loading compliance data...</div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Compliance & Risk</h1>
                    <p className="text-slate-500 text-sm">Monitor regulatory compliance and risk alerts.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="bg-white border-slate-200 text-slate-600 hover:bg-slate-50">
                        <Filter className="h-4 w-4 mr-2" /> Risk Filter
                    </Button>
                    <Button className="bg-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200 text-white">
                        Generate Audit Report
                    </Button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <KPICard
                    title="Compliance Score"
                    value={`${stats.complianceScore}%`}
                    trend="+0.5%"
                    trendUp={true}
                    icon={<ShieldCheck className="text-emerald-600" />}
                    color="bg-emerald-50 text-emerald-700"
                />
                <KPICard
                    title="Active Alerts"
                    value="12"
                    trend="+2"
                    trendUp={false}
                    icon={<AlertTriangle className="text-orange-600" />}
                    color="bg-orange-50 text-orange-700"
                />
                <KPICard
                    title="Flagged Applications"
                    value={stats.flaggedApplications?.length.toString() || "0"}
                    trend="-1"
                    trendUp={true}
                    icon={<AlertCircle className="text-rose-600" />}
                    color="bg-rose-50 text-rose-700"
                />
                <KPICard
                    title="Auto-Resolved"
                    value="1,450"
                    trend="+12%"
                    trendUp={true}
                    icon={<FileCheck className="text-blue-600" />}
                    color="bg-blue-50 text-blue-700"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Flagged Applications List */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center bg-rose-50/30">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center text-rose-600">
                                <AlertCircle size={18} />
                            </div>
                            <h3 className="font-bold text-slate-800">Flagged for Review</h3>
                        </div>
                        <Button variant="ghost" size="sm" className="text-rose-600 hover:bg-rose-50">View All Alerts</Button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">Applicant</th>
                                    <th className="px-6 py-4">Risk Level</th>
                                    <th className="px-6 py-4">Reason</th>
                                    <th className="px-6 py-4">Date</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {(stats.flaggedApplications || mockFlaggedApps).map((app: any, idx: number) => (
                                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                                        <td className="px-6 py-4 font-medium text-slate-900">{app.name}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${app.risk === 'High' ? 'bg-rose-100 text-rose-700' :
                                                app.risk === 'Medium' ? 'bg-orange-100 text-orange-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {app.risk} Risk
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{app.reason}</td>
                                        <td className="px-6 py-4 text-slate-400 text-xs">{app.date || 'Today'}</td>
                                        <td className="px-6 py-4 text-right">
                                            <Button size="sm" variant="outline" className="text-slate-600 hover:text-rose-600 hover:border-rose-200">Review</Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Automation Rules Status */}
                <div className="bg-slate-900 text-white rounded-2xl shadow-xl overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-32 bg-blue-500 rounded-full blur-3xl opacity-20 -mr-16 -mt-16"></div>
                    <div className="absolute bottom-0 left-0 p-32 bg-purple-500 rounded-full blur-3xl opacity-20 -ml-16 -mb-16"></div>

                    <div className="p-6 relative z-10">
                        <h3 className="font-bold text-lg mb-1">AI Risk Engine</h3>
                        <p className="text-slate-400 text-sm mb-6">Real-time validation rules status.</p>

                        <div className="space-y-4">
                            <RuleStatus name="Identity Verification" status="active" uptime="99.9%" />
                            <RuleStatus name="AML / Fraud Check" status="active" uptime="99.8%" />
                            <RuleStatus name="Document OCR Analysis" status="active" uptime="99.5%" />
                            <RuleStatus name="Bank Account Validation" status="warning" uptime="98.2%" />
                        </div>

                        <div className="mt-8 pt-6 border-t border-slate-800">
                            <Button className="w-full bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-md">
                                Configure Rules
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function RuleStatus({ name, status, uptime }: { name: string, status: 'active' | 'warning' | 'down', uptime: string }) {
    return (
        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/50 border border-slate-700/50">
            <div className="flex items-center gap-3">
                <div className={`h-2 w-2 rounded-full ${status === 'active' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]' :
                    status === 'warning' ? 'bg-orange-400 shadow-[0_0_8px_rgba(251,146,60,0.5)]' :
                        'bg-rose-400'
                    }`}></div>
                <span className="font-medium text-sm text-slate-200">{name}</span>
            </div>
            <span className="text-xs font-mono text-slate-500">{uptime}</span>
        </div>
    );
}
