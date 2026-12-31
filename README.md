# 2026 Archive: Built From a Phone (Haseeb Hussain / Kaze)

A personal, interactive 2026 archive built for the [DEV New Year Challenge: Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30) and targeting the **Best Use of Solana** prize category.

**Live Demo:** https://haseeb-2026-archive.netlify.app

## Overview

This archive documents a verified, phone-first year of building from Gujrat, Punjab, Pakistan on an OPPO A96:

- Launching `@Inkedbyhaseeb` on Fiverr (August 2026) and repositioning into technical documentation for n8n template creators, SaaS, and AI tool builders (December 2026).
- Building `haseebhussainwriter.blogspot.com` for a Jamathon with setup guides, workflow sticky notes, READMEs, and listing copy.
- Growing `@Haseeb_eth` on X (verified since November 2026) for Web3 research and early-tester opportunities.
- Completing all **28 / 28 uTest Academy courses with 100% on every quiz**, earning approval on both the Introduction to Testing Test Case and Functional Bug Report, and submitting confidential Web3 security vulnerability reports.

## Solana Integration Architecture (Best Use of Solana)

Instead of adding a decorative wallet button, Solana powers three functional layers of the archive:

1. **CORS-Safe Multi-Endpoint JSON-RPC Telemetry (`src/lib/solana.ts`):**
   - Queries Solana Mainnet (`https://solana-rpc.publicnode.com` primary with `https://api.mainnet-beta.solana.com` fallback) and Devnet (`https://api.devnet.solana.com` primary with `https://solana-devnet-rpc.publicnode.com` fallback).
   - Displays live Mainnet epoch and slot in the header pulse bar, plus live SOL balance and recent confirmed signatures for `5cJEHme98W588kSuxfwR8SAcRLJoB6i5iPT6JB4aQsg` or any visitor-supplied Base58 Solana address.
2. **Interactive On-Chain 2026 Time Capsule (`MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr`):**
   - Computes a live in-browser **SHA-256** cryptographic fingerprint via the Web Crypto API over a canonical JSON payload.
   - Enforces the 566-byte UTF-8 Solana Memo budget in real time.
   - Connects to Phantom or Solflare (`window.solana`) to construct and sign a real SPL Memo `TransactionInstruction` on Solana Devnet or Mainnet.
   - Automatically generates a ready-to-run `solana transfer --with-memo` CLI command for visitors without a browser wallet.
3. **Independent On-Chain Capsule Verifier:**
   - Accepts any Solana Mainnet or Devnet transaction signature, calls `getTransaction` with `jsonParsed` encoding and `maxSupportedTransactionVersion: 0`, extracts SPL Memo UTF-8 instructions (including inner instructions), and renders a verified proof certificate with slot, block timestamp, fee, signer, and Solscan link.

## Tech Stack

- **Frontend:** React 19, TypeScript 5.7, Vite 6
- **Solana:** `@solana/web3.js`, direct Solana JSON-RPC, Web Crypto API (`crypto.subtle.digest("SHA-256")`)
- **Design:** Custom CSS archival monograph system with `Archival Paper` (light) and `Midnight Ledger` (dark) themes, `Instrument Serif`, `Plus Jakarta Sans`, and `JetBrains Mono`
- **Hosting:** Netlify

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
