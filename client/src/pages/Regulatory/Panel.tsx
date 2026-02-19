import { useEffect, useState } from 'react';
import { Shield, FileText, Activity } from 'lucide-react';
import { getAuditLogs, AuditLogEntry, AuditAction, logAudit } from '../../services/auditLogService';
import { cn } from '../../lib/utils';
import { Button } from '../../components/ui/Button';
import { KPICard } from '../../components/ui/KPICard';

export default function RegulatoryPanel() {
    const [metrics, setMetrics] = useState<any>(null);
    const [logs, setLogs] = useState<AuditLogEntry[]>([]);

    useEffect(() => {
        // Initial load
        setLogs(getAuditLogs());

        // Fetch Regulatory Metrics
        fetch('/api/regulatory/metrics')
            .then(res => res.json())
            .then(data => setMetrics(data))
            .catch(err => console.error("Failed to fetch regulatory metrics", err));

        // Simulate logging an access event
        logAudit(AuditAction.VIEW_SENSITIVE, 'REGULATOR_001', 'Accessed Audit Ledger', 'SUCCESS');
    }, []);

    const refreshLogs = () => {
        setLogs(getAuditLogs());
    };

    if (!metrics) return <div className="p-8 text-center animate-pulse">Loading Regulatory Data...</div>;

    return (
        <div className="space-y-8">
            {/* Header Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <KPICard
                    title="Compliance Score"
                    value={`${metrics.complianceScore}%`}
                    trend="+2.5%"
                    trendUp={true}
                    icon={<Shield className="h-6 w-6 text-blue-600" />}
                    color="bg-blue-500"
                />
                <KPICard
                    title="Active Sessions"
                    value={metrics.activeSessions.toLocaleString()}
                    trend="+12%"
                    trendUp={true}
                    icon={<Activity className="h-6 w-6 text-purple-600" />}
                    color="bg-purple-500"
                />
                <KPICard
                    title="Total Submissions"
                    value={metrics.totalSubmissions.toLocaleString()}
                    trend="+5%"
                    trendUp={true}
                    icon={<FileText className="h-6 w-6 text-orange-600" />}
                    color="bg-orange-500"
                />
            </div>

            {/* AI Risk Flags Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 bg-red-50 flex justify-between items-center">
                    <h2 className="text-lg font-bold text-red-800 flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        High Risk Applications (AI Flagged)
                    </h2>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-red-50/50 text-red-900 font-semibold border-b border-red-100">
                            <tr>
                                <th className="px-6 py-3">Application ID</th>
                                <th className="px-6 py-3">Name</th>
                                <th className="px-6 py-3">Risk Level</th>
                                <th className="px-6 py-3">Reason</th>
                                <th className="px-6 py-3">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {metrics.flaggedApplications.map((app: any) => (
                                <tr key={app.id} className="hover:bg-red-50/30 transition-colors">
                                    <td className="px-6 py-3 font-mono text-gray-600">{app.id}</td>
                                    <td className="px-6 py-3 font-medium text-gray-900">{app.name}</td>
                                    <td className="px-6 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${app.risk === 'High' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {app.risk}
                                        </span>
                                    </td>
                                    <td className="px-6 py-3 text-gray-600">{app.reason}</td>
                                    <td className="px-6 py-3">
                                        <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50">Investigate</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Audit Log Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                    <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-gray-500" />
                        Immutable Audit Ledger
                    </h2>
                    <Button size="sm" variant="outline" onClick={refreshLogs}>Refresh Logs</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-gray-100 text-gray-600 uppercase font-semibold">
                            <tr>
                                <th className="px-6 py-3">Timestamp</th>
                                <th className="px-6 py-3">Action</th>
                                <th className="px-6 py-3">User ID</th>
                                <th className="px-6 py-3">Details</th>
                                <th className="px-6 py-3">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {logs.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No audit logs found.</td>
                                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500">No audit logs found.</td>
                                </tr>
                            ) : (
                                logs.map((log) => (
                                    <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-3 font-mono text-xs">{new Date(log.timestamp).toLocaleString()}</td>
                                        <td className="px-6 py-3">
                                            <span className={cn(
                                                "px-2 py-1 rounded-full text-xs font-medium",
                                                log.action === AuditAction.ERROR ? "bg-red-100 text-red-700" :
                                                    log.action === AuditAction.OVERRIDE ? "bg-amber-100 text-amber-700" :
                                                        "bg-blue-100 text-blue-700"
                                            )}>
                                                {log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 font-mono">{log.userId}</td>
                                        <td className="px-6 py-3">{log.details}</td>
                                        <td className="px-6 py-3">
                                            <span className={cn(
                                                "font-bold",
                                                log.status === 'SUCCESS' ? "text-success" : "text-error"
                                            )}>
                                                {log.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
