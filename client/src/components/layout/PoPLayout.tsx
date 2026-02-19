import { Outlet, NavLink } from 'react-router-dom';
import VoiceAssistant from '../VoiceAssistant';
import { LayoutDashboard, FileText, UserCheck, Bell, Search, User, LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function PoPLayout() {
    const [isSidebarOpen, setSidebarOpen] = useState(true);

    return (
        <div className="min-h-screen bg-slate-50 flex font-sans">
            {/* Sidebar */}
            <aside className={`bg-slate-900 text-white transition-all duration-300 ease-in-out z-20 flex flex-col ${isSidebarOpen ? 'w-72' : 'w-20'} fixed h-full shadow-2xl`}>
                <div className="h-20 flex items-center px-6 border-b border-slate-800">
                    <div className="h-10 w-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-indigo-900/50 shrink-0">
                        P
                    </div>
                    {isSidebarOpen && (
                        <div className="ml-3 animate-in fade-in duration-300">
                            <h1 className="text-lg font-bold tracking-tight">NPS Point of Presence</h1>
                            <p className="text-xs text-slate-400">Operator Console</p>
                        </div>
                    )}
                </div>

                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    <NavItem to="/pop" icon={<LayoutDashboard size={20} />} label="Dashboard" isOpen={isSidebarOpen} />
                    <NavItem to="/pop/applications" icon={<FileText size={20} />} label="Pending Applications" isOpen={isSidebarOpen} />
                    <NavItem to="/pop/agents" icon={<UserCheck size={20} />} label="Agent Performance" isOpen={isSidebarOpen} />
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button className="flex items-center gap-3 text-slate-400 hover:text-white hover:bg-slate-800 p-3 rounded-xl w-full transition-all group">
                        <LogOut size={20} className="group-hover:text-red-400 transition-colors" />
                        {isSidebarOpen && <span className="font-medium">Sign Out</span>}
                    </button>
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
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 h-4 w-4 group-focus-within:text-indigo-600 transition-colors" />
                            <input
                                type="text"
                                placeholder="Search Applications..."
                                className="pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-200 focus:ring-4 focus:ring-indigo-50 rounded-xl text-sm w-64 transition-all outline-none"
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
                                <p className="text-sm font-bold text-slate-800">PoP Operator</p>
                                <p className="text-xs text-slate-500">Branch: Delhi-05</p>
                            </div>
                            <div className="h-10 w-10 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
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

function NavItem({ to, icon, label, isOpen }: { to: string; icon: React.ReactNode; label: string; isOpen: boolean }) {
    return (
        <NavLink
            to={to}
            end
            className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${isActive
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`
            }
        >
            <span className="">{icon}</span>
            {isOpen && <span className="font-medium whitespace-nowrap">{label}</span>}
        </NavLink>
    );
}
