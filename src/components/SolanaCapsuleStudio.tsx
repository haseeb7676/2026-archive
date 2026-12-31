import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Fingerprint,
  RefreshCw,
  Search,
  ShieldCheck,
  Terminal,
  Wallet,
} from "lucide-react";
import { PROFILE } from "../data/archiveData";
import {
  buildCanonicalCapsulePayload,
  buildMemoString,
  buildSolanaCliMemoCommand,
  computeSha256Hex,
  fetchWalletSnapshot,
  formatShortKey,
  formatTimestamp,
  getBrowserSolanaProvider,
  MEMO_PROGRAM_ID,
  sealCapsuleWithWallet,
  solscanAccountUrl,
  solscanTxUrl,
  verifyMemoTransaction,
  type SolanaNetwork,
  type VerifiedMemoProof,
  type WalletSnapshot,
} from "../lib/solana";

type StudioTab = "explorer" | "seal" | "verify";

const SAMPLE_REFLECTION =
  "Built my 2026 craft phone-first from Gujrat, Pakistan: launched @Inkedbyhaseeb, shipped n8n docs, scored 100% on 28/28 uTest courses, and anchored this archive to Solana.";

export function SolanaCapsuleStudio() {
  const [tab, setTab] = useState<StudioTab>("explorer");
  const [network, setNetwork] = useState<SolanaNetwork>("mainnet-beta");

  // Explorer state
  const [walletInput, setWalletInput] = useState(PROFILE.solanaWallet);
  const [walletData, setWalletData] = useState<WalletSnapshot | null>(null);
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);

  // Capsule Sealer state
  const [author, setAuthor] = useState("Haseeb Hussain (Kaze)");
  const [message, setMessage] = useState(SAMPLE_REFLECTION);
  const [sha256Hex, setSha256Hex] = useState("");
  const [sealing, setSealing] = useState(false);
  const [sealError, setSealError] = useState<string | null>(null);
  const [sealedTx, setSealedTx] = useState<{
    signature: string;
    signer: string;
    network: SolanaNetwork;
  } | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Verifier state
  const [verifySig, setVerifySig] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);
  const [proof, setProof] = useState<VerifiedMemoProof | null>(null);

  const canonicalPayload = useMemo(
    () => buildCanonicalCapsulePayload(author, message),
    [author, message]
  );

  useEffect(() => {
    let active = true;
    computeSha256Hex(canonicalPayload).then((hex) => {
      if (active) setSha256Hex(hex);
    });
    return () => {
      active = false;
    };
  }, [canonicalPayload]);

  const memoString = useMemo(
    () => buildMemoString(sha256Hex.slice(0, 16) || "computing", author, message),
    [sha256Hex, author, message]
  );

  const memoByteLength = useMemo(
    () => new TextEncoder().encode(memoString).length,
    [memoString]
  );

  const cliCommand = useMemo(
    () => buildSolanaCliMemoCommand(memoString, PROFILE.solanaWallet, network),
    [memoString, network]
  );

  const loadWallet = async (addr: string, net: SolanaNetwork) => {
    setWalletLoading(true);
    setWalletError(null);
    try {
      const snap = await fetchWalletSnapshot(addr, net);
      setWalletData(snap);
    } catch (err) {
      setWalletError(err instanceof Error ? err.message : "Failed to fetch wallet");
    } finally {
      setWalletLoading(false);
    }
  };

  useEffect(() => {
    loadWallet(walletInput, network);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [network]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSealWithWallet = async () => {
    setSealing(true);
    setSealError(null);
    setSealedTx(null);
    try {
      const res = await sealCapsuleWithWallet(memoString, network);
      setSealedTx({
        signature: res.signature,
        signer: res.signer,
        network,
      });
    } catch (err) {
      setSealError(err instanceof Error ? err.message : "Transaction failed");
    } finally {
      setSealing(false);
    }
  };

  const handleVerify = async (sigOverride?: string) => {
    const targetSig = (sigOverride ?? verifySig).trim();
    if (!targetSig) return;
    setVerifying(true);
    setVerifyError(null);
    setProof(null);
    try {
      const result = await verifyMemoTransaction(targetSig, network);
      setProof(result);
    } catch (err) {
      setVerifyError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setVerifying(false);
    }
  };

  const hasBrowserWallet =
    typeof window !== "undefined" && Boolean(getBrowserSolanaProvider());

  return (
    <section id="solana-studio" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">
              Section III · Best Use of Solana
            </div>
            <h2 className="section-title">Solana On-Chain Time Capsule Studio</h2>
            <p className="section-desc">
              Live Solana JSON-RPC wallet telemetry, SHA-256 cryptographic
              fingerprinting, SPL Memo Program sealing (
              <code>{formatShortKey(MEMO_PROGRAM_ID, 6, 6)}</code>), and
              independent on-chain proof verification.
            </p>
          </div>
        </div>

        <div className="solana-shell">
          <div className="solana-toolbar">
            <div className="tab-group" role="tablist">
              <button
                type="button"
                className={`tab-btn ${tab === "explorer" ? "active" : ""}`}
                onClick={() => setTab("explorer")}
              >
                <Wallet size={15} /> Wallet Explorer
              </button>
              <button
                type="button"
                className={`tab-btn ${tab === "seal" ? "active" : ""}`}
                onClick={() => setTab("seal")}
              >
                <Fingerprint size={15} /> Seal 2026 Capsule
              </button>
              <button
                type="button"
                className={`tab-btn ${tab === "verify" ? "active" : ""}`}
                onClick={() => setTab("verify")}
              >
                <ShieldCheck size={15} /> Verify On-Chain Proof
              </button>
            </div>

            <div className="network-toggle" aria-label="Solana network">
              <button
                type="button"
                className={`net-btn ${network === "mainnet-beta" ? "active" : ""}`}
                onClick={() => setNetwork("mainnet-beta")}
              >
                Mainnet
              </button>
              <button
                type="button"
                className={`net-btn ${network === "devnet" ? "active" : ""}`}
                onClick={() => setNetwork("devnet")}
              >
                Devnet
              </button>
            </div>
          </div>

          <div className="solana-body">
            {tab === "explorer" && (
              <div>
                <div className="input-row">
                  <input
                    type="text"
                    className="text-input mono"
                    value={walletInput}
                    onChange={(e) => setWalletInput(e.target.value)}
                    placeholder="Enter any Solana Base58 wallet address"
                    aria-label="Solana wallet address"
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={walletLoading}
                    onClick={() => loadWallet(walletInput, network)}
                  >
                    <RefreshCw size={15} />
                    {walletLoading ? "Querying RPC..." : "Inspect Wallet"}
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setWalletInput(PROFILE.solanaWallet);
                      loadWallet(PROFILE.solanaWallet, network);
                    }}
                  >
                    Haseeb&apos;s Wallet
                  </button>
                </div>

                {walletError && (
                  <div className="alert-box error">{walletError}</div>
                )}

                {walletData && (
                  <>
                    <div className="telemetry-grid">
                      <div className="telemetry-box">
                        <div className="telemetry-k">Live SOL Balance</div>
                        <div className="telemetry-v">
                          {walletData.sol.toFixed(6)} SOL
                        </div>
                        <div className="counter-sub">
                          {walletData.lamports.toLocaleString()} lamports
                        </div>
                      </div>
                      <div className="telemetry-box">
                        <div className="telemetry-k">Inspected Address</div>
                        <div className="telemetry-v">
                          {formatShortKey(walletData.address, 8, 6)}
                        </div>
                        <div className="counter-sub">
                          <a
                            href={solscanAccountUrl(walletData.address, walletData.network)}
                            target="_blank"
                            rel="noreferrer"
                            style={{ color: "var(--accent-jade)" }}
                          >
                            Open on Solscan <ExternalLink size={11} />
                          </a>
                        </div>
                      </div>
                      <div className="telemetry-box">
                        <div className="telemetry-k">RPC Node &amp; Cluster</div>
                        <div className="telemetry-v" style={{ fontSize: "0.86rem" }}>
                          {walletData.network}
                        </div>
                        <div className="counter-sub">
                          {walletData.rpcEndpoint.replace("https://", "")}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "10px",
                      }}
                    >
                      <strong style={{ fontSize: "0.9rem" }}>
                        Recent Confirmed Signatures ({walletData.signatures.length})
                      </strong>
                      <span className="counter-sub">
                        Live JSON-RPC getSignaturesForAddress
                      </span>
                    </div>

                    {walletData.signatures.length === 0 ? (
                      <div className="alert-box info">
                        No recent transactions returned on {walletData.network} for{" "}
                        <code>{formatShortKey(walletData.address)}</code>. You can
                        paste any active Solana wallet address above to inspect its
                        live on-chain footprint, or switch to{" "}
                        <strong>Seal 2026 Capsule</strong> to write an immutable
                        SPL Memo entry.
                      </div>
                    ) : (
                      <div className="tx-list">
                        {walletData.signatures.map((tx) => (
                          <div key={tx.signature} className="tx-row">
                            <div>
                              <a
                                href={solscanTxUrl(tx.signature, walletData.network)}
                                target="_blank"
                                rel="noreferrer"
                                className="tx-sig"
                              >
                                {formatShortKey(tx.signature, 10, 8)}{" "}
                                <ExternalLink size={12} />
                              </a>
                              <div className="counter-sub">
                                Slot {tx.slot.toLocaleString()} ·{" "}
                                {formatTimestamp(tx.blockTime)}
                                {tx.memo ? ` · Memo: ${tx.memo}` : ""}
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn-secondary"
                              onClick={() => {
                                setVerifySig(tx.signature);
                                setTab("verify");
                                handleVerify(tx.signature);
                              }}
                            >
                              Inspect Memo
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {tab === "seal" && (
              <div>
                <div className="input-row">
                  <input
                    type="text"
                    className="text-input"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    placeholder="Your name or handle"
                    aria-label="Capsule author"
                  />
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setAuthor("Haseeb Hussain (Kaze)");
                      setMessage(SAMPLE_REFLECTION);
                    }}
                  >
                    Load Haseeb&apos;s 2026 Reflection
                  </button>
                </div>

                <textarea
                  className="text-area"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write a 2026 milestone or message to your 2027 self..."
                  aria-label="Time capsule message"
                />

                <div className="telemetry-grid">
                  <div className="telemetry-box">
                    <div className="telemetry-k">Web Crypto SHA-256 Digest</div>
                    <div className="telemetry-v" style={{ fontSize: "0.78rem" }}>
                      {sha256Hex ? sha256Hex.slice(0, 32) + "..." : "Computing..."}
                    </div>
                  </div>
                  <div className="telemetry-box">
                    <div className="telemetry-k">SPL Memo Program ID</div>
                    <div className="telemetry-v" style={{ fontSize: "0.78rem" }}>
                      {formatShortKey(MEMO_PROGRAM_ID, 10, 8)}
                    </div>
                  </div>
                  <div className="telemetry-box">
                    <div className="telemetry-k">Memo UTF-8 Budget</div>
                    <div
                      className="telemetry-v"
                      style={{
                        color:
                          memoByteLength > 566
                            ? "var(--accent-terracotta)"
                            : "var(--accent-jade)",
                      }}
                    >
                      {memoByteLength} / 566 bytes
                    </div>
                  </div>
                </div>

                <div style={{ marginBottom: "14px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "6px",
                    }}
                  >
                    <span className="telemetry-k">
                      On-Chain SPL Memo Payload
                    </span>
                    <button
                      type="button"
                      className="expand-btn"
                      onClick={() => handleCopy("memo", memoString)}
                    >
                      {copiedKey === "memo" ? (
                        <>
                          <Check size={13} /> Copied
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy Payload
                        </>
                      )}
                    </button>
                  </div>
                  <div className="code-block">{memoString}</div>
                </div>

                <div className="input-row" style={{ alignItems: "center" }}>
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={sealing || !message.trim() || memoByteLength > 566}
                    onClick={handleSealWithWallet}
                  >
                    <Wallet size={15} />
                    {sealing
                      ? "Awaiting Wallet Signature..."
                      : `Seal on Solana ${network === "devnet" ? "Devnet" : "Mainnet"} (Phantom / Solflare)`}
                  </button>
                  <span className="counter-sub">
                    {hasBrowserWallet
                      ? "Browser Solana wallet detected."
                      : "No browser wallet detected; use the CLI command below."}
                  </span>
                </div>

                {sealError && <div className="alert-box error">{sealError}</div>}

                {sealedTx && (
                  <div className="alert-box success">
                    <strong>Capsule Sealed On-Chain!</strong> Signature:{" "}
                    <code>{formatShortKey(sealedTx.signature, 12, 10)}</code>{" "}
                    <a
                      href={solscanTxUrl(sealedTx.signature, sealedTx.network)}
                      target="_blank"
                      rel="noreferrer"
                      style={{ textDecoration: "underline", marginLeft: 8 }}
                    >
                      View on Solscan
                    </a>
                    <button
                      type="button"
                      className="btn-secondary"
                      style={{ marginLeft: 12, padding: "4px 10px" }}
                      onClick={() => {
                        setVerifySig(sealedTx.signature);
                        setTab("verify");
                        handleVerify(sealedTx.signature);
                      }}
                    >
                      Verify Proof
                    </button>
                  </div>
                )}

                <div style={{ marginTop: "20px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "6px",
                    }}
                  >
                    <span className="telemetry-k">
                      <Terminal size={12} style={{ verticalAlign: "middle" }} />{" "}
                      Zero-Wallet Solana CLI Command ({network})
                    </span>
                    <button
                      type="button"
                      className="expand-btn"
                      onClick={() => handleCopy("cli", cliCommand)}
                    >
                      {copiedKey === "cli" ? (
                        <>
                          <Check size={13} /> Copied CLI
                        </>
                      ) : (
                        <>
                          <Copy size={13} /> Copy CLI Command
                        </>
                      )}
                    </button>
                  </div>
                  <div className="code-block">{cliCommand}</div>
                </div>
              </div>
            )}

            {tab === "verify" && (
              <div>
                <div className="input-row">
                  <input
                    type="text"
                    className="text-input mono"
                    value={verifySig}
                    onChange={(e) => setVerifySig(e.target.value)}
                    placeholder="Paste any Solana transaction signature (Mainnet or Devnet)"
                    aria-label="Solana transaction signature"
                  />
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={verifying || !verifySig.trim()}
                    onClick={() => handleVerify()}
                  >
                    <Search size={15} />
                    {verifying ? "Verifying..." : "Verify Transaction"}
                  </button>
                </div>

                <p className="counter-sub" style={{ marginTop: 0 }}>
                  Queries <code>getTransaction</code> with{" "}
                  <code>jsonParsed</code> encoding on Solana {network} and
                  extracts any SPL Memo UTF-8 instruction data.
                </p>

                {verifyError && (
                  <div className="alert-box error">{verifyError}</div>
                )}

                {proof && (
                  <div className="proof-cert">
                    <div className="proof-stamp">
                      <ShieldCheck size={14} />
                      {proof.succeeded
                        ? "Confirmed On-Chain Proof"
                        : "Transaction Failed On-Chain"}
                    </div>

                    <div className="telemetry-grid">
                      <div className="telemetry-box">
                        <div className="telemetry-k">Block Slot</div>
                        <div className="telemetry-v">
                          {proof.slot.toLocaleString()}
                        </div>
                      </div>
                      <div className="telemetry-box">
                        <div className="telemetry-k">Timestamp</div>
                        <div className="telemetry-v" style={{ fontSize: "0.86rem" }}>
                          {formatTimestamp(proof.blockTime)}
                        </div>
                      </div>
                      <div className="telemetry-box">
                        <div className="telemetry-k">Network Fee</div>
                        <div className="telemetry-v">
                          {(proof.feeLamports / 1_000_000_000).toFixed(6)} SOL
                        </div>
                      </div>
                    </div>

                    {proof.memos.length > 0 ? (
                      <div>
                        <div className="telemetry-k" style={{ marginBottom: 6 }}>
                          Extracted SPL Memo Instruction(s)
                        </div>
                        {proof.memos.map((m, idx) => (
                          <div
                            key={idx}
                            className="code-block"
                            style={{ marginBottom: 8 }}
                          >
                            {m.text}
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="alert-box info">
                        This transaction is confirmed on Solana {proof.network},
                        but it does not contain an SPL Memo instruction.
                      </div>
                    )}

                    <div style={{ marginTop: 12, fontSize: "0.82rem" }}>
                      Signer:{" "}
                      <code>
                        {proof.signers[0]
                          ? formatShortKey(proof.signers[0], 10, 8)
                          : "Unknown"}
                      </code>{" "}
                      ·{" "}
                      <a
                        href={solscanTxUrl(proof.signature, proof.network)}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: "var(--accent-jade)", fontWeight: 600 }}
                      >
                        Open Full Transaction on Solscan{" "}
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
