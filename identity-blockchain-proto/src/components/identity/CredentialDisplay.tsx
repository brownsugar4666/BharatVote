import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useIdentityStore } from '@/lib/store';
import { CheckCircle, Download, Share2 } from 'lucide-react';

export default function CredentialDisplay() {
    const { credential } = useIdentityStore();

    if (!credential) return null;

    return (
        <Card className="w-full max-w-2xl mx-auto border-t-4 border-t-green-500 shadow-lg">
            <CardHeader>
                <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <CardTitle className="text-center text-2xl">Identity Verified</CardTitle>
                <CardDescription className="text-center">
                    Your Zero-Knowledge Credential has been generated and stored locally.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-500 block text-xs uppercase tracking-wider">Credential ID</span>
                        <span className="font-mono text-xs break-all">{credential.id}</span>
                    </div>
                    <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-500 block text-xs uppercase tracking-wider">Type</span>
                        <span className="font-semibold">{credential.type}</span>
                    </div>
                    <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-500 block text-xs uppercase tracking-wider">Issuer</span>
                        <span className="font-mono text-xs">{credential.issuer}</span>
                    </div>
                    <div className="p-3 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <span className="text-gray-500 block text-xs uppercase tracking-wider">Expires</span>
                        <span>{new Date(credential.expiresAt).toLocaleDateString()}</span>
                    </div>
                </div>

                <div>
                    <h4 className="text-sm font-semibold mb-2">ZKP Proof Data</h4>
                    <div className="bg-slate-950 text-slate-50 p-4 rounded-lg overflow-x-auto text-xs font-mono">
                        <pre>{JSON.stringify(JSON.parse(credential.proof), null, 2)}</pre>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex gap-3">
                <Button variant="outline" className="flex-1">
                    <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
                <Button className="flex-1 bg-green-600 hover:bg-green-700">
                    <Download className="mr-2 h-4 w-4" /> Download
                </Button>
            </CardFooter>
        </Card>
    );
}
