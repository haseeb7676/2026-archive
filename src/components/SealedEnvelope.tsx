import { useState } from "react";
import { Lock, MailOpen } from "lucide-react";
import { NOTE_TO_2027 } from "../data/archiveData";

export function SealedEnvelope() {
  const [opened, setOpened] = useState(false);

  return (
    <section id="note-2027" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">Section IV · Personal Dispatch</div>
            <h2 className="section-title">A Sealed Note to 2027</h2>
            <p className="section-desc">
              Written on December 31, 2026 in Gujrat, Pakistan. Break the seal
              to read the honest checkpoint left for next year.
            </p>
          </div>
        </div>

        <div className="envelope-stage">
          <div className="envelope-card">
            <div className="envelope-flap" />
            {!opened ? (
              <div className="envelope-closed">
                <button
                  type="button"
                  className="wax-seal"
                  onClick={() => setOpened(true)}
                  aria-label="Open sealed note to 2027"
                >
                  27
                </button>
                <div className="date-stamp" style={{ display: "inline-block" }}>
                  SEALED DEC 31, 2026 · GUJRAT, PAKISTAN
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "1.9rem",
                    fontWeight: 400,
                    margin: "14px 0 8px",
                  }}
                >
                  To Haseeb Hussain, December 2027
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    maxWidth: 460,
                    margin: "0 auto 20px",
                    fontSize: "0.92rem",
                  }}
                >
                  Click the wax seal or the button below to unseal the letter.
                </p>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setOpened(true)}
                >
                  <MailOpen size={15} /> Break Seal &amp; Read Letter
                </button>
              </div>
            ) : (
              <div className="letter-paper">
                <div className="letter-meta">
                  <span>{NOTE_TO_2027.date}</span>
                  <span>{NOTE_TO_2027.location}</span>
                </div>
                <h3 className="letter-salutation">{NOTE_TO_2027.salutation}</h3>
                {NOTE_TO_2027.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
                <div className="letter-signoff">{NOTE_TO_2027.signoff}</div>
                <div style={{ marginTop: 24 }}>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setOpened(false)}
                  >
                    <Lock size={14} /> Reseal Envelope
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
