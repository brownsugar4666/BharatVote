import { useRef, useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIdentityStore } from '@/lib/store';
import { Loader2, Camera, UserCheck } from 'lucide-react';

export default function BiometricCapture() {
    const { setStep, setLoading, isLoading, setBiometric } = useIdentityStore();
    const videoRef = useRef<HTMLVideoElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [isCapturing, setIsCapturing] = useState(false);
    const [scanProgress, setScanProgress] = useState(0);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const handleCapture = () => {
        setIsCapturing(true);
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            setScanProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                completeCapture();
            }
        }, 100);
    };

    const completeCapture = () => {
        setLoading(true);
        setTimeout(() => {
            setBiometric({
                faceDescriptor: Array(128).fill(0).map(() => Math.random()),
                detectionConfidence: 0.98,
                capturedAt: Date.now(),
                deviceFingerprint: 'mock-device-fp'
            });
            setStep(3);
            setLoading(false);
            stopCamera();
        }, 1000);
    };

    return (
        <Card className="w-full max-w-md mx-auto border-t-4 border-t-blue-500 shadow-lg">
            <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                    <UserCheck className="w-6 h-6 text-blue-500" />
                </div>
                <CardTitle className="text-center">Biometric Liveness Check</CardTitle>
                <CardDescription className="text-center">
                    Please look at the camera to verify your identity.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
                <div className="relative w-64 h-64 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 shadow-inner bg-black">
                    {stream ? (
                        <video
                            ref={videoRef}
                            autoPlay
                            muted
                            playsInline
                            className="w-full h-full object-cover transform scale-x-[-1]"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Camera className="w-12 h-12 opacity-50" />
                        </div>
                    )}

                    {isCapturing && (
                        <div className="absolute inset-0 bg-blue-500/20 z-10 grid place-items-center">
                            <div className="w-full h-full border-4 border-green-500 rounded-full animate-pulse"></div>
                        </div>
                    )}
                </div>

                {isCapturing && (
                    <div className="w-64 space-y-2">
                        <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-500 transition-all duration-100"
                                style={{ width: `${scanProgress}%` }}
                            />
                        </div>
                        <p className="text-xs text-center text-gray-500">Scanning facial geometry...</p>
                    </div>
                )}
            </CardContent>
            <CardFooter>
                {!isCapturing && !isLoading && (
                    <Button
                        className="w-full"
                        onClick={handleCapture}
                        disabled={!stream}
                    >
                        Start Scan
                    </Button>
                )}
                {isLoading && (
                    <Button disabled className="w-full">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
