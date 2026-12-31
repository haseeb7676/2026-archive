import { useEffect, useState } from "react";
import {
  Check,
  Copy,
  MapPin,
  Moon,
  Smartphone,
  Sun,
  User,
  Wallet,
} from "lucide-react";
import { PROFILE } from "./data/archiveData";
import {
  fetchEpochTelemetry,
  formatShortKey,
  type EpochTelemetry,
} from "./lib/solana";
import { ChronicleTimeline } from "./components/ChronicleTimeline";
import { CraftVisualizations } from "./components/CraftVisualizations";
import { SolanaCapsuleStudio } from "./components/SolanaCapsuleStudio";
import { SealedEnvelope } from "./components/SealedEnvelope";

export function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [telemetry, setTelemetry] = useState<EpochTelemetry | null>(null);
  const [pulseLoading, setPulseLoading] = useState(false);
  const [copiedWallet, setCopiedWallet] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const refreshPulse = async () => {
    setPulseLoading(true);
    try {
      const info = await fetchEpochTelemetry("mainnet-beta");
      setTelemetry(info);
    } catch {
      // Keep last known telemetry or show offline indicator
    } finally {
      setPulseLoading(false);
    }
  };

  useEffect(() => {
    refreshPulse();
  }, []);

  const copyWallet = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.solanaWallet);
      setCopiedWallet(true);
      window.setTimeout(() => setCopiedWallet(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand-mark">
            <div className="brand-seal">26</div>
            <div>
              <div className="brand-title">Archive No. 01 · FY 2026</div>
              <div className="brand-sub">Haseeb Hussain (Kaze)</div>
            </div>
          </div>

          <nav className="header-nav" aria-label="Primary navigation">
            <a className="nav-link" href="#chronicle">
              Chronicle
            </a>
            <a className="nav-link" href="#craft">
              Craft &amp; Metrics
            </a>
            <a className="nav-link" href="#solana-studio">
              Solana Capsule
            </a>
            <a className="nav-link" href="#note-2027">
              Note to 2027
            </a>
          </nav>

          <div className="header-controls">
            <button
              type="button"
              className="pulse-pill"
              onClick={refreshPulse}
              title="Click to refresh live Solana Mainnet telemetry"
            >
              <span
                className={`pulse-dot ${telemetry ? "" : "offline"}`}
              />
              {pulseLoading
                ? "Syncing Solana..."
                : telemetry
                  ? `Epoch ${telemetry.epoch} · Slot ${telemetry.absoluteSlot.toLocaleString()}`
                  : "Solana Mainnet"}
            </button>

            <button
              type="button"
              className="theme-btn"
              onClick={() =>
                setTheme((prev) => (prev === "light" ? "dark" : "light"))
              }
              aria-label="Toggle archival theme"
            >
              {theme === "light" ? (
                <>
                  <Moon size={14} /> Midnight Ledger
                </>
              ) : (
                <>
                  <Sun size={14} /> Archival Paper
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <div className="issue-kicker">
              DEV New Year Challenge · Personal Monograph · Dec 31, 2026
            </div>

            <h1 className="hero-title">
              Built From a Phone: The <em>2026 Archive</em> of Haseeb Hussain
            </h1>

            <p className="hero-lead">
              A verified record of a year spent turning an OPPO A96 in Gujrat,
              Pakistan into a technical writing desk, a QA lab, a Web3 research
              station, and an on-chain Solana time capsule.
            </p>

            <div className="meta-strip">
              <div className="meta-chip">
                <User size={14} />
                <span>
                  {PROFILE.name} ({PROFILE.alias})
                </span>
              </div>
              <div className="meta-chip">
                <MapPin size={14} />
                <span>{PROFILE.location}</span>
              </div>
              <div className="meta-chip">
                <Smartphone size={14} />
                <span>{PROFILE.device}</span>
              </div>
              <div className="meta-chip">
                <Wallet size={14} />
                <code>{formatShortKey(PROFILE.solanaWallet, 6, 5)}</code>
                <button
                  type="button"
                  className="copy-inline"
                  onClick={copyWallet}
                  aria-label="Copy Solana wallet address"
                >
                  {copiedWallet ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
            </div>

            <div className="counters-grid">
              <div className="counter-card">
                <div className="counter-value">28 / 28</div>
                <div className="counter-label">uTest Academy Courses</div>
                <div className="counter-sub">100% score on every quiz</div>
              </div>
              <div className="counter-card">
                <div className="counter-value">4</div>
                <div className="counter-label">Core Disciplines</div>
                <div className="counter-sub">
                  Docs, Web3, QA &amp; Security
                </div>
              </div>
              <div className="counter-card">
                <div className="counter-value">1</div>
                <div className="counter-label">Primary Device</div>
                <div className="counter-sub">OPPO A96 phone-first craft</div>
              </div>
              <div className="counter-card">
                <div className="counter-value mono">
                  {telemetry
                    ? telemetry.absoluteSlot.toLocaleString()
                    : "Syncing..."}
                </div>
                <div className="counter-label">Live Solana Mainnet Slot</div>
                <div className="counter-sub">
                  {telemetry
                    ? `Epoch ${telemetry.epoch} via JSON-RPC`
                    : "Connecting to public RPC"}
                </div>
              </div>
            </div>
          </div>
        </section>

        <ChronicleTimeline />
        <CraftVisualizations />
        <SolanaCapsuleStudio />
        <SealedEnvelope />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <strong>2026 Archive</strong> · Built by {PROFILE.name} (
            {PROFILE.alias}) for the DEV New Year Challenge. Anchored with the
            Solana SPL Memo Program.
          </div>
          <div className="footer-links">
            <a
              href={`https://github.com/${PROFILE.githubHandle}/2026-archive`}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a href={PROFILE.blogUrl} target="_blank" rel="noreferrer">
              n8n Docs Blog
            </a>
            <a
              href="https://x.com/Haseeb_eth"
              target="_blank"
              rel="noreferrer"
            >
              @Haseeb_eth
            </a>
            <a
              href="https://dev.to/challenges/new-year-2026-12-30"
              target="_blank"
              rel="noreferrer"
            >
              DEV Challenge
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
