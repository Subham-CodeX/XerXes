# XERXES

### Trust Without Boundaries

Blockchain-Powered Freelancer Escrow & Milestone Payment Platform built on Stellar and Soroban.

## Vision

XERXES aims to establish trust between clients and freelancers through decentralized escrow, transparent milestone payments and verifiable blockchain transactions.

## Technology Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Database: MongoDB Atlas
- Blockchain: Stellar Testnet
- Smart Contracts: Rust and Soroban SDK
- Wallet Integration: Freighter
- Blockchain SDK: Stellar JavaScript SDK

## Project Architecture

- frontend/ — Web application
- backend/ — REST API and blockchain verification
- contracts/ — Soroban smart contract workspace
- scripts/ — Development and deployment utilities
- docs/ — Technical documentation

## Local Development

Frontend:

    cd frontend
    npm install
    npm run dev

Backend:

    cd backend
    npm install
    npm run dev

Smart contracts:

    cd contracts
    stellar contract build
    cargo test --workspace

## Development URLs

Frontend: http://localhost:5173

Backend: http://localhost:5000

Health API: http://localhost:5000/api/v1/health

## Security Principles

- Stellar Testnet only during development.
- No real-money investment required.
- Non-custodial wallet architecture.
- No private keys stored in the backend.
- Integer-based financial accounting.
- Blockchain as the authoritative financial source.
- MongoDB for off-chain application data.

## Development Progress

- Stage 1: Stellar Blockchain Foundation — Completed
- Stage 2: Project Initialization — In Progress
- Stage 3: Soroban Escrow Smart Contracts — Pending
- Stage 4: Authentication and Wallet Integration — Pending
- Stage 5: Project and Milestone Management — Pending
- Stage 6: Blockchain and Application Integration — Pending
- Stage 7: Dispute and Refund Management — Pending
- Stage 8: Dashboard and UI/UX — Pending
- Stage 9: Security, Testing and Optimization — Pending
- Stage 10: Deployment and Hackathon Submission — Pending

## Disclaimer

XERXES is currently a development-stage application operating exclusively on Stellar Testnet. It is not intended to handle real financial assets.