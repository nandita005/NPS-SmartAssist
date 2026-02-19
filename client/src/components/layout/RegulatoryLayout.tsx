import { Outlet } from 'react-router-dom';

export default function RegulatoryLayout() {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <span className="text-xl font-bold text-gray-800">Regulatory Monitoring Panel</span>
                        <span className="bg-warning/20 text-warning text-xs font-bold px-2 py-1 rounded-full border border-warning/50">AUDIT MODE</span>
                    </div>
                    <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
                        <a href="#" className="hover:text-primary">Overview</a>
                        <a href="#" className="hover:text-primary">Rejections</a>
                        <a href="#" className="hover:text-primary">Fraud Alerts</a>
                        <a href="#" className="hover:text-primary">Audit Logs</a>
                    </nav>
                </div>
            </header>
            <main className="flex-1 container mx-auto px-6 py-8">
                <Outlet />
            </main>
        </div>
    );
}
