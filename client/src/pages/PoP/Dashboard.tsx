import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { AlertTriangle, UserCheck, FileText, CheckCircle, Clock } from 'lucide-react';
import { KPICard } from '../../components/ui/KPICard';

export default function PoPDashboard() {
    const [overrideMode, setOverrideMode] = useState(false);

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">PoP Operator Console</h1>
                    <p className="text-slate-500">Assisted Mode | Branch ID: DEL-005</p>
                </div>
                <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg font-bold border border-indigo-100 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Audit Trail Active
                </div>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard
                    title="Applications Processed"
                    value="18 / 25"
                    trend="+12%"
                    trendUp={true}
                    icon={<FileText className="text-indigo-600" />}
                    color="bg-indigo-50 text-indigo-700"
                />
                <KPICard
                    title="Avg Handling Time"
                    value="8m 12s"
                    trend="-5.4%"
                    trendUp={true}
                    icon={<Clock className="text-blue-600" />}
                    color="bg-blue-50 text-blue-700"
                />
                <KPICard
                    title="Approval Rate"
                    value="94.5%"
                    trend="+1.2%"
                    trendUp={true}
                    icon={<UserCheck className="text-emerald-600" />}
                    color="bg-emerald-50 text-emerald-700"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Pending Queue */}
                <div className="lg:col-span-2 space-y-4">
                    <h3 className="font-bold text-slate-800 text-lg">Pending Clarifications</h3>

                    {[1, 2].map((i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:shadow-md transition-shadow">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                                    <AlertTriangle className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-slate-900 text-lg">Application #449{i} - Amit Sharma</h4>
                                    <p className="text-sm text-red-600 font-medium mt-1 bg-red-50 inline-block px-2 py-0.5 rounded">Error: Address Proof Mismatch</p>
                                    <p className="text-xs text-slate-400 mt-2 flex items-center gap-1">
                                        <Clock className="h-3 w-3" /> Submitted 2 hours ago
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3 w-full md:w-auto">
                                <Button size="sm" variant="outline" className="flex-1 md:flex-none">Request Video KYC</Button>
                                <Button size="sm" onClick={() => setOverrideMode(true)} className="flex-1 md:flex-none bg-orange-600 hover:bg-orange-700 text-white border-none">Manual Override</Button>
                            </div>
                        </div>
                    ))}

                    {/* Empty State visual if needed */}
                    {/* <div className="text-center p-10 text-slate-400">No pending items</div> */}
                </div>

                {/* Agent Guidelines / Quick Actions */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-lg text-white h-fit">
                    <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <UserCheck className="h-5 w-5 text-indigo-400" />
                        Quick Guidelines
                    </h3>
                    <ul className="space-y-4 text-sm text-slate-300">
                        <li className="flex gap-3">
                            <span className="bg-white/10 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">1</span>
                            Verify Aadhaar name match with bank records strictly.
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-white/10 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">2</span>
                            For address mismatch &gt; 80%, initiate Video KYC.
                        </li>
                        <li className="flex gap-3">
                            <span className="bg-white/10 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0">3</span>
                            Overrides require Branch Manager approval code.
                        </li>
                    </ul>
                    <Button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 border-none">
                        View Full SOP
                    </Button>
                </div>
            </div>

            {overrideMode && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-200">
                    <div className="bg-white p-8 rounded-3xl max-w-md w-full shadow-2xl animate-in zoom-in-95 scale-95 duration-200">
                        <h3 className="text-xl font-bold text-red-600 mb-4 flex items-center gap-2">
                            <AlertTriangle className="h-6 w-6" />
                            Confirm Override
                        </h3>
                        <p className="text-slate-600 mb-6 leading-relaxed">
                            You are about to override a system rejection for <strong>Address Mismatch</strong>.
                            This action will be logged in the immutable audit ledger.
                        </p>
                        <textarea
                            className="w-full border border-slate-200 bg-slate-50 rounded-xl p-4 mb-6 focus:ring-2 focus:ring-red-100 outline-none transition-all"
                            placeholder="Enter Justification (Required)"
                            rows={3}
                        ></textarea>
                        <div className="flex gap-4">
                            <Button variant="ghost" className="flex-1" onClick={() => setOverrideMode(false)}>Cancel</Button>
                            <Button className="flex-1 bg-red-600 hover:bg-red-700 text-white border-none" onClick={() => { alert("Authorized"); setOverrideMode(false); }}>Confirm & Log</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
