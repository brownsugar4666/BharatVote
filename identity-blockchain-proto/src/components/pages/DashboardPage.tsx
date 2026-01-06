import MainLayout from '@/components/layout/MainLayout';
import VerificationDashboard from '@/components/verification/VerificationDashboard';

export default function DashboardPage() {
    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Verification Dashboard</h1>
                        <p className="text-gray-500 dark:text-gray-400">Real-time monitoring of identity verifications and fraud alerts.</p>
                    </div>
                </div>

                <VerificationDashboard />
            </div>
        </MainLayout>
    );
}
