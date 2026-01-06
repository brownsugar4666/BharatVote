import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { CodeBlock } from '@/components/lib/CodeBlock';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { useBlockchainStore } from '@/lib/store';
import { FileCode, Shield } from 'lucide-react';

const MOCK_CONTRACT = `// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract IdentityRegistry is AccessControl {
    bytes32 public constant ISSUER_ROLE = keccak256("ISSUER_ROLE");
    
    struct Credential {
        bytes32 commitment;
        uint256 issuedAt;
        bool isValid;
    }
    
    mapping(bytes32 => Credential) public credentials;
    
    event CredentialIssued(bytes32 indexed credentialId, bytes32 commitment);
    
    constructor() {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }
    
    function issueCredential(bytes32 credentialId, bytes32 commitment) external onlyRole(ISSUER_ROLE) {
        require(credentials[credentialId].issuedAt == 0, "Credential already exists");
        
        credentials[credentialId] = Credential({
            commitment: commitment,
            issuedAt: block.timestamp,
            isValid: true
        });
        
        emit CredentialIssued(credentialId, commitment);
    }
}`;

export default function AuditConsole() {
    const { blocks, transactions } = useBlockchainStore();
    const [activeTab, setActiveTab] = useState('contract');

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <FileCode className="h-5 w-5 text-blue-500" />
                            Smart Contract Audit
                        </CardTitle>
                        <CardDescription>
                            Real-time verification of on-chain logic and consensus rules.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Tabs defaultValue="contract" value={activeTab} onValueChange={setActiveTab}>
                            <TabsList className="mb-4">
                                <TabsTrigger value="contract">IdentityRegistry.sol</TabsTrigger>
                                <TabsTrigger value="verifier">ZKVerifier.sol</TabsTrigger>
                            </TabsList>
                            <TabsContent value="contract">
                                <div className="relative">
                                    <div className="absolute top-2 right-2 z-10">
                                        <Badge variant="outline" className="bg-green-500/10 text-green-500 border-green-500/20">
                                            <Shield className="w-3 h-3 mr-1" /> Audited
                                        </Badge>
                                    </div>
                                    <CodeBlock code={MOCK_CONTRACT} className="h-[400px] overflow-auto" />
                                </div>
                            </TabsContent>
                            <TabsContent value="verifier">
                                <div className="flex items-center justify-center h-[400px] border rounded-lg bg-gray-50 dark:bg-gray-800/20">
                                    <p className="text-gray-500">Verifier contract code...</p>
                                </div>
                            </TabsContent>
                        </Tabs>
                    </CardContent>
                </Card>
            </div>

            <div className="lg:col-span-1 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle>System Health</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-gray-900">
                            <span className="text-sm font-medium">Consensus Status</span>
                            <Badge className="bg-green-500">Active</Badge>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-gray-900">
                            <span className="text-sm font-medium">Nodes Online</span>
                            <span className="font-mono">4/4</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-gray-900">
                            <span className="text-sm font-medium">Last Block</span>
                            <span className="font-mono">#{blocks.length}</span>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg bg-white dark:bg-gray-900">
                            <span className="text-sm font-medium">Total Tx</span>
                            <span className="font-mono">{transactions.length}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Audit Logs</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3 text-sm">
                            <div className="flex gap-2">
                                <div className="w-2 h-2 mt-1.5 rounded-full bg-green-500 shrink-0" />
                                <div>
                                    <p className="font-medium">Contract Verified</p>
                                    <p className="text-xs text-gray-500">2 hours ago via Automated Audit</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-2 h-2 mt-1.5 rounded-full bg-blue-500 shrink-0" />
                                <div>
                                    <p className="font-medium">New Node Joined</p>
                                    <p className="text-xs text-gray-500">5 hours ago • node-3</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
