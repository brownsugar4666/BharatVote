import { useIdentityStore } from '@/lib/store';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';

export function OnboardingProgress() {
    const { currentStep } = useIdentityStore();

    const steps = [
        { id: 1, label: 'Identity' },
        { id: 2, label: 'Biometric' },
        { id: 3, label: 'Verification' },
        { id: 4, label: 'Consent' },
        { id: 5, label: 'Credential' },
    ];

    return (
        <div className="relative">
            <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-200 dark:bg-gray-700">
                <motion.div
                    className="h-full bg-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5 }}
                />
            </div>

            <div className="relative flex justify-between">
                {steps.map((step) => {
                    const isCompleted = step.id < currentStep;
                    const isCurrent = step.id === currentStep;

                    return (
                        <div key={step.id} className="flex flex-col items-center gap-2">
                            <motion.div
                                className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors z-10 bg-white dark:bg-gray-900",
                                    isCompleted ? "border-blue-500 bg-blue-500 text-white" :
                                        isCurrent ? "border-blue-500 text-blue-500" : "border-gray-300 dark:border-gray-600 text-gray-400"
                                )}
                                initial={false}
                                animate={{ scale: isCurrent ? 1.2 : 1 }}
                            >
                                {isCompleted ? <Check className="w-4 h-4" /> : <span className="text-xs font-bold">{step.id}</span>}
                            </motion.div>
                            <span className={cn(
                                "text-xs font-medium transition-colors",
                                isCurrent ? "text-blue-500" : "text-gray-500"
                            )}>
                                {step.label}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
