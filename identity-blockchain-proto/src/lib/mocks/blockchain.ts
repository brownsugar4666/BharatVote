import { Block, Transaction } from '../types';
import { EventEmitter } from 'eventemitter3';

/**
 * PBFT-LIKE CONSENSUS SIMULATOR
 * Simulates Practical Byzantine Fault Tolerance consensus
 * without actual cryptographic operations
 */

export class BlockchainSimulator extends EventEmitter {
    private blocks: Block[] = [];
    private transactions: Transaction[] = [];
    private nodeCount: number = 4; // Typical consortium has 4+ nodes
    private requiredApprovals: number = Math.ceil((this.nodeCount * 2) / 3) + 1; // 2/3 + 1

    /**
     * Simulate PBFT consensus by collecting votes from mock nodes
     */
    async consensusRound(tx: Transaction): Promise<boolean> {
        const votes: string[] = [];

        // Simulate each node voting on transaction
        for (let i = 0; i < this.nodeCount; i++) {
            // Mock probability of approval (85% with simulated Byzantine fault tolerance)
            const nodeVotes = Math.random() < 0.85;
            if (nodeVotes) {
                votes.push(`node-${i}-${Date.now()}`);
            }
        }

        const consensusAchieved = votes.length >= this.requiredApprovals;
        this.emit('consensus', { tx: tx.id, consensusAchieved, votes });

        return consensusAchieved;
    }

    /**
     * Create a new block with consensus-verified transactions
     */
    async createBlock(transactions: Transaction[]): Promise<Block> {
        // Verify all transactions reach consensus
        const consensusResults = await Promise.all(
            transactions.map((tx) => this.consensusRound(tx))
        );

        const approvedTxs = transactions.filter((_, i) => consensusResults[i]);

        // Generate Merkle root (simplified: hash of tx IDs)
        const txHashes = approvedTxs.map((tx) => this.simpleHash(tx.id));
        const merkleRoot = this.simpleHash(txHashes.join(''));

        const previousHash = this.blocks.length > 0
            ? this.blocks[this.blocks.length - 1].hash
            : '0'.repeat(64);

        const block: Block = {
            height: this.blocks.length,
            hash: this.simpleHash(
                `${previousHash}${merkleRoot}${Date.now()}${Math.random()}`
            ),
            previousHash,
            transactions: approvedTxs,
            timestamp: Date.now(),
            consensusVotes: consensusResults.map(() => `vote-${Math.random()}`),
            merkleRoot,
        };

        this.blocks.push(block);
        this.emit('blockCreated', block);

        return block;
    }

    /**
     * Add transaction to pending pool
     */
    addTransaction(tx: Transaction): string {
        this.transactions.push(tx);
        this.emit('transactionPending', tx);
        return tx.id;
    }

    /**
     * Get pending transactions
     */
    getPendingTransactions(): Transaction[] {
        return [...this.transactions];
    }

    /**
     * Confirm pending transactions (move to block)
     */
    async confirmTransactions(): Promise<Block | null> {
        if (this.transactions.length === 0) return null;

        const block = await this.createBlock(this.transactions);
        this.transactions = []; // Clear pending

        return block;
    }

    /**
     * Get blockchain blocks
     */
    getBlocks(): Block[] {
        return [...this.blocks];
    }

    /**
     * Verify block integrity (simplified)
     */
    verifyBlock(block: Block): boolean {
        // Check previous hash matches
        if (block.height > 0) {
            const prevBlock = this.blocks[block.height - 1];
            if (prevBlock.hash !== block.previousHash) return false;
        }

        // Verify Merkle root
        const txHashes = block.transactions.map((tx) => this.simpleHash(tx.id));
        const calculatedMerkle = this.simpleHash(txHashes.join(''));
        if (calculatedMerkle !== block.merkleRoot) return false;

        return true;
    }

    /**
     * Simplified hash function (NOT cryptographically secure, for demo only)
     */
    private simpleHash(data: string): string {
        let hash = 0;
        for (let i = 0; i < data.length; i++) {
            const char = data.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash; // Convert to 32bit integer
        }
        return Math.abs(hash).toString(16).padStart(64, '0');
    }

    /**
     * Get consensus status (mock)
     */
    getConsensusStatus(): {
        totalNodes: number;
        requiredApprovals: number;
        health: number; // 0-1
    } {
        return {
            totalNodes: this.nodeCount,
            requiredApprovals: this.requiredApprovals,
            health: 0.85, // 85% simulated health
        };
    }
}

// Singleton instance
export const blockchainSimulator = new BlockchainSimulator();
