import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useIdentityStore } from '@/lib/store';
import { Loader2, KeyRound } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function OTPVerification() {
    const { otp, setOTP, setStep, setLoading, isLoading } = useIdentityStore();
    const [inputCode, setInputCode] = useState('');
    const [timeLeft, setTimeLeft] = useState(30);

    useEffect(() => {
        if (!otp) {
            const code = Math.floor(100000 + Math.random() * 900000).toString();
            console.log('DEV ONLY - OTP Code:', code);
            setOTP({
                code,
                sentAt: Date.now(),
                expiresAt: Date.now() + 300000,
                attempts: 0
            });
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [otp, setOTP]);

    const handleVerify = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1500));

        if (otp && inputCode === otp.code) {
            setStep(4);
        } else {
            alert('Invalid OTP. Check console for code (Dev mode).');
        }
        setLoading(false);
    };

    const handleResend = () => {
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        console.log('DEV ONLY - New OTP Code:', code);
        setOTP({
            code,
            sentAt: Date.now(),
            expiresAt: Date.now() + 300000,
            attempts: 0
        });
        setTimeLeft(30);
    };

    return (
        <Card className="w-full max-w-md mx-auto border-t-4 border-t-blue-500 shadow-lg">
            <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                    <KeyRound className="w-6 h-6 text-blue-500" />
                </div>
                <CardTitle className="text-center">Verify Identity</CardTitle>
                <CardDescription className="text-center">
                    Enter the 6-digit code sent to your registered mobile number linked with Aadhaar.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Alert className="bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800">
                    <AlertDescription className="text-xs text-center text-blue-600 dark:text-blue-400 font-mono">
                        DEV MODE: Check console for OTP code
                    </AlertDescription>
                </Alert>

                <div className="flex justify-center gap-2">
                    <Input
                        className="text-center text-2xl tracking-[0.5em] font-mono h-14"
                        maxLength={6}
                        placeholder="000000"
                        value={inputCode}
                        onChange={(e) => setInputCode(e.target.value.replace(/[^0-9]/g, ''))}
                    />
                </div>

                <div className="text-center text-sm text-gray-500">
                    {timeLeft > 0 ? (
                        <span>Resend code in {timeLeft}s</span>
                    ) : (
                        <button onClick={handleResend} className="text-blue-500 hover:underline">
                            Resend Code
                        </button>
                    )}
                </div>
            </CardContent>
            <CardFooter>
                <Button
                    className="w-full"
                    onClick={handleVerify}
                    disabled={isLoading || inputCode.length !== 6}
                >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Verify & Proceed
                </Button>
            </CardFooter>
        </Card>
    );
}
