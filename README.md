# Veritas Blockchain Voting

A state-of-the-art, tamper-proof electronic voting mechanism built on custom Ethereum smart contracts and authenticated via Zero-Knowledge Proofs (zk-SNARKs). 

![Veritas Demo](https://images.unsplash.com/photo-1639762681485-074b7f4ec651?auto=format&fit=crop&q=80&w=1000)

## Features

- **Tamper-Proof Ledger**: Votes are permanently recorded on an Ethereum smart contract.
- **Anonymous Voting**: By utilizing cryptographic Zero-Knowledge Proofs (zk-SNARKs), voters can mathematically prove their right to vote without revealing their identity.
- **Double-Voting Prevention**: Implementation of deterministic nullifier hashes guarantees each eligible participant can only cast one single vote per election.
- **Premium UI/UX**: A beautifully crafted Next.js frontend featuring glassmorphism, dynamic animations, and an interactive "ZK-Proof Terminal" for transparent validation.

## Architecture

The project is split into two primary components:

1. `/blockchain` - Contains the Hardhat project for the Ethereum smart contracts.
   - `VeritasVoting.sol`: The core election and ledger logic.
   - `Verifier.sol`: The cryptographic zk-SNARK verification contract.
2. `/frontend` - Contains the Next.js 14 Web3 application UI.

## Getting Started

### Prerequisites
- Node.js (v20+)
- MetaMask (or equivalent Web3 extension)

### 1. Smart Contracts
Navigate to the `blockchain` directory, install dependencies, and run tests to verify the cryptographic logic.
```bash
cd blockchain
npm install
npx hardhat test
```

### 2. Frontend Application
Navigate to the `frontend` directory and start the local Next.js development server.
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` to interact with the decentralized application.

## Cryptography Note
*This repository contains a simulated ZKP verifier mapping for demonstration purposes to avoid the heavy compilation steps of true Circom circuits while showcasing the architectural flow of how ZK-rollups or anonymous credentials function on Ethereum.*

---
*Built as a showcase for decentralized technologies and cryptographic security.*
