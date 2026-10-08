# Trulin - Enterprise AI Decision Gate & Context Trust Platform

Official company website for **Trulin** — the Enterprise AI Governance, Real-Time Decision Gate & Context Provenance Platform.

![Trulin Logo](assets/Trulin-Main-NoBg.png)

## Overview

**Trulin** provides the foundational trust and governance layer that enables enterprises to safely deploy autonomous AI agents without fear of hallucinations, data loss, or regulatory penalties.

### Key Capabilities
- **Real-Time Decision Gate**: Sub-15ms pre-execution interception inspecting agent tool calls, financial disbursements, and API writes.
- **Atomic S-P-O Claim Store**: Deconstructs enterprise documentation into structured Subject-Predicate-Object triplets with 100% sentence-level character offset provenance and SHA-256 evidence hashing.
- **Conflict & Freshness Engine**: Automatically flags contradictions across revisions, applies exponential decay to stale policies, and routes disputes to human review.
- **50+ Enterprise Connectors**: Unified governance across Snowflake, Databricks Unity Catalog, BigQuery, Kafka, Confluent, S3, Salesforce, SAP S/4HANA, SageMaker, Monte Carlo, and dbt.
- **1-Click Compliance Dossiers**: Cryptographically sealed audit reports certified for NIST AI RMF 600-1, EU AI Act 2024/1689 (Articles 12 & 14), ISO/IEC 42001, and SOC 2 Type II.
- **Universal SDK & Model Context Protocol (MCP)**: Native MCP Server and drop-in Python, TypeScript, and REST wrappers for LangChain, CrewAI, and Claude agents.
- **Financial Liability Avoidance (ROI) Model**: Quantifies direct dollar ROI by computing loss avoidance ($45K per security exploit, $15K per PII drift, $5K per financial anomaly) based on empirical benchmarks from the Ponemon Institute and IBM Cost of a Data Breach Report.

---

## Tech Stack

- **Core**: Semantic HTML5 & Modern Vanilla JavaScript (ES6 Modules)
- **Styling**: Vanilla CSS3 Design System (Clean White Background theme with Trulin Brand Orange `#FF9900`)
- **Tooling & Bundler**: [Vite](https://vitejs.dev/)

---

## Getting Started

### Prerequisites
- Node.js (v18+)
- npm (v9+)

### Installation
```bash
npm install
```

### Development Server
Start the local development server at `http://localhost:3000`:
```bash
npm run dev
```

### Production Build
Generate optimized production assets in `/dist`:
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

---

## Project Structure

```
Trulin-Website/
├── assets/                  # Brand assets (Trulin logo, icons)
│   ├── Logo.png
│   ├── Trulin-Main-NoBg.png
│   ├── Trulin-whiteNoBg.png
│   ├── Trulin-Main.png
│   └── Trulin-whitebg.png
├── public/                  # Static assets served at root
├── index.html               # Semantic HTML5 homepage structure
├── styles.css               # Clean white design system & animations
├── main.js                  # Interactive logic (Simulator, ROI Calculator, Modals)
├── package.json             # Project scripts and dependencies
└── .gitignore               # Ignored files (node_modules, dist)
```

---

## License

Proprietary © 2026 Trulin Technologies Inc. All rights reserved.
