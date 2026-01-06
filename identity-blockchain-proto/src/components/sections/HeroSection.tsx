import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShieldCheck, Lock, Activity } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 px-6 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary-500/20 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                        </span>
                        Live Prototype
                    </div>

                    <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-tight">
                        Decentralized <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-500">
                            Identity Verification
                        </span>
                    </h1>

                    <p className="text-lg text-muted-foreground max-w-lg">
                        Secure, privacy-preserving KYC using Zero-Knowledge Proofs and AI-driven fraud detection. No central database. Full user control.
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <Button size="lg" className="rounded-full px-8 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20" asChild>
                            <a href="/onboard">
                                Start Verification <ArrowRight className="ml-2 h-4 w-4" />
                            </a>
                        </Button>
                        <Button size="lg" variant="outline" className="rounded-full px-8 border-white/20 hover:bg-white/5 backdrop-blur-sm" asChild>
                            <a href="/dashboard">
                                View Dashboard
                            </a>
                        </Button>
                    </div>

                    <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
                        <div>
                            <div className="text-2xl font-bold">100%</div>
                            <div className="text-sm text-muted-foreground">Privacy Preserved</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold">&lt; 2s</div>
                            <div className="text-sm text-muted-foreground">Verification Time</div>
                        </div>
                        <div>
                            <div className="text-2xl font-bold">Zero</div>
                            <div className="text-sm text-muted-foreground">Data Storage</div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative"
                >
                    <div className="relative z-10 bg-glass border border-white/10 rounded-2xl p-6 shadow-2xl backdrop-blur-xl">
                        {/* Mock UI Card */}
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center border border-white/10">
                                    <ShieldCheck className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <div className="h-2 w-24 bg-white/20 rounded mb-1"></div>
                                    <div className="h-2 w-16 bg-white/10 rounded"></div>
                                </div>
                            </div>
                            <div className="h-8 w-20 bg-primary/20 rounded-full flex items-center justify-center text-primary text-xs font-bold">
                                Verified
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                                <Lock className="h-5 w-5 text-green-400" />
                                <div className="flex-1">
                                    <div className="h-2 w-full bg-white/10 rounded mb-1"></div>
                                    <div className="h-2 w-2/3 bg-white/5 rounded"></div>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-4">
                                <Activity className="h-5 w-5 text-blue-400" />
                                <div className="flex-1">
                                    <div className="h-2 w-full bg-white/10 rounded mb-1"></div>
                                    <div className="h-2 w-2/3 bg-white/5 rounded"></div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 pt-6 border-t border-white/10 text-center">
                            <div className="inline-block px-4 py-1 rounded-full bg-white/5 text-xs text-muted-foreground font-mono">
                                0x71C...9A2F • ZK-Proof Valid
                            </div>
                        </div>
                    </div>

                    {/* Floating Elements */}
                    <motion.div
                        animate={{ y: [0, -20, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute -top-10 -right-10 p-4 bg-background/80 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
                    >
                        <ShieldCheck className="h-8 w-8 text-green-500" />
                    </motion.div>

                    <motion.div
                        animate={{ y: [0, 20, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute -bottom-10 -left-10 p-4 bg-background/80 backdrop-blur-md rounded-xl border border-white/10 shadow-xl"
                    >
                        <Activity className="h-8 w-8 text-blue-500" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
