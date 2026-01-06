import { useIdentityStore } from '@/lib/store';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Fingerprint } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, type FormEvent } from 'react';

// Sub-components
import BiometricCapture from './BiometricCapture';
import OTPVerification from './OTPVerification';
import ConsentFlow from './ConsentFlow';
import CredentialDisplay from './CredentialDisplay';

export default function IdentityForm() {
    const { currentStep, setStep, setAadhaar } = useIdentityStore();
    const [aadhaarInput, setAadhaarInput] = useState('');
    const [error, setError] = useState('');

    const handleAadhaarSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (aadhaarInput.length !== 12) {
            setError('Please enter a valid 12-digit Aadhaar number');
            return;
        }

        setAadhaar({
            aadhaarSuffix: `XXXX-XXXX-${aadhaarInput.slice(-4)}`,
            name: 'John Doe',
            email: 'john.doe@example.com',
            phone: 'XXXXXX9876'
        });
        setStep(2);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <Card className="w-full max-w-md mx-auto border-t-4 border-t-blue-500 shadow-lg">
                        <CardHeader>
                            <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                                <Fingerprint className="w-6 h-6 text-blue-500" />
                            </div>
                            <CardTitle className="text-center">Enter Aadhaar Details</CardTitle>
                            <CardDescription className="text-center">
                                We'll verify your identity against the centralized registry before generating a ZK-Proof.
                            </CardDescription>
                        </CardHeader>
                        <form onSubmit={handleAadhaarSubmit}>
                            <CardContent className="space-y-4">
                                <div className="space-y-2">
                                    <Label htmlFor="aadhaar">Aadhaar Number</Label>
                                    <Input
                                        id="aadhaar"
                                        placeholder="1234 5678 9012"
                                        maxLength={12}
                                        value={aadhaarInput}
                                        onChange={(e) => {
                                            setAadhaarInput(e.target.value.replace(/[^0-9]/g, ''));
                                            setError('');
                                        }}
                                        className="tracking-widest"
                                    />
                                    {error && <p className="text-xs text-red-500">{error}</p>}
                                </div>
                            </CardContent>
                            <CardFooter>
                                <Button type="submit" className="w-full">Verify & Proceed</Button>
                            </CardFooter>
                        </form>
                    </Card>
                );
            case 2:
                return <BiometricCapture />;
            case 3:
                return <OTPVerification />;
            case 4:
                return <ConsentFlow />;
            case 5:
                return <CredentialDisplay />;
            default:
                return null;
        }
    };

    return (
        <div className="w-full py-8">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    {renderStep()}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
