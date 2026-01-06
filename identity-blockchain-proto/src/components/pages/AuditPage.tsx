import MainLayout from '@/components/layout/MainLayout';
import AuditConsole from '@/components/audit/AuditConsole';

export default function AuditPage() {
    return (
        <MainLayout>
            <div className="space-y-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Audit Console</h1>
                    <p className="text-gray-500 dark:text-gray-400">Detailed logs of smart contract interactions and system integrity.</p>
                </div>

                <AuditConsole />
            </div>
        </MainLayout>
    );
}
