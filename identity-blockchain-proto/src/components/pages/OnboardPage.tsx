import MainLayout from '@/components/layout/MainLayout';
import IdentityForm from '@/components/identity/IdentityForm';
import { OnboardingProgress } from '@/components/identity/OnboardingProgress';

export default function OnboardPage() {
    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto space-y-8">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight">Identity Verification</h1>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Complete the steps below to generate your ZK-Proof credential.</p>
                    </div>
                </div>

                <OnboardingProgress />

                <div className="mt-8">
                    <IdentityForm />
                </div>
            </div>
        </MainLayout>
    );
}
