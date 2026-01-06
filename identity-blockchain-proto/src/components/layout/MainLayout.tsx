import Header from './Header';
import Sidebar from './Sidebar';
import { useUIStore } from '@/lib/store';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface MainLayoutProps {
    children: ReactNode;
    className?: string;
}

export default function MainLayout({ children, className }: MainLayoutProps) {
    const { sidebarOpen } = useUIStore();

    return (
        <div className={cn("min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex transition-colors duration-300", className)}>
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content Area */}
            <div
                className={cn(
                    "flex-1 flex flex-col transition-all duration-300 ease-in-out",
                    sidebarOpen ? "ml-64" : "ml-0 md:ml-20"
                )}
            >
                <Header />

                <main className="flex-1 p-6 z-10 relative overflow-hidden">
                    {/* Animated Background Elements */}
                    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
                        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-100/30 blur-[100px] dark:bg-blue-900/20" />
                        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-100/30 blur-[100px] dark:bg-purple-900/20" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="h-full"
                    >
                        {children}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
