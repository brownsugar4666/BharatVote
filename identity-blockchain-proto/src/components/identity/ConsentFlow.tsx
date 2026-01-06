import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useIdentityStore } from '@/lib/store';
import { FileSignature, Loader2 } from 'lucide-react';
import { useState } from 'react';

export default function ConsentFlow() {
    const { setStep, setLoading, isLoading, setCredential } = useIdentityStore();
    const [agreed, setAgreed] = useState(false);

    const handleSign = async () => {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 2000));

        const mockCredential = {
            id: crypto.randomUUID(),
            proof: JSON.stringify({ pi_a: [], pi_b: [], pi_c: [] }),
            publicInputs: ['0x123...'],
            type: 'identity' as const,
            issuedAt: Date.now(),
            expiresAt: Date.now() + 86400000,
            issuer: 'did:ethr:0xIssuer',
            verified: true
        };

        setCredential(mockCredential);
        setStep(5);
        setLoading(false);
    };

    return (
        <Card className="w-full max-w-lg mx-auto border-t-4 border-t-blue-500 shadow-lg">
            <CardHeader>
                <div className="mx-auto w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4">
                    <FileSignature className="w-6 h-6 text-blue-500" />
                </div>
                <CardTitle className="text-center">Data Consent</CardTitle>
                <CardDescription className="text-center">
                    Authorize the generation of a Zero-Knowledge Proof credential.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-sm space-y-3 border h-60 overflow-y-auto">
                    <h4 className="font-semibold">Terms of Service</h4>
                    <p>I hereby authorize IdentityConsortium to process my masked Aadhaar identity for the purpose of generating a cryptographic proof.</p>
                    <p>I understand that:</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li>My raw biometric data is processed locally and never leaves this device.</li>
                        <li>Only the Zero-Knowledge Proof is stored on the mocked blockchain.</li>
                        <li>I can revoke this credential at any time.</li>
                    </ul>
                    <p>By signing, I verify that I am the owner of this identity.</p>
                </div>

                <div className="flex items-center space-x-2">
                    <Checkbox id="terms" checked={agreed} onCheckedChange={(c) => setAgreed(!!c)} />
                    <Label htmlFor="terms" className="text-sm font-medium leading-none">
                        I accept the terms and consent to ZKP generation
                    </Label>
                </div>
            </CardContent>
            <CardFooter>
                <Button
                    className="w-full"
                    onClick={handleSign}
                    disabled={isLoading || !agreed}
                >
                    {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                    Sign & Generate Credential
                </Button>
            </CardFooter>
        </Card>
    );
}
