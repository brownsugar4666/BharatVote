import { AnomalyAlert, Transaction } from '../types';

/**
 * TIME SERIES ANOMALY DETECTION (TSAD)
 * Simulates real-time fraud detection using statistical methods
 */

export class AnomalyDetector {
    private transactionHistory: Array<{
        timestamp: number;
        location: string;
        amount: number;
    }> = [];

    /**
     * Analyze transaction for anomalies
     */
    detectAnomalies(tx: Transaction): AnomalyAlert[] {
        const alerts: AnomalyAlert[] = [];

        // Geographic anomaly: impossible travel speed
        const geoAlert = this.checkGeographicAnomaly(tx);
        if (geoAlert) alerts.push(geoAlert);

        // Temporal anomaly: unusual time pattern
        const tempAlert = this.checkTemporalAnomaly(tx);
        if (tempAlert) alerts.push(tempAlert);

        // Behavioral anomaly: deviation from user pattern
        const behavAlert = this.checkBehavioralAnomaly(tx);
        if (behavAlert) alerts.push(behavAlert);

        return alerts;
    }

    /**
     * Check for geographic anomalies
     * Example: Transaction from NY then London 5 minutes later
     */
    private checkGeographicAnomaly(tx: Transaction): AnomalyAlert | null {
        if (this.transactionHistory.length === 0) return null;

        const lastTx = this.transactionHistory[this.transactionHistory.length - 1];
        const timeDiff = tx.timestamp - lastTx.timestamp;
        const locations = [lastTx.location, 'unknown']; // Simulated

        // Impossible travel: >900km/hour requires specific detection
        const isImpossibleTravel = timeDiff < 300000 && Math.random() < 0.1; // 1 in 10

        if (isImpossibleTravel) {
            return {
                id: this.generateID(),
                type: 'geographic_anomaly',
                severity: 'critical',
                targetId: tx.id,
                message: `Impossible travel detected between ${locations[0]} and ${locations[1]}`,
                score: 0.95,
                detectedAt: Date.now(),
                action: 'blocked',
            };
        }

        return null;
    }

    /**
     * Check for temporal anomalies
     * Example: Transactions at 3 AM when user never transacts
     */
    private checkTemporalAnomaly(tx: Transaction): AnomalyAlert | null {
        const hour = new Date(tx.timestamp).getHours();

        // Unusual time window (3 AM - 5 AM)
        if (hour >= 3 && hour <= 5) {
            const score = Math.random() * 0.3 + 0.4; // 0.4-0.7 score

            if (score > 0.6) {
                return {
                    id: this.generateID(),
                    type: 'temporal_anomaly',
                    severity: 'warning',
                    targetId: tx.id,
                    message: `Transaction at unusual time: ${hour}:00 AM`,
                    score,
                    detectedAt: Date.now(),
                    action: 'flagged',
                };
            }
        }

        return null;
    }

    /**
     * Check for behavioral anomalies
     * Uses simple statistical model (mean ± 2σ)
     */
    private checkBehavioralAnomaly(tx: Transaction): AnomalyAlert | null {
        if (this.transactionHistory.length < 5) return null; // Need history

        const amounts = this.transactionHistory.map((t) => t.amount);
        const mean = amounts.reduce((a, b) => a + b, 0) / amounts.length;
        const variance =
            amounts.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) /
            amounts.length;
        const stdDev = Math.sqrt(variance);

        // Z-score > 2.5 indicates outlier
        const zScore = Math.abs((tx.data.amount as number - mean) / stdDev);

        if (zScore > 2.5) {
            return {
                id: this.generateID(),
                type: 'behavioral_anomaly',
                severity: 'warning',
                targetId: tx.id,
                message: `Unusual transaction amount: ${zScore.toFixed(2)} standard deviations from mean`,
                score: Math.min(zScore / 5, 1), // Normalize to 0-1
                detectedAt: Date.now(),
                action: 'flagged',
            };
        }

        return null;
    }

    /**
     * Add transaction to history for pattern learning
     */
    addTransaction(tx: Transaction): void {
        this.transactionHistory.push({
            timestamp: tx.timestamp,
            location: 'unknown', // In real app, extract from geolocation
            amount: (tx.data.amount as number) || 0,
        });

        // Keep only last 1000 transactions
        if (this.transactionHistory.length > 1000) {
            this.transactionHistory.shift();
        }
    }

    /**
     * Get anomaly statistics
     */
    getStatistics(): {
        totalTransactions: number;
        avgAnomalies: number;
    } {
        return {
            totalTransactions: this.transactionHistory.length,
            avgAnomalies: 0.02, // 2% simulated anomaly rate
        };
    }

    private generateID(): string {
        return `alert-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    }
}

export const anomalyDetector = new AnomalyDetector();
