# XERXES

### Trust Without Boundaries

**Blockchain-Powered Freelancer Escrow & Milestone Payment Platform**

![React](https://img.shields.io/badge/React-TypeScript-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Rust](https://img.shields.io/badge/Rust-Soroban-orange?logo=rust)
![Stellar](https://img.shields.io/badge/Stellar-Testnet-000000?logo=stellar)
![Status](https://img.shields.io/badge/Status-In%20Development-yellow)

XERXES is a freelancer payment platform designed around a simple idea: neither a client nor a freelancer should have to rely entirely on the other person's promise when money is involved.

Instead of paying the entire project budget upfront or waiting until the end of a project, clients and freelancers can agree on milestones. The intended payment flow locks funds in a Stellar smart contract and releases the agreed amount when a milestone is approved.

The project combines a familiar web application experience with blockchain-based financial settlement. It is being developed for Stellar Hacks: Full Orbit, with a Testnet-first approach that does not require purchasing cryptocurrency.

> **Development notice:** XERXES is currently under development. Backend startup, MongoDB connectivity and Stellar RPC connectivity have been verified in local development. The escrow contract and complete payment workflow are planned functionality until implemented and tested. Testnet XLM has no monetary value. This project is not audited or ready to handle real funds.

## Table of contents

- [Why XERXES exists](#why-xerxes-exists)
- [What XERXES aims to offer](#what-xerxes-aims-to-offer)
- [How it works](#how-it-works)
- [Architecture](#architecture)
- [Technology stack](#technology-stack)
- [Smart contract design](#smart-contract-design)
- [Data model and API design](#data-model-and-api-design)
- [Getting started](#getting-started)
- [Testing and security](#testing-and-security)
- [Development roadmap](#development-roadmap)
- [Hackathon demonstration](#hackathon-demonstration)
- [Limitations and future scope](#limitations-and-future-scope)
- [Contributing](#contributing)
- [License and author](#license-and-author)

## Why XERXES exists

Freelance work often begins with a difficult question: who should take the first risk? A client may hesitate to pay before seeing the work, while a freelancer may hesitate to spend days building something without a payment guarantee.

Traditional platforms help address this problem, but their payment systems may involve platform fees, centralized custody, withdrawal delays and limited visibility into settlement. Independent freelancers working outside those platforms may have even fewer protections.

XERXES explores an alternative: programmable escrow with transparent payment rules. The goal is not to replace every freelance marketplace, but to provide a payment and trust layer that could eventually work alongside existing marketplaces or independent client relationships.

Blockchain cannot determine whether a website looks good or whether a deliverable satisfies subjective requirements. XERXES therefore combines on-chain payment rules with human approval and an explicitly agreed dispute process.

## What XERXES aims to offer

| Feature | Purpose | Status |
| --- | --- | --- |
| Backend foundation | REST application infrastructure | Local startup verified |
| MongoDB Atlas | Store application metadata | Connection verified |
| Stellar RPC | Communicate with Stellar Testnet | Connection verified |
| Authentication | Secure account access and sessions | Planned / not verified |
| Wallet integration | User-controlled transaction signing | Planned / not verified |
| Project agreements | Define scope, budget and participants | Planned |
| Milestone escrow | Lock and allocate project funds | Planned |
| Payment release | Transfer approved milestone amounts | Planned |
| Transaction reconciliation | Verify and index blockchain activity | Planned |
| Disputes and refunds | Resolve disagreements under agreed rules | Planned |
| Dashboards and receipts | Track work and verified payments | Planned |

### Participants

**Clients** create agreements, define milestones, fund escrow, review deliveries and authorize payments.

**Freelancers** accept agreements, submit deliverables, track escrow funding and receive approved payments.

**Mediators** may resolve disputes when both parties have agreed to their authority in advance. This is an extended feature, not a claim of trustless arbitration.

**Administrators** manage application operations and moderation. They should not have unrestricted authority to withdraw user funds.

## How it works

Consider a client hiring a freelancer to build an e-commerce website for 1,000 test XLM.

| Milestone | Deliverable | Amount |
| --- | --- | ---: |
| 1 | UI/UX design | 200 XLM |
| 2 | Frontend development | 300 XLM |
| 3 | Backend development | 300 XLM |
| 4 | Testing and deployment | 200 XLM |
| **Total** | | **1,000 XLM** |

1. The client creates an agreement with the project requirements and payment schedule.
2. The freelancer reviews and accepts the same agreement version.
3. The client signs a transaction to deposit 1,000 test XLM into the escrow contract.
4. The freelancer submits the first deliverable through XERXES.
5. The client reviews the work and authorizes the first milestone payment.
6. The smart contract verifies authorization, available funds and milestone state before transferring 200 XLM.
7. XERXES verifies the transaction and updates its application records. The remaining escrow allocation is 800 XLM, excluding separately paid network fees.
8. The process repeats until all milestones are settled or the agreement is resolved according to its terms.

```mermaid
sequenceDiagram
    participant C as Client
    participant X as XERXES
    participant F as Freelancer
    participant S as Soroban Escrow
    C->>X: Create agreement and milestones
    X->>F: Send agreement invitation
    F->>X: Accept agreement
    C->>S: Sign and fund escrow
    S-->>X: Confirm funding
    F->>X: Submit deliverable
    X->>C: Request review
    C->>S: Authorize milestone payment
    S->>F: Transfer allocated funds
    S-->>X: Confirm settlement
```

This diagram describes the intended workflow, not an already deployed contract.

## Architecture

XERXES follows a hybrid Web2/Web3 architecture. The web application handles ordinary product features, while the blockchain is intended to enforce financial rules.

```mermaid
flowchart TD
    U[Client / Freelancer] --> F[React Frontend]
    F --> B[Express REST API]
    B --> M[(MongoDB Atlas)]
    F --> W[Stellar Wallet]
    W --> R[Stellar RPC]
    R --> S[Soroban Escrow Contract]
    S --> L[Stellar Testnet Ledger]
    B --> R
    R --> E[Transaction Reconciliation]
    E --> M
```

### On-chain and off-chain responsibilities

| MongoDB — off-chain | Stellar — on-chain |
| --- | --- |
| User profiles and authentication records | Participant wallet addresses |
| Project descriptions and agreement metadata | Escrow allocations and balances |
| Work submissions and evidence links | Financial authorization and settlement states |
| Notifications and application preferences | Deposits, releases and refunds |
| Indexed transaction references | Authoritative transaction results |

Private documents, passwords and personal information should not be published to the blockchain. MongoDB must never be treated as proof that a payment succeeded. Confirmed financial state must be derived from verified blockchain transactions and contract state.

### Why Stellar?

Stellar is a blockchain network designed for digital asset transfers and financial applications. XLM is its native asset. Soroban provides programmable smart contracts, which makes it possible to implement escrow rules rather than relying on a conventional backend to control funds.

Stellar Testnet provides a separate testing ledger. Friendbot supplies free test XLM for development. Testnet may be reset, so it is not suitable for permanent production records.

## Technology stack

| Layer | Technology | Role |
| --- | --- | --- |
| Frontend | React, Vite, TypeScript | Responsive web application |
| Styling | Tailwind CSS (planned) | UI and design system |
| Backend | Node.js, Express, TypeScript | REST APIs and application services |
| Database | MongoDB Atlas, Mongoose (planned data layer) | Off-chain persistence |
| Authentication | JWT | Access and refresh sessions |
| Smart contracts | Rust, Soroban SDK | Escrow logic |
| Blockchain | Stellar Testnet, Stellar RPC | Financial settlement and verification |
| Wallet | Freighter or compatible Stellar wallet (planned) | User-controlled signing |
| Tooling | Cargo, Stellar CLI, ESLint, npm | Development and validation |

The intended visual identity uses midnight navy, royal gold and a clean financial dashboard layout. Accessibility and clear transaction confirmations take priority over decorative effects.

## Smart contract design

The proposed contract records an agreement identifier, authorized client and freelancer addresses, the agreed asset, milestone allocations, payment states and optional mediator terms. Exact storage layout and function signatures will be finalized during contract implementation.

| Proposed operation | Responsibility |
| --- | --- |
| `create_escrow` | Establish agreement terms and participants |
| `accept_agreement` | Record acceptance of agreed terms |
| `fund_escrow` | Deposit the required asset |
| `approve_milestone` | Authorize payment for a milestone |
| `release_milestone` | Settle an authorized allocation |
| `raise_dispute` | Freeze the relevant disputed funds |
| `resolve_dispute` | Apply an authorized settlement |
| `refund_escrow` | Return funds under permitted conditions |
| `get_escrow` | Read agreement and financial state |

Approval and release may be combined into one atomic operation in the final implementation. The interface above is a design proposal, not a published ABI.

### Financial invariants

- Released and refunded amounts must never exceed deposited funds.
- Each milestone can be settled only once.
- Payments must match authorized allocations and destinations.
- Disputed allocations must not be released through the ordinary payment path.
- State transitions and token transfers must be atomic.
- Token amounts must use integer base units rather than floating-point arithmetic. XLM uses seven decimal places (one XLM equals 10,000,000 stroops).
- Contract storage lifetime, resource fees, expiration and recovery must be considered.

The MVP should use the native asset through the appropriate Stellar Asset Contract interface. Cancellation, timeout and dispute rules must be agreed before funding; a contract cannot safely invent a resolution after funds are locked.

## Data model and API design

The proposed application models are `User`, `WalletAssociation`, `Project`, `Agreement`, `Milestone`, `WorkSubmission`, `Transaction`, `Dispute`, `Notification`, `AuditLog` and `RefreshSession`.

Agreements should be versioned so both parties accept identical terms. Transaction records should include network, transaction hash, contract reference, confirmation state and relevant event identifiers. Reconciliation must be idempotent so retrying an event does not create duplicate records.

### Proposed API groups

| Route prefix | Responsibility |
| --- | --- |
| `/api/v1/auth` | Registration, login and sessions |
| `/api/v1/users` | User profiles |
| `/api/v1/wallets` | Wallet association and ownership verification |
| `/api/v1/projects` | Project management |
| `/api/v1/agreements` | Agreement creation and acceptance |
| `/api/v1/milestones` | Milestone management |
| `/api/v1/submissions` | Delivery evidence |
| `/api/v1/escrow` | Escrow operations and verified state |
| `/api/v1/transactions` | Transaction history |
| `/api/v1/disputes` | Dispute management |
| `/api/v1/notifications` | Application notifications |
| `/api/v1/health` | Service health (verify actual route) |

These are planned route groups, not a guarantee that every endpoint is currently available. Consult the backend router files for implemented routes and request schemas.

## Getting started

### Prerequisites

- Git, Node.js and npm (use the version required by the project's package files).
- MongoDB Atlas account and an active cluster.
- Rust and Cargo with the `wasm32v1-none` target for contract development.
- Stellar CLI.
- Windows PowerShell or an equivalent terminal.
- Microsoft C++ Build Tools if required by the Windows MSVC toolchain.

The local setup has reported Rust/Cargo 1.100.1 and Stellar CLI 30.1.0. These are observed development versions, not minimum compatibility requirements.

### Repository layout

The intended layout is shown below; some directories are introduced in later stages.

```text
XERXES/
├── frontend/       # React application
├── backend/        # Express API
├── contracts/      # Soroban Rust workspace (planned)
├── scripts/        # Testnet setup and deployment scripts (planned)
├── docs/           # Architecture and API documentation (planned)
├── .gitignore
└── README.md
```

### 1. Obtain the source

Clone the repository using its actual GitHub URL, or open your existing local copy. For the current Windows development setup:

```powershell
cd C:\Projects\XERXES
```

### 2. Configure the backend

```powershell
cd backend
npm install
```

Create `backend/.env` using the repository's `.env.example` if available. The following illustrates the known JWT variables and typical database configuration; retain all other required variables from your actual environment schema.

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<encoded-password>@<cluster-host>/xerxes
JWT_ACCESS_SECRET=<generated-access-secret>
JWT_REFRESH_SECRET=<different-generated-refresh-secret>
```

The current backend loads 12 environment variables. This example is deliberately not a complete replacement for the existing `.env` file. Check the environment validation module for the exact database, RPC, network and other variable names.

Generate two independent JWT secrets by running this command twice:

```powershell
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Each result is 128 hexadecimal characters and satisfies the observed minimum length of 64 characters. Never commit these values.

In Atlas, create a database user with appropriate permissions and authorize your development IP address. Keep TLS verification enabled. Avoid unrestricted IP access for production.

### 3. Start the backend

```powershell
npm run typecheck
npm run dev
```

Observed successful startup:

```text
MongoDB connected successfully
Stellar RPC status: online
====================================
XERXES BACKEND
Trust Without Boundaries
====================================
Port: 5000
Environment: development
Network: testnet
API: http://localhost:5000
====================================
```

The local API base URL is `http://localhost:5000`. A deprecation warning from `express-rate-limit` was observed; use its named `rateLimit` import when updating the middleware.

### 4. Start the frontend

In a separate terminal:

```powershell
cd C:\Projects\XERXES\frontend
npm install
npm run dev
```

Open `http://localhost:5173` (or the URL printed by Vite). Configure the API base URL using the frontend's actual environment schema. Never put database credentials or JWT signing secrets in Vite environment variables exposed to the browser.

### 5. Prepare Stellar Testnet

```powershell
rustc --version
cargo --version
stellar --version
rustup target add wasm32v1-none
rustup target list --installed
```

For new development identities only:

```powershell
stellar keys generate xerxes-admin --network testnet --fund
stellar keys generate xerxes-client --network testnet --fund
stellar keys generate xerxes-freelancer --network testnet --fund
stellar keys ls
```

If identities already exist, reuse them rather than regenerating them. Verify public addresses with `stellar keys address xerxes-client` and the equivalent commands for other aliases. Never expose secret keys or recovery phrases.

The deployment identity is for development and deployment, not unrestricted control over escrow funds. Contract build, deployment and invocation commands will be documented once the actual contract workspace and interface are available.

## Testing and security

### Validation strategy

The backend TypeScript check has passed locally. The following additional checks are planned before a complete demo:

- Authentication, authorization and resource ownership tests.
- Wallet ownership challenge and replay prevention tests.
- Contract tests for valid funding, approval, release, refund and invalid transitions.
- Duplicate payment, insufficient balance and unauthorized withdrawal tests.
- Transaction reconciliation and retry tests.
- End-to-end testing using separate client and freelancer Testnet wallets.
- Frontend accessibility, responsive layout and error handling checks.

Once the Rust workspace exists, run its contract tests with `cargo test` from the appropriate workspace directory. Use the actual package scripts for frontend and backend test suites.

### Security principles

XERXES is intended to be non-custodial at the application layer: user private keys remain under user control, and escrow funds are governed by contract rules. Wallet signatures must be verified and bound to the intended network, account and operation. Backend authorization must be checked independently of frontend controls.

Use strong password hashing, separate JWT secrets, secure session handling, rate limiting, validated inputs, restricted CORS, HTTPS and appropriate CSRF protections. Verify transaction outcomes through trusted network interfaces rather than accepting client-supplied success flags.

Keep `.env`, wallet identity files, recovery phrases and deployment secrets outside version control. Review contract upgrade authority, mediator authority, storage expiration and fund recovery before any production use.

No independent smart contract audit has been completed or verified. Do not deposit real funds into experimental contracts.

## Development roadmap

| Stage | Objective | Current status |
| --- | --- | --- |
| 1 | Rust, Stellar CLI and Testnet foundation | Tool installation verified; wallet and transaction tests not confirmed |
| 2 | Frontend/backend initialization and database/RPC setup | Backend startup verified; remaining integration checks pending |
| 3 | Soroban escrow contract and tests | Planned |
| 4 | Authentication and wallet signing | Planned / not verified |
| 5 | Project agreements and milestones | Planned |
| 6 | On-chain payment integration and reconciliation | Planned |
| 7 | Disputes, cancellation and refunds | Extended scope |
| 8 | Dashboards, notifications and receipts | Extended scope |
| 9 | Security and end-to-end testing | Planned |
| 10 | Deployment, documentation and hackathon submission | Planned |

The first priority is a reliable two-party Testnet payment flow. Additional features should not delay that core demonstration.

## Hackathon demonstration

**Target event:** Stellar Hacks: Full Orbit.

The intended demonstration shows a client creating a multi-milestone agreement, a freelancer accepting it, a real Testnet escrow deposit, work submission, authorized payment release and a verified transaction in a blockchain explorer. An attempted duplicate payment should be rejected by the contract.

The submission should include source code, setup instructions, contract identifiers, transaction hashes, test results and a short demonstration video when available. Confirm the current competition rules, deadlines and eligibility directly with the organizer.

No live deployment URL, deployed contract ID or successful escrow transaction hash is claimed here because none has been verified yet.

## Limitations and future scope

Testnet assets have no real financial value. Network resets can remove development state. Blockchain transparency does not prove the quality of a deliverable, eliminate disputes or guarantee security. XLM price volatility, network fees, wallet recovery, privacy, regulatory requirements and real-world settlement would need additional consideration before a Mainnet release.

Potential future improvements include stablecoin support, agreed mediator workflows, verifiable freelancer reputation, AI-assisted agreement drafting, marketplace integrations and mobile applications. These are product ideas rather than current capabilities.

## Contributing

Contributions, bug reports and technical feedback are welcome. For a proposed change, explain the problem, keep changes focused, document any contract or API changes and include tests where appropriate. Never include secrets or private user information in issues or pull requests.

For security-sensitive findings, contact the maintainer privately rather than publishing exploitable details in a public issue.

## License and author

**Developer:** Subham Mondal  
**Project:** XERXES  
**Focus:** Full-stack development, blockchain and financial technology

License selection is pending. Consult the repository's `LICENSE` file once added; public source visibility alone does not grant an open-source license.

### Useful resources

- [Stellar developer documentation](https://developers.stellar.org/)
- [Stellar CLI](https://github.com/stellar/stellar-cli)
- [Stellar Testnet explorer](https://stellar.expert/explorer/testnet)
- [Freighter wallet](https://www.freighter.app/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)
- [Rust documentation](https://doc.rust-lang.org/)

---

**XERXES — Trust Without Boundaries.**

Built around the belief that getting paid for good work should be a matter of clear agreements and verifiable settlement, not blind trust.
