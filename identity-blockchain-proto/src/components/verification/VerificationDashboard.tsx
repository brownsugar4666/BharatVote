import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useVerificationStore, useBlockchainStore } from '@/lib/store';
import { blockchainSimulator } from '@/lib/mocks/blockchain';
import { anomalyDetector } from '@/lib/mocks/anomaly';
import type { Transaction } from '@/lib/types';
import { AlertCircle, ShieldCheck, Activity } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
    { name: '00:00', verifications: 12 },
    { name: '04:00', verifications: 8 },
    { name: '08:00', verifications: 45 },
    { name: '12:00', verifications: 92 },
    { name: '16:00', verifications: 68 },
    { name: '20:00', verifications: 34 },
];

export default function VerificationDashboard() {
    const { alerts, addAlert, verificationHistory, addVerificationRecord } = useVerificationStore();
    const { addTransaction } = useBlockchainStore();

    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() < 0.3) {
                const tx: Transaction = {
                    id: crypto.randomUUID(),
                    from: 'did:ethr:0xUser',
                    to: 'did:ethr:0xVerifier',
                    type: 'credential_verify',
                    data: { amount: Math.random() * 1000 },
                    timestamp: Date.now(),
                    status: 'confirmed',
                    gasUsed: 21000
                };

                addTransaction(tx);
                blockchainSimulator.addTransaction(tx);
                addVerificationRecord(tx);

                anomalyDetector.addTransaction(tx);
                const newAlerts = anomalyDetector.detectAnomalies(tx);
                newAlerts.forEach(addAlert);
            }
        }, 2000);

        return () => clearInterval(interval);
    }, [addTransaction, addVerificationRecord, addAlert]);

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Total Verifications</CardTitle>
                        <ShieldCheck className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{verificationHistory.length + 1245}</div>
                        <p className="text-xs text-gray-500">+20.1% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Active Anomalies</CardTitle>
                        <AlertCircle className="h-4 w-4 text-red-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{alerts.length}</div>
                        <p className="text-xs text-gray-500">Requires attention</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-sm font-medium">Avg Response Time</CardTitle>
                        <Activity className="h-4 w-4 text-blue-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1.2s</div>
                        <p className="text-xs text-gray-500">-0.1s improvement</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Verification Volume</CardTitle>
                        <CardDescription>Daily verification requests stats</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats}>
                                <XAxis dataKey="name" fontSize={12} stroke="#888888" tickLine={false} axisLine={false} />
                                <YAxis fontSize={12} stroke="#888888" tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: 'none', borderRadius: '8px', color: '#fff' }}
                                />
                                <Bar dataKey="verifications" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>

                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Anomaly Feed</CardTitle>
                        <CardDescription>Real-time fraud detection alerts</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 max-h-[300px] overflow-y-auto">
                        {alerts.length === 0 ? (
                            <div className="text-center text-gray-500 py-8">
                                No active anomalies detected. System secure.
                            </div>
                        ) : (
                            alerts.map((alert) => (
                                <Alert key={alert.id} variant={alert.severity === 'critical' ? 'destructive' : 'default'} className="border-l-4">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertTitle className="capitalize">{alert.type.replace('_', ' ')}</AlertTitle>
                                    <AlertDescription className="text-xs flex justify-between mt-1">
                                        <span>{alert.message}</span>
                                        <span className="font-mono">{new Date(alert.detectedAt).toLocaleTimeString()}</span>
                                    </AlertDescription>
                                </Alert>
                            ))
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
