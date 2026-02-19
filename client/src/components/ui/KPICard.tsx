import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface KPICardProps {
    title: string;
    value: string;
    trend: string;
    trendUp: boolean;
    icon: React.ReactNode;
    color: string;
}

export function KPICard({ title, value, trend, trendUp, icon, color }: KPICardProps) {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl ${color} bg-opacity-10`}>
                    {icon}
                </div>
                {trendUp ? <ArrowUpRight className="h-4 w-4 text-emerald-500" /> : <ArrowDownRight className="h-4 w-4 text-rose-500" />}
            </div>
            <div>
                <h3 className="text-3xl font-bold text-slate-900 mb-1 tracking-tight">{value}</h3>
                <p className="text-sm font-medium text-slate-500">{title}</p>
            </div>
            <div className={`text-xs font-medium mt-3 inline-flex items-center px-2 py-0.5 rounded-full ${trendUp ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                {trend} {trendUp ? 'vs last week' : 'attention needed'}
            </div>
        </div>
    );
}
