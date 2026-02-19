import { useEffect, useState } from 'react';
import { BarChart3, Clock, TrendingUp, ShieldCheck, MoreHorizontal, Filter } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { StatusTracker, Status } from './StatusTracker';
import { X } from 'lucide-react';

// Mock Data Type
interface DashboardMetrics {
    totalSubmissions: number;
    pendingKyc: number;
    rejected: number;
    avgProcessingTime: string;
    popPerformance: any[];
}

export default function AdminDashboard() {
    const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
    const [selectedApp, setSelectedApp] = useState<any>(null);

    useEffect(() => {
        // Fetch metrics from backend
        fetch('/api/dashboard/metrics')
            .then(res => res.json())
            .then(data => setMetrics(data))
            .catch(err => console.error("Failed to fetch metrics", err));
    }, []);

    const mockApplications = [
        { id: 1, name: 'Rahul Verma', pran: 'PRAN1234567890', date: '2024-02-18', status: 'kyc_verified', history: [{ status: 'submitted', timestamp: '10:00 AM' }, { status: 'kyc_verified', timestamp: '10:05 AM' }] },
        { id: 2, name: 'Sneha Gupta', pran: 'PRAN9876543210', date: '2024-02-18', status: 'submitted', history: [{ status: 'submitted', timestamp: '11:30 AM' }] },
        { id: 3, name: 'Vikram Singh', pran: 'PRAN4561237890', date: '2024-02-17', status: 'pran_generated', history: [{ status: 'submitted', timestamp: 'Feb 17' }, { status: 'kyc_verified', timestamp: 'Feb 17' }, { status: 'bank_verified', timestamp: 'Feb 18' }, { status: 'pran_generated', timestamp: 'Feb 18' }] },
        { id: 4, name: 'Anjali Desai', pran: 'PRAN1122334455', date: '2024-02-16', status: 'rejected', history: [{ status: 'submitted', timestamp: 'Feb 16' }, { status: 'rejected', timestamp: 'Feb 17', details: 'Document Mismatch' }] },
        { id: 5, name: 'Mohammed Ali', pran: 'PRAN5566778899', date: '2024-02-16', status: 'bank_verified', history: [{ status: 'submitted', timestamp: 'Feb 16' }, { status: 'kyc_verified', timestamp: 'Feb 16' }, { status: 'bank_verified', timestamp: 'Feb 16' }] },
    ];

    if (!metrics) return (
        <div className="flex items-center justify-center h-96">
            <div className="animate-pulse flex flex-col items-center">
                <div className="h-12 w-12 bg-slate-200 rounded-full mb-4"></div>
                <div className="h-4 w-32 bg-slate-200 rounded"></div>
            </div>
        </div>
    );

    return (
        <div className="space-y-8 relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard Overview</h1>
                    <p className="text-slate-500 text-sm">Welcome back, here's what's happening today.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm" className="bg-white border-slate-200 text-slate-600 hover:bg-slate-50">
                        <Filter className="h-4 w-4 mr-2" /> Filter
                    </Button>
                    <Button variant="primary" size="sm" className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                        Download Report
                    </Button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <KPICard
                    title="Total Submissions"
                    value={metrics.totalSubmissions.toLocaleString()}
                    trend="+12.5%"
                    trendUp={true}
                    icon={<BarChart3 className="text-blue-600" />}
                    color="bg-blue-50 text-blue-700"
                />
                <KPICard
                    title="Avg Processing Time"
                    value={metrics.avgProcessingTime}
                    trend="-4.2%"
                    trendUp={true} // Lower is better (green)
                    icon={<Clock className="text-purple-600" />}
                    color="bg-purple-50 text-purple-700"
                />
                <KPICard
                    title="Smart Assist Saves"
                    value="1,204"
                    trend="+8.1%"
                    trendUp={true}
                    icon={<ShieldCheck className="text-emerald-600" />}
                    color="bg-emerald-50 text-emerald-700"
                />
                <KPICard
                    title="Pending KYC"
                    value={metrics.pendingKyc.toString()}
                    trend="+2.4%"
                    trendUp={false} // Higher pending is bad (red)
                    icon={<TrendingUp className="text-orange-600" />}
                    color="bg-orange-50 text-orange-700"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applications Table (Span 2) */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                    <div className="p-6 border-b border-slate-50 flex justify-between items-center">
                        <h3 className="font-bold text-slate-800">Recent Applications</h3>
                        <button className="text-sm text-blue-600 font-medium hover:underline">View All</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-50/50 text-slate-500 font-semibold border-b border-slate-100">
                                <tr>
                                    <th className="px-6 py-4">Applicant</th>
                                    <th className="px-6 py-4">PRAN / ID</th>
                                    <th className="px-6 py-4">Status</th>
                                    <th className="px-6 py-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {mockApplications.map((app) => (
                                    <tr key={app.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-slate-900">{app.name}</div>
                                            <div className="text-xs text-slate-400">{app.date}</div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-slate-500 text-xs">{app.pran}</td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={app.status as Status} />
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button
                                                size="sm"
                                                variant="ghost"
                                                className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                                                onClick={() => setSelectedApp(app)}
                                            >
                                                View
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Regional Performance (Span 1) */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-slate-800">Regional Performance</h3>
                        <MoreHorizontal className="text-slate-400 h-5 w-5 cursor-pointer" />
                    </div>
                    <div className="space-y-6">
                        {metrics.popPerformance.map((pop: any, idx: number) => (
                            <div key={idx} className="group cursor-pointer">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{pop.name}</span>
                                    <span className="font-bold text-slate-900">{pop.submissions}</span>
                                </div>
                                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                                        style={{ width: `${(pop.submissions / 1000) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                        {/* Additional mock data for visual density */}
                        <div className="group cursor-pointer">
                            <div className="flex justify-between text-sm mb-2">
                                <span className="font-medium text-slate-700 group-hover:text-blue-600 transition-colors">PoP Bangalore</span>
                                <span className="font-bold text-slate-900">210</span>
                            </div>
                            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"
                                    style={{ width: '25%' }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Status Tracker Modal */}
            {selectedApp && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200 p-4">
                    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                        <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-lg">
                                    {selectedApp.name.charAt(0)}
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-slate-900">{selectedApp.name}</h2>
                                    <p className="text-sm text-slate-500 flex items-center gap-2">
                                        ID: <span className="font-mono text-xs bg-slate-200 px-1.5 py-0.5 rounded">{selectedApp.pran}</span>
                                    </p>
                                </div>
                            </div>
                            <Button size="sm" variant="ghost" onClick={() => setSelectedApp(null)} className="rounded-full hover:bg-slate-200">
                                <X className="h-5 w-5" />
                            </Button>
                        </div>

                        <div className="p-8 overflow-y-auto">
                            <StatusTracker currentStatus={selectedApp.status as Status} history={selectedApp.history} />

                            {/* Application Details Preview */}
                            <div className="mt-8 grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Applied On</label>
                                    <p className="font-medium text-slate-800">{selectedApp.date}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Stage</label>
                                    <StatusBadge status={selectedApp.status} />
                                </div>
                            </div>
                        </div>

                        <div className="p-6 bg-white border-t border-slate-100 flex justify-end gap-3 sticky bottom-0 z-10">
                            <Button variant="outline" onClick={() => setSelectedApp(null)}>Close Viewer</Button>
                            <Button className="bg-blue-600 hover:bg-blue-700">Detailed Audit Log</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

import { KPICard } from '../../components/ui/KPICard';

function StatusBadge({ status }: { status: Status }) {
    const styles = {
        submitted: 'bg-blue-50 text-blue-700 border-blue-100',
        kyc_verified: 'bg-purple-50 text-purple-700 border-purple-100',
        bank_verified: 'bg-indigo-50 text-indigo-700 border-indigo-100',
        pran_generated: 'bg-emerald-50 text-emerald-700 border-emerald-100',
        rejected: 'bg-rose-50 text-rose-700 border-rose-100'
    };

    const labels = {
        submitted: 'Application Submitted',
        kyc_verified: 'KYC Verified',
        bank_verified: 'Bank Verified',
        pran_generated: 'Active (PRAN Generated)',
        rejected: 'Rejected'
    };

    return (
        <span className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${styles[status] || 'bg-slate-100'}`}>
            {labels[status]}
        </span>
    );
}
