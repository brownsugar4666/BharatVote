import { useUIStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import {
    ShieldCheck,
    LayoutDashboard,
    Fingerprint,
    FileSearch,
    LogOut,
    Database
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Sidebar() {
    const { sidebarOpen, currentPage, setCurrentPage } = useUIStore();

    const menuItems = [
        { id: 'landing', label: 'Home', icon: ShieldCheck, path: '/' },
        { id: 'onboard', label: 'Identity Onboarding', icon: Fingerprint, path: '/onboard' },
        { id: 'dashboard', label: 'Verification Dashboard', icon: LayoutDashboard, path: '/dashboard' },
        { id: 'audit', label: 'Audit Console', icon: FileSearch, path: '/audit' },
    ];

    return (
        <aside
            className={cn(
                "fixed left-0 top-0 h-screen bg-card border-r border-gray-200/40 dark:border-gray-800/40 z-40 transition-all duration-300 ease-in-out flex flex-col backdrop-blur-xl",
                sidebarOpen ? "w-64 translate-x-0" : "w-20 -translate-x-full md:translate-x-0"
            )}
        >
            <div className="h-16 flex items-center px-6 border-b border-gray-200/40 dark:border-gray-800/40">
                <ShieldCheck className="h-8 w-8 text-primary animate-pulse" />
                <span className={cn(
                    "ml-3 font-bold text-lg tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent duration-300 overflow-hidden whitespace-nowrap",
                    sidebarOpen ? "opacity-100 max-w-full" : "opacity-0 max-w-0 md:hidden"
                )}>
                    IdentityChain
                </span>
            </div>

            <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
                {menuItems.map((item) => (
                    <a
                        key={item.id}
                        href={item.path}
                        className={cn(
                            "flex items-center px-3 py-3 rounded-xl transition-all duration-200 group text-sm font-medium",
                            currentPage === item.id
                                ? "bg-primary/10 text-primary shadow-sm"
                                : "text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-gray-100"
                        )}
                        onClick={() => setCurrentPage(item.id as "landing" | "onboard" | "dashboard" | "audit")}
                    >
                        <item.icon className={cn(
                            "h-5 w-5 shrink-0 transition-transform duration-300",
                            currentPage === item.id ? "scale-110" : "group-hover:scale-110"
                        )} />
                        <span className={cn(
                            "ml-3 transition-all duration-300 overflow-hidden whitespace-nowrap",
                            sidebarOpen ? "opacity-100 w-auto" : "opacity-0 w-0 md:hidden"
                        )}>
                            {item.label}
                        </span>

                        {currentPage === item.id && sidebarOpen && (
                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-primary" />
                        )}
                    </a>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-200/40 dark:border-gray-800/40 space-y-2">
                <div className={cn(
                    "p-4 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-primary/20",
                    !sidebarOpen && "hidden md:block p-2"
                )}>
                    <div className="flex items-center gap-3">
                        <Database className="h-4 w-4 text-primary" />
                        {sidebarOpen && <span className="text-xs font-semibold text-primary">Node Status: Active</span>}
                    </div>
                </div>

                <Button
                    variant="ghost"
                    className={cn(
                        "w-full justify-start text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 hover:text-red-600",
                        !sidebarOpen && "justify-center px-0"
                    )}
                >
                    <LogOut className="h-5 w-5" />
                    {sidebarOpen && <span className="ml-3">Disconnect</span>}
                </Button>
            </div>
        </aside>
    );
}
