import { useState, useEffect } from 'react';
import { Search, Download, Eye, MoreHorizontal, CheckCircle, XCircle, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '../../components/ui/Button';

// Types
interface Application {
    id: string;
    name: string;
    pran: string;
    date: string;
    status: 'submitted' | 'kyc_verified' | 'bank_verified' | 'pran_generated' | 'rejected';
    email: string;
    mobile: string;
}

export default function Applications() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);

    useEffect(() => {
        // Fetch applications from backend
        // For now, we'll use mock data if the endpoint isn't ready, but let's try to fetch
        fetch('/api/admin/applications')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch');
                return res.json();
            })
            .then(data => {
                setApplications(data.applications || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error fetching applications:", err);
                // Fallback Mock Data
                setApplications([
                    { id: 'APP001', name: 'Rahul Verma', pran: 'PRAN1234567890', date: '2024-02-18', status: 'kyc_verified', email: 'rahul@example.com', mobile: '9876543210' },
                    { id: 'APP002', name: 'Sneha Gupta', pran: 'PRAN9876543210', date: '2024-02-18', status: 'submitted', email: 'sneha@example.com', mobile: '9876543211' },
                    { id: 'APP003', name: 'Vikram Singh', pran: 'PRAN4561237890', date: '2024-02-17', status: 'pran_generated', email: 'vikram@example.com', mobile: '9876543212' },
                    { id: 'APP004', name: 'Anjali Desai', pran: 'PRAN1122334455', date: '2024-02-16', status: 'rejected', email: 'anjali@example.com', mobile: '9876543213' },
                    { id: 'APP005', name: 'Mohammed Ali', pran: 'PRAN5566778899', date: '2024-02-16', status: 'bank_verified', email: 'ali@example.com', mobile: '9876543214' },
                ]);
                setLoading(false);
            });
    }, []);

    const filteredApplications = applications.filter(app => {
        const matchesSearch = app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            app.pran.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Applications</h1>
                    <p className="text-slate-500 text-sm">Manage and track all subscriber applications.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="bg-white border-slate-200 text-slate-600 hover:bg-slate-50">
                        <Download className="h-4 w-4 mr-2" /> Export
                    </Button>
                    <Button className="bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200">
                        + New Application
                    </Button>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search by Name, PRAN or ID..."
                        className="pl-10 pr-4 py-2 w-full border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                    <select
                        className="px-4 py-2 border border-slate-200 rounded-lg text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">All Status</option>
                        <option value="submitted">Submitted</option>
                        <option value="kyc_verified">KYC Verified</option>
                        <option value="bank_verified">Bank Verified</option>
                        <option value="pran_generated">PRAN Generated</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                            <tr>
                                <th className="px-6 py-4">Applicant Details</th>
                                <th className="px-6 py-4">PRAN / ID</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Applied Date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">Loading applications...</td>
                                </tr>
                            ) : filteredApplications.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-slate-500">No applications found matching your criteria.</td>
                                </tr>
                            ) : (
                                filteredApplications.map((app) => (
                                    <tr key={app.id} className="hover:bg-slate-50 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-slate-900">{app.name}</div>
                                            <div className="text-xs text-slate-500">{app.email}</div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-slate-500 text-xs bg-slate-50 rounded w-fit px-2 py-1">{app.pran}</td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={app.status} />
                                        </td>
                                        <td className="px-6 py-4 text-slate-600">{app.date}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    onClick={() => setSelectedApp(app)}
                                                    className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                                                    <Eye className="h-4 w-4" />
                                                </button>
                                                <button className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                {/* Pagination */}
                <div className="px-6 py-4 border-t border-slate-200 flex justify-between items-center bg-slate-50/50">
                    <span className="text-sm text-slate-500">Showing 1 to {filteredApplications.length} of {filteredApplications.length} entries</span>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm" disabled>Previous</Button>
                        <Button variant="outline" size="sm" disabled>Next</Button>
                    </div>
                </div>
            </div>

            {/* Application Detail Modal */}
            {selectedApp && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-slate-50/50">
                            <h2 className="text-lg font-bold text-slate-900">Application Details</h2>
                            <button onClick={() => setSelectedApp(null)} className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-200 transition-colors">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="h-16 w-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-2xl">
                                    {selectedApp.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-slate-900">{selectedApp.name}</h3>
                                    <div className="flex items-center gap-2 text-sm text-slate-500">
                                        <span>{selectedApp.id}</span>
                                        <span>•</span>
                                        <span>{selectedApp.email}</span>
                                    </div>
                                </div>
                                <div className="ml-auto">
                                    <StatusBadge status={selectedApp.status} />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-6 bg-slate-50 p-6 rounded-xl border border-slate-100">
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">PRAN</label>
                                    <p className="font-mono text-slate-700 font-medium">{selectedApp.pran}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Mobile</label>
                                    <p className="text-slate-700 font-medium">{selectedApp.mobile}</p>
                                </div>
                                <div>
                                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Date Applied</label>
                                    <p className="text-slate-700 font-medium">{selectedApp.date}</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-end gap-3">
                            <Button variant="outline" onClick={() => setSelectedApp(null)}>Close</Button>
                            <Button className="bg-blue-600 hover:bg-blue-700">Download Application</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const config = {
        submitted: { color: 'text-blue-700 bg-blue-50 border-blue-100', icon: Clock, label: 'Submitted' },
        kyc_verified: { color: 'text-purple-700 bg-purple-50 border-purple-100', icon: CheckCircle, label: 'KYC Verified' },
        bank_verified: { color: 'text-indigo-700 bg-indigo-50 border-indigo-100', icon: CheckCircle, label: 'Bank Verified' },
        pran_generated: { color: 'text-emerald-700 bg-emerald-50 border-emerald-100', icon: CheckCircle, label: 'Active (PRAN)' },
        rejected: { color: 'text-rose-700 bg-rose-50 border-rose-100', icon: XCircle, label: 'Rejected' },
    };

    const style = config[status as keyof typeof config] || { color: 'text-slate-700 bg-slate-50 border-slate-200', icon: AlertTriangle, label: status };
    const Icon = style.icon;

    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border ${style.color}`}>
            <Icon className="h-3 w-3" />
            {style.label}
        </span>
    );
}
