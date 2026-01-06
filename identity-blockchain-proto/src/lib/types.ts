/**
 * CORE TYPE DEFINITIONS FOR IDENTITY BLOCKCHAIN PROTO
 */

// ==================== IDENTITY TYPES ====================

export interface AadhaarMasked {
    /** Last 4 digits of Aadhaar (e.g., "XXXX-XXXX-1234") */
    aadhaarSuffix: string;
    /** User's full name */
    name: string;
    /** User's email */
    email: string;
    /** User's phone number (masked or full) */
    phone: string;
}

export interface BiometricData {
    /** Face descriptor (face-api.js 128-dim vector) */
    faceDescriptor: number[];
    /** Face detection confidence (0-1) */
    detectionConfidence: number;
    /** Timestamp of capture */
    capturedAt: number;
    /** Device fingerprint (canvas/webgl) */
    deviceFingerprint: string;
}

export interface OTPData {
    /** OTP code (6 digits, simulated) */
    code: string;
    /** Timestamp when OTP was sent */
    sentAt: number;
    /** OTP expiration time (ms) */
    expiresAt: number;
    /** Attempt count */
    attempts: number;
}

export interface ConsentSignature {
    /** Canvas drawing (base64 image) */
    signatureImage: string;
    /** Timestamp of signature */
    signedAt: number;
    /** Consent agreement hash */
    agreementHash: string;
    /** IP address (simulated geolocation) */
    ipAddress: string;
    /** User agent string */
    userAgent: string;
}

export interface ZKPCredential {
    /** Unique credential ID (UUID v4) */
    id: string;
    /** ZKP proof (JSON serialized snarkjs proof) */
    proof: string;
    /** Public input (commitments) */
    publicInputs: string[];
    /** Credential type (e.g., "identity", "eligibility") */
    type: 'identity' | 'eligibility' | 'consent';
    /** Issuance timestamp */
    issuedAt: number;
    /** Expiration timestamp */
    expiresAt: number;
    /** Issuer DID (simulated) */
    issuer: string;
    /** Verification status */
    verified: boolean;
}

export interface IdentityState {
    /** Current onboarding step (1-5) */
    currentStep: 1 | 2 | 3 | 4 | 5;
    /** Aadhaar masked input */
    aadhaar: AadhaarMasked | null;
    /** Biometric data */
    biometric: BiometricData | null;
    /** OTP verification */
    otp: OTPData | null;
    /** Consent signature */
    consent: ConsentSignature | null;
    /** Generated ZKP credential */
    credential: ZKPCredential | null;
    /** Error message (if any) */
    error: string | null;
    /** Loading state */
    isLoading: boolean;
}

// ==================== BLOCKCHAIN TYPES ====================

export interface Block {
    /** Block number/height */
    height: number;
    /** Block hash (simulated SHA-256) */
    hash: string;
    /** Previous block hash */
    previousHash: string;
    /** List of transactions in block */
    transactions: Transaction[];
    /** Block timestamp */
    timestamp: number;
    /** PBFT consensus votes (node signatures) */
    consensusVotes: string[];
    /** Root hash of transactions (Merkle tree) */
    merkleRoot: string;
}

export interface Transaction {
    /** Transaction ID (UUID) */
    id: string;
    /** From identity (credential holder) */
    from: string;
    /** To identity (verifier) */
    to: string;
    /** Transaction type */
    type: 'credential_issue' | 'credential_verify' | 'consent_sign';
    /** Transaction data (JSON) */
    data: Record<string, unknown>;
    /** Transaction timestamp */
    timestamp: number;
    /** Transaction status */
    status: 'pending' | 'confirmed' | 'failed';
    /** Gas used (simulated) */
    gasUsed: number;
}

export interface ConsensusNode {
    /** Node ID */
    id: string;
    /** Node status */
    status: 'healthy' | 'degraded' | 'offline';
    /** Number of pending transactions */
    pendingTxCount: number;
    /** Blocks validated */
    blocksValidated: number;
    /** Last heartbeat timestamp */
    lastHeartbeat: number;
}

export interface StorageObject {
    /** IPFS-like content hash */
    hash: string;
    /** Object content (encrypted) */
    content: string;
    /** Content type (mime) */
    contentType: string;
    /** Size in bytes */
    size: number;
    /** Storage timestamp */
    storedAt: number;
}

// ==================== VERIFICATION TYPES ====================

export interface VerificationRequest {
    /** Request ID */
    id: string;
    /** Credential to verify */
    credentialId: string;
    /** Verifier identity */
    verifier: string;
    /** Request timestamp */
    requestedAt: number;
    /** Request status */
    status: 'pending' | 'verified' | 'rejected' | 'expired';
    /** Proof of verification (if verified) */
    proof?: string;
}

export interface AnomalyAlert {
    /** Alert ID */
    id: string;
    /** Alert type */
    type: 'geographic_anomaly' | 'temporal_anomaly' | 'behavioral_anomaly' | 'fraud_detected';
    /** Severity level */
    severity: 'info' | 'warning' | 'critical';
    /** Transaction/credential ID associated */
    targetId: string;
    /** Alert message */
    message: string;
    /** Anomaly score (0-1) */
    score: number;
    /** Alert timestamp */
    detectedAt: number;
    /** Action taken */
    action?: 'flagged' | 'blocked' | 'manual_review';
}

export interface AuditRecord {
    /** Audit ID */
    id: string;
    /** Smart contract code (display only) */
    contractCode: string;
    /** Audit timestamp */
    auditedAt: number;
    /** Audit result */
    result: 'passed' | 'warned' | 'failed';
    /** Issues found */
    issues: string[];
    /** Recommendations */
    recommendations: string[];
}

// ==================== API RESPONSE TYPES ====================

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    timestamp: number;
}

export interface BatchResult<T> {
    results: T[];
    successCount: number;
    errorCount: number;
    errors: string[];
}

// ==================== UI STATE TYPES ====================

export interface UIState {
    /** Current page/tab */
    currentPage: 'landing' | 'onboard' | 'dashboard' | 'audit';
    /** Dark mode enabled */
    isDarkMode: boolean;
    /** Sidebar visible */
    sidebarOpen: boolean;
    /** Active notifications */
    notifications: Notification[];
    /** Modal state */
    modals: Record<string, boolean>;
}

export interface Notification {
    /** Notification ID */
    id: string;
    /** Message */
    message: string;
    /** Type */
    type: 'success' | 'error' | 'warning' | 'info';
    /** Duration (ms) */
    duration: number;
    /** Timestamp */
    createdAt: number;
}

// ==================== UTILITY TYPES ====================

export type Maybe<T> = T | null | undefined;

export interface PaginatedResult<T> {
    items: T[];
    total: number;
    page: number;
    pageSize: number;
    hasMore: boolean;
}
