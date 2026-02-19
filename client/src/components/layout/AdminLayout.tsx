import { Outlet, NavLink } from 'react-router-dom';
import VoiceAssistant from '../VoiceAssistant';
import { LayoutDashboard, FileText, ShieldCheck, Bell, Search, User, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function AdminLayout() {
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans">
            {/* Sidebar with Glassmorphism and Gradient */}
            <aside className={`bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white transition-all duration-300 ease-in-out z-20 flex flex-col ${isSidebarOpen ? 'w-72' : 'w-20'} fixed h-full shadow-2xl border-r border-slate-800`}>
                <div className="h-20 flex items-center px-6 border-b border-slate-800/50 bg-slate-900/50 backdrop-blur-md">
                    <div className="h-10 w-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-900/50 shrink-0">
                        N
                    </div>
                    {isSidebarOpen && (
                        <div className="ml-3 animate-in fade-in duration-300">
                            <h1 className="text-lg font-bold tracking-tight">NPS Admin</h1>
                            <p className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Central Recordkeeping</p>
                        </div>
                    )}
                </div>

                <div className="flex-1 py-6 px-4 space-y-8 overflow-y-auto">
                    {/* Main Navigation Group */}
                    <div className="space-y-2">
                        {isSidebarOpen && <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Platform</h3>}
                        <NavItem to="/admin" icon={<LayoutDashboard size={20} />} label="Overview" isOpen={isSidebarOpen} exact={true} />
                        <NavItem to="/admin/applications" icon={<FileText size={20} />} label="Applications" isOpen={isSidebarOpen} />
                        <NavItem to="/admin/compliance" icon={<ShieldCheck size={20} />} label="Compliance & Risk" isOpen={isSidebarOpen} />
                    </div>

                    {/* Secondary Group */}
                    <div className="space-y-2">
                        {isSidebarOpen && <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Settings</h3>}
                        <NavItem to="/admin/users" icon={<User size={20} />} label="User Management" isOpen={isSidebarOpen} />
                        <NavItem to="/admin/settings" icon={<Menu size={20} />} label="System Config" isOpen={isSidebarOpen} />
                    </div>
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                    <button className="flex items-center gap-3 text-slate-400 hover:text-white hover:bg-white/10 p-3 rounded-xl w-full transition-all group">
                        <LogOut size={20} className="group-hover:text-red-400 transition-colors" />
                        {isSidebarOpen && <span className="font-medium">Sign Out</span>}
                    </button>
                    {isSidebarOpen && (
                        <div className="mt-4 text-center">
                            <p className="text-xs text-slate-600">v2.4.0 • Stable Build</p>
                        </div>
                    )}
                </div>
            </aside>

            {/* Main Content Wrapper */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${isSidebarOpen ? 'ml-72' : 'ml-20'}`}>

                {/* Header */}
                <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-10 px-8 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors">
                            <Menu size={20} />
                        </button>
                        <div className="relative hidden md:block group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4 group-focus-within:text-blue-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search PRAN, Names..."
                                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50 rounded-xl text-sm w-64 transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
                            <Bell size={20} />
                            <span className="absolute top-2 right-2 h-2 w-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-slate-200">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-bold text-slate-800">Admin User</p>
                                <p className="text-xs text-slate-500">Super Admin</p>
                            </div>
                            <div className="h-10 w-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
                                <User size={20} />
                            </div>
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="p-8">
                    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <Outlet />
                    </div>
                </main>
            </div>
            {/* Global Voice Assistant Toggle */}
            <div className="fixed bottom-8 right-8 z-50">
                <VoiceAssistant />
            </div>
        </div>
    );
}

function NavItem({ to, icon, label, isOpen, exact }: { to: string; icon: React.ReactNode; label: string; isOpen: boolean, exact?: boolean }) {
    return (
        <NavLink
            to={to}
            end={exact}
            className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/50'
                    : 'text-slate-400 hover:bg-white/10 hover:text-white'
                }`
            }
        >
            <span className="relative z-10">{icon}</span>
            {isOpen && <span className="font-medium whitespace-nowrap relative z-10">{label}</span>}

            {/* Hover Glow Effect */}
            {!isOpen && (
                <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-50 shadow-xl">
                    {label}
                </div>
            )}
        </NavLink>
    );
}
