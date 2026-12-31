import {
  Connection,
  PublicKey,
  Transaction,
  TransactionInstruction,
} from "@solana/web3.js";

export type SolanaNetwork = "mainnet-beta" | "devnet";

export const MEMO_PROGRAM_ID = "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr";
export const LEGACY_MEMO_PROGRAM_ID = "Memo1UhkJRfHyvLMcVucJwxXeuD728EqVDDwQDxFMNo";

export const RPC_ENDPOINTS: Record<SolanaNetwork, string[]> = {
  "mainnet-beta": [
    "https://solana-rpc.publicnode.com",
    "https://api.mainnet-beta.solana.com",
  ],
  devnet: [
    "https://api.devnet.solana.com",
    "https://solana-devnet-rpc.publicnode.com",
  ],
};

export interface EpochTelemetry {
  epoch: number;
  absoluteSlot: number;
  blockHeight: number;
  slotIndex: number;
  slotsInEpoch: number;
  transactionCount: number | null;
  rpcEndpoint: string;
}

export interface WalletSignatureItem {
  signature: string;
  slot: number;
  blockTime: number | null;
  err: unknown;
  memo: string | null;
  confirmationStatus: string | null;
}

export interface WalletSnapshot {
  address: string;
  network: SolanaNetwork;
  lamports: number;
  sol: number;
  signatures: WalletSignatureItem[];
  rpcEndpoint: string;
  fetchedAt: number;
}

export interface VerifiedMemoProof {
  signature: string;
  network: SolanaNetwork;
  slot: number;
  blockTime: number | null;
  feeLamports: number;
  succeeded: boolean;
  signers: string[];
  memos: { programId: string; text: string }[];
  rpcEndpoint: string;
}

interface JsonRpcResponse<T> {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: { code: number; message: string };
}

async function rpcCall<T>(
  network: SolanaNetwork,
  method: string,
  params: unknown[] = []
): Promise<{ result: T; endpoint: string }> {
  const endpoints = RPC_ENDPOINTS[network];
  let lastError = "No RPC endpoint responded";

  for (const endpoint of endpoints) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 9000);
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method,
          params,
        }),
        signal: controller.signal,
      });
      window.clearTimeout(timer);

      if (!res.ok) {
        lastError = `${endpoint} returned HTTP ${res.status}`;
        continue;
      }

      const data = (await res.json()) as JsonRpcResponse<T>;
      if (data.error) {
        lastError = data.error.message || "RPC error";
        continue;
      }
      if (data.result === undefined) {
        lastError = "Empty RPC result";
        continue;
      }
      return { result: data.result, endpoint };
    } catch (err) {
      lastError = err instanceof Error ? err.message : String(err);
    }
  }

  throw new Error(lastError);
}

export function isValidSolanaAddress(address: string): boolean {
  try {
    const pk = new PublicKey(address.trim());
    return pk.toBase58().length >= 32;
  } catch {
    return false;
  }
}

export async function fetchEpochTelemetry(
  network: SolanaNetwork
): Promise<EpochTelemetry> {
  const { result, endpoint } = await rpcCall<{
    epoch: number;
    absoluteSlot: number;
    blockHeight: number;
    slotIndex: number;
    slotsInEpoch: number;
    transactionCount?: number;
  }>(network, "getEpochInfo");

  return {
    epoch: result.epoch,
    absoluteSlot: result.absoluteSlot,
    blockHeight: result.blockHeight,
    slotIndex: result.slotIndex,
    slotsInEpoch: result.slotsInEpoch,
    transactionCount: result.transactionCount ?? null,
    rpcEndpoint: endpoint,
  };
}

export async function fetchWalletSnapshot(
  address: string,
  network: SolanaNetwork
): Promise<WalletSnapshot> {
  const trimmed = address.trim();
  if (!isValidSolanaAddress(trimmed)) {
    throw new Error("Please enter a valid Base58 Solana public key.");
  }

  const [balRes, sigsRes] = await Promise.all([
    rpcCall<{ value: number }>(network, "getBalance", [trimmed]),
    rpcCall<
      Array<{
        signature: string;
        slot: number;
        blockTime: number | null;
        err: unknown;
        memo: string | null;
        confirmationStatus?: string;
      }>
    >(network, "getSignaturesForAddress", [trimmed, { limit: 8 }]),
  ]);

  const lamports = balRes.result.value ?? 0;
  return {
    address: trimmed,
    network,
    lamports,
    sol: lamports / 1_000_000_000,
    signatures: (sigsRes.result ?? []).map((s) => ({
      signature: s.signature,
      slot: s.slot,
      blockTime: s.blockTime ?? null,
      err: s.err,
      memo: s.memo ?? null,
      confirmationStatus: s.confirmationStatus ?? null,
    })),
    rpcEndpoint: balRes.endpoint,
    fetchedAt: Date.now(),
  };
}

export async function computeSha256Hex(input: string): Promise<string> {
  const bytes = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function buildCanonicalCapsulePayload(author: string, message: string): string {
  return JSON.stringify({
    archive: "2026-time-capsule",
    author: author.trim() || "Anonymous",
    message: message.trim(),
    year: 2026,
  });
}

export function buildMemoString(shortHash: string, author: string, message: string): string {
  const safeAuthor = (author.trim() || "anon").replace(/[|\n\r]/g, " ");
  const safeMessage = message.trim().replace(/[\n\r]+/g, " ");
  return `2026-ARCHIVE|sha256:${shortHash}|${safeAuthor}|${safeMessage}`;
}

export function buildSolanaCliMemoCommand(
  memoText: string,
  recipient: string,
  network: SolanaNetwork
): string {
  const clusterFlag = network === "devnet" ? "--url devnet" : "--url mainnet-beta";
  const escaped = memoText.replace(/"/g, '\\"');
  return `solana transfer ${clusterFlag} --allow-unfunded-recipient --with-memo "${escaped}" ${recipient} 0`;
}

export interface BrowserSolanaProvider {
  isPhantom?: boolean;
  isSolflare?: boolean;
  publicKey?: { toBase58(): string };
  connect: () => Promise<{ publicKey: { toBase58(): string } }>;
  signAndSendTransaction: (
    tx: Transaction
  ) => Promise<{ signature: string } | string>;
}

export function getBrowserSolanaProvider(): BrowserSolanaProvider | null {
  const w = window as unknown as {
    solana?: BrowserSolanaProvider;
    phantom?: { solana?: BrowserSolanaProvider };
    solflare?: BrowserSolanaProvider;
  };
  return w.phantom?.solana || w.solana || w.solflare || null;
}

export async function sealCapsuleWithWallet(
  memoText: string,
  network: SolanaNetwork
): Promise<{ signature: string; signer: string; endpoint: string }> {
  const provider = getBrowserSolanaProvider();
  if (!provider) {
    throw new Error(
      "No Solana browser wallet detected (Phantom or Solflare). Use the generated Solana CLI command below instead."
    );
  }

  const connRes = await provider.connect();
  const signerBase58 = connRes?.publicKey?.toBase58() || provider.publicKey?.toBase58();
  if (!signerBase58) {
    throw new Error("Wallet connected without returning a public key.");
  }

  const signerPk = new PublicKey(signerBase58);
  const memoBytes = new TextEncoder().encode(memoText);
  if (memoBytes.length > 566) {
    throw new Error("Memo exceeds 566 UTF-8 bytes. Shorten your capsule message.");
  }

  const { result: bhResult, endpoint } = await rpcCall<{
    value: { blockhash: string; lastValidBlockHeight: number };
  }>(network, "getLatestBlockhash", [{ commitment: "confirmed" }]);

  const instruction = new TransactionInstruction({
    programId: new PublicKey(MEMO_PROGRAM_ID),
    keys: [{ pubkey: signerPk, isSigner: true, isWritable: true }],
    data: Buffer.from(memoBytes),
  });

  const tx = new Transaction({
    feePayer: signerPk,
    blockhash: bhResult.value.blockhash,
    lastValidBlockHeight: bhResult.value.lastValidBlockHeight,
  }).add(instruction);

  const sendResult = await provider.signAndSendTransaction(tx);
  const signature =
    typeof sendResult === "string" ? sendResult : sendResult.signature;

  // Light confirmation check via Connection
  try {
    const connection = new Connection(endpoint, "confirmed");
    await connection.confirmTransaction(
      {
        signature,
        blockhash: bhResult.value.blockhash,
        lastValidBlockHeight: bhResult.value.lastValidBlockHeight,
      },
      "confirmed"
    );
  } catch {
    // Signature was already broadcast; verifier can inspect it even if WS confirmation times out
  }

  return { signature, signer: signerBase58, endpoint };
}

interface ParsedTxResult {
  slot: number;
  blockTime: number | null;
  meta: {
    err: unknown;
    fee: number;
    innerInstructions?: Array<{
      instructions: Array<{
        program?: string;
        programId?: string;
        parsed?: unknown;
      }>;
    }>;
  } | null;
  transaction: {
    message: {
      accountKeys: Array<
        string | { pubkey: string; signer?: boolean; writable?: boolean }
      >;
      instructions: Array<{
        program?: string;
        programId?: string;
        parsed?: unknown;
      }>;
    };
  };
}

export async function verifyMemoTransaction(
  signature: string,
  network: SolanaNetwork
): Promise<VerifiedMemoProof> {
  const cleanSig = signature.trim();
  if (cleanSig.length < 40) {
    throw new Error("Enter a valid Solana transaction signature.");
  }

  const { result, endpoint } = await rpcCall<ParsedTxResult | null>(
    network,
    "getTransaction",
    [
      cleanSig,
      {
        encoding: "jsonParsed",
        maxSupportedTransactionVersion: 0,
        commitment: "confirmed",
      },
    ]
  );

  if (!result) {
    throw new Error(
      `Transaction not found on Solana ${network === "devnet" ? "Devnet" : "Mainnet"}. Check the network toggle and signature.`
    );
  }

  const signers: string[] = [];
  for (const key of result.transaction.message.accountKeys) {
    if (typeof key === "string") {
      if (signers.length === 0) signers.push(key);
    } else if (key.signer) {
      signers.push(key.pubkey);
    }
  }

  const memos: { programId: string; text: string }[] = [];
  const inspectInstruction = (ix: {
    program?: string;
    programId?: string;
    parsed?: unknown;
  }) => {
    const pid = ix.programId || "";
    const isMemo =
      ix.program === "spl-memo" ||
      pid === MEMO_PROGRAM_ID ||
      pid === LEGACY_MEMO_PROGRAM_ID;
    if (isMemo && typeof ix.parsed === "string") {
      memos.push({ programId: pid || MEMO_PROGRAM_ID, text: ix.parsed });
    }
  };

  for (const ix of result.transaction.message.instructions) {
    inspectInstruction(ix);
  }
  for (const inner of result.meta?.innerInstructions ?? []) {
    for (const ix of inner.instructions) {
      inspectInstruction(ix);
    }
  }

  return {
    signature: cleanSig,
    network,
    slot: result.slot,
    blockTime: result.blockTime ?? null,
    feeLamports: result.meta?.fee ?? 0,
    succeeded: result.meta?.err === null,
    signers,
    memos,
    rpcEndpoint: endpoint,
  };
}

export function solscanTxUrl(signature: string, network: SolanaNetwork): string {
  const cluster = network === "devnet" ? "?cluster=devnet" : "";
  return `https://solscan.io/tx/${signature}${cluster}`;
}

export function solscanAccountUrl(address: string, network: SolanaNetwork): string {
  const cluster = network === "devnet" ? "?cluster=devnet" : "";
  return `https://solscan.io/account/${address}${cluster}`;
}

export function formatShortKey(value: string, head = 6, tail = 5): string {
  if (value.length <= head + tail + 3) return value;
  return `${value.slice(0, head)}...${value.slice(-tail)}`;
}

export function formatTimestamp(unixSeconds: number | null): string {
  if (!unixSeconds) return "Unconfirmed time";
  const d = new Date(unixSeconds * 1000);
  return d.toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}
