'use client';
import { useState } from 'react';
import { ethers } from 'ethers';
import styles from './VoteDashboard.module.css';

export default function VoteDashboard({ proposals, account, contract, refreshProposals }) {
    const [selectedProposal, setSelectedProposal] = useState(null);
    const [isVoting, setIsVoting] = useState(false);
    const [zkpLog, setZkpLog] = useState([]);

    const addLog = (msg) => setZkpLog(prev => [...prev, msg]);

    const generateMockZKP = async () => {
        addLog("Initializing zk-SNARK circuit parameters...");
        await new Promise(r => setTimeout(r, 600));
        addLog("Loading proving key from local storage...");
        await new Promise(r => setTimeout(r, 800));
        addLog("Computing witness based on private attributes...");
        await new Promise(r => setTimeout(r, 1200));
        addLog("Generating Groth16 proof...");
        await new Promise(r => setTimeout(r, 1000));
        addLog("Proof successfully generated! ✓");
        return {
            a: [1, 2],
            b: [[1, 2], [3, 4]],
            c: [1, 2]
        };
    };

    const handleVote = async () => {
        if (selectedProposal === null) return;

        if (!account || !contract) {
            alert("Connect wallet to cast an actual transaction. (Mock mode running)");
            return;
        }

        setIsVoting(true);
        setZkpLog([]);

        try {
            const proof = await generateMockZKP();

            // Mock unique user nullifier hash based on their address
            addLog("Preparing blockchain transaction...");
            const nullifierStr = `${account}_election1_proof_${Date.now()}`;
            const nullifierHash = ethers.keccak256(ethers.toUtf8Bytes(nullifierStr));

            addLog("Awaiting user signature via MetaMask...");
            const tx = await contract.castVote(selectedProposal, nullifierHash, proof.a, proof.b, proof.c);

            addLog(`Transaction sent: ${tx.hash.slice(0, 10)}... waiting for confirmation`);
            await tx.wait();

            addLog("Vote successfully recorded on-chain! ✓");
            setTimeout(() => {
                setIsVoting(false);
                setZkpLog([]);
                refreshProposals();
            }, 3000);

        } catch (err) {
            console.error(err);
            addLog(`Error: ${err.message || "Failed to submit transaction."}`);
            setIsVoting(false);
        }
    };

    return (
        <>
            <div className={`glass-panel ${styles.proposalList}`}>
                <h2 className="outfit-font" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>Active Proposals</h2>

                {proposals.map(prop => (
                    <div
                        key={prop.id}
                        className={`${styles.proposalItem} ${selectedProposal === prop.id ? styles.selected : ''}`}
                        onClick={() => !isVoting && setSelectedProposal(prop.id)}
                    >
                        <div className={styles.proposalInfo}>
                            <h3>{prop.name}</h3>
                            <p>ID: #{prop.id}</p>
                        </div>
                        <div className={styles.voteCount}>
                            <span>{prop.voteCount}</span> votes
                        </div>
                    </div>
                ))}

                <button
                    className={styles.voteBtn}
                    disabled={selectedProposal === null || isVoting}
                    onClick={handleVote}
                >
                    {isVoting ? "Processing ZK Proof..." : "Cast Anonymous Vote"}
                </button>
            </div>

            <div className={`glass-panel ${styles.zkpPanel}`}>
                <h2 className="outfit-font" style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>ZK-Proof Terminal</h2>
                <div className={styles.terminal}>
                    {zkpLog.length === 0 ? (
                        <span style={{ color: 'var(--text-secondary)' }}>Awaiting vote initiation...</span>
                    ) : (
                        zkpLog.map((log, i) => (
                            <div key={i} className={styles.logLine}>
                                <span className={styles.prompt}>&gt;</span> {log}
                            </div>
                        ))
                    )}
                    {isVoting && <div className={styles.cursor}></div>}
                </div>
            </div>
        </>
    );
}
