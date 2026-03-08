'use client';
import { useState, useEffect } from 'react';
import styles from './styles.module.css';
import VoteDashboard from '../components/VoteDashboard';
import { ethers } from 'ethers';

// ABI for the VeritasVoting contract
const contractABI = [
    "function getProposalsCount() public view returns (uint256)",
    "function getProposal(uint256 index) public view returns (string memory, uint256)",
    "function castVote(uint256 proposalId, bytes32 nullifierHash, uint[2] memory a, uint[2][2] memory b, uint[2] memory c) public"
];
// Mock contract address for localhost deployment
const contractAddress = "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512";

export default function Home() {
    const [account, setAccount] = useState(null);
    const [proposals, setProposals] = useState([]);
    const [contract, setContract] = useState(null);

    const connectWallet = async () => {
        if (typeof window.ethereum !== 'undefined') {
            try {
                const provider = new ethers.BrowserProvider(window.ethereum);
                await provider.send("eth_requestAccounts", []);
                const signer = await provider.getSigner();
                const address = await signer.getAddress();
                setAccount(address);

                const votingContract = new ethers.Contract(contractAddress, contractABI, signer);
                setContract(votingContract);
                fetchProposals(votingContract);
            } catch (err) {
                console.error("Failed to connect wallet", err);
            }
        } else {
            alert('Please install MetaMask to use Veritas Voting');
        }
    };

    const fetchProposals = async (votingContract) => {
        try {
            const count = await votingContract.getProposalsCount();
            const props = [];
            for (let i = 0; i < Number(count); i++) {
                const [name, voteCount] = await votingContract.getProposal(i);
                props.push({ id: i, name, voteCount: Number(voteCount) });
            }
            setProposals(props);
        } catch (err) {
            console.error("Failed to fetch proposals", err);
        }
    };

    // Provide mock proposals if not connected
    useEffect(() => {
        if (!account) {
            setProposals([
                { id: 0, name: "Fund Public Infrastructure", voteCount: 124 },
                { id: 1, name: "Increase R&D Budget", voteCount: 89 },
                { id: 2, name: "Lower Taxes", voteCount: 201 }
            ]);
        }
    }, [account]);

    return (
        <>
            <header className={styles.hero}>
                <h1 className="gradient-text">Veritas Blockchain Voting</h1>
                <p>
                    Experience truly tamper-proof and fully anonymous electronic voting.
                    Powered by Ethereum Smart Contracts and Zero-Knowledge Proofs (zk-SNARKs).
                </p>

                {!account ? (
                    <button className={styles.connectBtn} onClick={connectWallet}>
                        Connect Web3 Wallet
                    </button>
                ) : (
                    <div className="glass-panel" style={{ display: 'inline-block', padding: '10px 20px', borderRadius: '99px' }}>
                        Connected: {account.slice(0, 6)}...{account.slice(-4)}
                    </div>
                )}
            </header>

            <section className={styles.dashboard}>
                <VoteDashboard
                    proposals={proposals}
                    account={account}
                    contract={contract}
                    refreshProposals={() => contract && fetchProposals(contract)}
                />
            </section>
        </>
    );
}
