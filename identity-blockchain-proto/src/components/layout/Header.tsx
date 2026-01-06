import { Bell, Search, Sun, Moon, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useUIStore } from '@/lib/store';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
    const { toggleDarkMode, sidebarOpen, setSidebarOpen, notifications } = useUIStore();

    return (
        <header className="h-16 border-b border-gray-200/40 dark:border-gray-800/40 backdrop-blur-md bg-white/80 dark:bg-gray-900/80 sticky top-0 z-50 px-6 flex items-center justify-between">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                    <Menu className="h-5 w-5" />
                </Button>
                <div className="relative hidden md:block w-72">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                        placeholder="Search transactions, blocks..."
                        className="pl-9 h-9 bg-gray-100 dark:bg-gray-800 border-transparent focus:bg-white dark:focus:bg-gray-900 focus:border-blue-500/50 transition-all font-sans"
                    />
                </div>
            </div>

            <div className="flex items-center gap-3">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleDarkMode}
                    className="relative overflow-hidden group"
                >
                    <Sun className="h-5 w-5 absolute transition-all duration-300 rotate-0 scale-100 dark:-rotate-90 dark:scale-0" />
                    <Moon className="h-5 w-5 absolute transition-all duration-300 rotate-90 scale-0 dark:rotate-0 dark:scale-100" />
                </Button>

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="h-5 w-5" />
                            {notifications.length > 0 && (
                                <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center text-[10px]">
                                    {notifications.length}
                                </Badge>
                            )}
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-80 p-0">
                        <div className="p-4 border-b">
                            <h4 className="font-semibold text-sm">Notifications</h4>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto">
                            {notifications.length === 0 ? (
                                <div className="p-4 text-center text-gray-500 text-sm">
                                    No new notifications
                                </div>
                            ) : (
                                notifications.map((n) => (
                                    <div key={n.id} className="p-3 border-b hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer text-sm">
                                        <p className="font-medium">{n.message}</p>
                                        <span className="text-xs text-gray-500 mt-1 block">Just now</span>
                                    </div>
                                ))
                            )}
                        </div>
                    </DropdownMenuContent>
                </DropdownMenu>

                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-blue-400 to-purple-500 border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                    JD
                </div>
            </div>
        </header>
    );
}
