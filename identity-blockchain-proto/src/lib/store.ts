import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import {
    IdentityState,
    Block,
    Transaction,
    ConsensusNode,
    AnomalyAlert,
    UIState,
    Notification,
    ZKPCredential,
} from './types';

// ==================== IDENTITY STORE ====================

interface IdentityStore extends IdentityState {
    // Actions
    setAadhaar: (aadhaar: IdentityState['aadhaar']) => void;
    setBiometric: (biometric: IdentityState['biometric']) => void;
    setOTP: (otp: IdentityState['otp']) => void;
    setConsent: (consent: IdentityState['consent']) => void;
    setCredential: (credential: ZKPCredential | null) => void;
    setStep: (step: IdentityState['currentStep']) => void;
    setError: (error: string | null) => void;
    setLoading: (loading: boolean) => void;
    resetIdentity: () => void;
}

export const useIdentityStore = create<IdentityStore>()(
    devtools(
        persist(
            (set) => ({
                currentStep: 1,
                aadhaar: null,
                biometric: null,
                otp: null,
                consent: null,
                credential: null,
                error: null,
                isLoading: false,

                setAadhaar: (aadhaar) => set({ aadhaar }),
                setBiometric: (biometric) => set({ biometric }),
                setOTP: (otp) => set({ otp }),
                setConsent: (consent) => set({ consent }),
                setCredential: (credential) => set({ credential }),
                setStep: (currentStep) => set({ currentStep }),
                setError: (error) => set({ error }),
                setLoading: (isLoading) => set({ isLoading }),
                resetIdentity: () => set({
                    currentStep: 1,
                    aadhaar: null,
                    biometric: null,
                    otp: null,
                    consent: null,
                    credential: null,
                    error: null,
                    isLoading: false,
                }),
            }),
            {
                name: 'identity-store',
                partialize: (state) => ({
                    credential: state.credential,
                    aadhaar: state.aadhaar,
                }), // Only persist sensitive data
            }
        )
    )
);

// ==================== BLOCKCHAIN STORE ====================

interface BlockchainStore {
    // State
    blocks: Block[];
    transactions: Transaction[];
    consensusNodes: ConsensusNode[];

    // Actions
    addBlock: (block: Block) => void;
    addTransaction: (tx: Transaction) => void;
    updateTransaction: (id: string, updates: Partial<Transaction>) => void;
    setConsensusNodes: (nodes: ConsensusNode[]) => void;
    updateNodeStatus: (nodeId: string, status: ConsensusNode['status']) => void;
    resetBlockchain: () => void;
}

export const useBlockchainStore = create<BlockchainStore>()(
    devtools(
        persist(
            (set) => ({
                blocks: [],
                transactions: [],
                consensusNodes: [],

                addBlock: (block) =>
                    set((state) => ({ blocks: [...state.blocks, block] })),

                addTransaction: (tx) =>
                    set((state) => ({ transactions: [...state.transactions, tx] })),

                updateTransaction: (id, updates) =>
                    set((state) => ({
                        transactions: state.transactions.map((tx) =>
                            tx.id === id ? { ...tx, ...updates } : tx
                        ),
                    })),

                setConsensusNodes: (nodes) => set({ consensusNodes: nodes }),

                updateNodeStatus: (nodeId, status) =>
                    set((state) => ({
                        consensusNodes: state.consensusNodes.map((node) =>
                            node.id === nodeId ? { ...node, status } : node
                        ),
                    })),

                resetBlockchain: () =>
                    set({ blocks: [], transactions: [], consensusNodes: [] }),
            }),
            {
                name: 'blockchain-store',
            }
        )
    )
);

// ==================== VERIFICATION STORE ====================

interface VerificationStore {
    // State
    alerts: AnomalyAlert[];
    verificationHistory: Transaction[];

    // Actions
    addAlert: (alert: AnomalyAlert) => void;
    dismissAlert: (alertId: string) => void;
    clearAlerts: () => void;
    addVerificationRecord: (tx: Transaction) => void;
}

export const useVerificationStore = create<VerificationStore>()(
    devtools(
        persist(
            (set) => ({
                alerts: [],
                verificationHistory: [],

                addAlert: (alert) =>
                    set((state) => ({ alerts: [alert, ...state.alerts] })),

                dismissAlert: (alertId) =>
                    set((state) => ({
                        alerts: state.alerts.filter((a) => a.id !== alertId),
                    })),

                clearAlerts: () => set({ alerts: [] }),

                addVerificationRecord: (tx) =>
                    set((state) => ({
                        verificationHistory: [tx, ...state.verificationHistory],
                    })),
            }),
            {
                name: 'verification-store',
            }
        )
    )
);

// ==================== UI STORE ====================

interface UIStoreState extends UIState {
    // Actions
    setDarkMode: (isDarkMode: boolean) => void;
    toggleDarkMode: () => void;
    setSidebarOpen: (open: boolean) => void;
    setCurrentPage: (page: UIState['currentPage']) => void;
    addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void;
    removeNotification: (id: string) => void;
    openModal: (modalId: string) => void;
    closeModal: (modalId: string) => void;
}

export const useUIStore = create<UIStoreState>()(
    devtools(
        persist(
            (set) => ({
                currentPage: 'landing',
                isDarkMode: false,
                sidebarOpen: true,
                notifications: [],
                modals: {},

                setDarkMode: (isDarkMode) => {
                    set({ isDarkMode });
                    if (isDarkMode) {
                        document.documentElement.classList.add('dark');
                    } else {
                        document.documentElement.classList.remove('dark');
                    }
                },

                toggleDarkMode: () =>
                    set((state) => {
                        const newMode = !state.isDarkMode;
                        if (newMode) {
                            document.documentElement.classList.add('dark');
                        } else {
                            document.documentElement.classList.remove('dark');
                        }
                        return { isDarkMode: newMode };
                    }),

                setSidebarOpen: (open) => set({ sidebarOpen: open }),
                setCurrentPage: (page) => set({ currentPage: page }),

                addNotification: (notification) =>
                    set((state) => ({
                        notifications: [
                            {
                                ...notification,
                                id: Math.random().toString(36),
                                createdAt: Date.now(),
                            },
                            ...state.notifications,
                        ],
                    })),

                removeNotification: (id) =>
                    set((state) => ({
                        notifications: state.notifications.filter((n) => n.id !== id),
                    })),

                openModal: (modalId) =>
                    set((state) => ({
                        modals: { ...state.modals, [modalId]: true },
                    })),

                closeModal: (modalId) =>
                    set((state) => ({
                        modals: { ...state.modals, [modalId]: false },
                    })),
            }),
            {
                name: 'ui-store',
            }
        )
    )
);
