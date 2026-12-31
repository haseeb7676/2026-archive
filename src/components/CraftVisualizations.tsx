import { CheckCircle2 } from "lucide-react";
import {
  DOMAIN_BREAKDOWN,
  MILESTONES,
  MONTHLY_ACTIVITY,
} from "../data/archiveData";

export function CraftVisualizations() {
  const maxCount = Math.max(...MONTHLY_ACTIVITY.map((m) => m.count), 1);
  const totalMilestones = MILESTONES.length;

  return (
    <section id="craft" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">Section II · Craft & Focus</div>
            <h2 className="section-title">How 2026 Compounded</h2>
            <p className="section-desc">
              A quiet autumn of foundational client writing gave way to an
              intense December across technical documentation, QA testing,
              security disclosures, and Solana tooling.
            </p>
          </div>
        </div>

        <div className="charts-grid">
          <div className="chart-card">
            <h3 className="chart-title">Monthly Milestone Cadence</h3>
            <p className="chart-sub">
              Verified major milestones logged from August through December 2026
            </p>
            <svg
              viewBox="0 0 460 220"
              width="100%"
              role="img"
              aria-label="Bar chart of verified 2026 milestones by month from August to December"
            >
              {[0, 2, 4, 6].map((tick) => {
                const y = 175 - (tick / maxCount) * 135;
                return (
                  <g key={tick}>
                    <line
                      x1="36"
                      y1={y}
                      x2="444"
                      y2={y}
                      stroke="var(--border-hairline)"
                      strokeDasharray={tick === 0 ? undefined : "3 4"}
                    />
                    <text
                      x="26"
                      y={y + 4}
                      textAnchor="end"
                      fill="var(--text-muted)"
                      fontSize="11"
                      fontFamily="var(--font-mono)"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {MONTHLY_ACTIVITY.map((item, index) => {
                const colWidth = 78;
                const x = 52 + index * colWidth;
                const barHeight =
                  item.count === 0 ? 6 : (item.count / maxCount) * 135;
                const y = 175 - barHeight;
                const fill =
                  item.count >= 4
                    ? "var(--accent-terracotta)"
                    : item.count > 0
                      ? "var(--accent-jade)"
                      : "var(--border-strong)";

                return (
                  <g key={item.month}>
                    <rect
                      x={x}
                      y={y}
                      width="44"
                      height={barHeight}
                      rx="6"
                      fill={fill}
                      opacity={item.count === 0 ? 0.45 : 0.92}
                    />
                    <text
                      x={x + 22}
                      y={y - 8}
                      textAnchor="middle"
                      fill="var(--text-primary)"
                      fontSize="12"
                      fontWeight="600"
                      fontFamily="var(--font-mono)"
                    >
                      {item.count}
                    </text>
                    <text
                      x={x + 22}
                      y="196"
                      textAnchor="middle"
                      fill="var(--text-secondary)"
                      fontSize="12"
                      fontFamily="var(--font-mono)"
                    >
                      {item.month}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="chart-card">
            <h3 className="chart-title">Domain Focus Breakdown</h3>
            <p className="chart-sub">
              Distribution of the {totalMilestones} verified 2026 archive
              milestones across core tracks
            </p>

            <div className="domain-bars">
              {DOMAIN_BREAKDOWN.map((d) => {
                const pct = Math.round((d.count / totalMilestones) * 100);
                return (
                  <div key={d.label}>
                    <div className="domain-item-head">
                      <span>{d.label}</span>
                      <span style={{ fontFamily: "var(--font-mono)" }}>
                        {d.count} / {totalMilestones} ({pct}%)
                      </span>
                    </div>
                    <div className="domain-track">
                      <div
                        className="domain-fill"
                        style={{
                          width: `${pct}%`,
                          background: d.colorVar,
                        }}
                      />
                    </div>
                    <div className="domain-note">{d.note}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chart-card full">
            <h3 className="chart-title">
              uTest Academy Mastery Ledger (28 / 28 Courses at 100%)
            </h3>
            <p className="chart-sub">
              Every square represents one completed uTest Academy course with a
              100% quiz score, followed by verified practice-cycle approvals.
            </p>

            <div className="utest-grid" aria-label="28 completed uTest Academy courses">
              {Array.from({ length: 28 }, (_, i) => (
                <div
                  key={i}
                  className="utest-cell"
                  title={`uTest Academy Course #${i + 1}: 100% Quiz Score`}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
              ))}
            </div>

            <div className="checklist-row">
              <div className="check-pill">
                <CheckCircle2 size={16} />
                28 / 28 Academy Quizzes at 100%
              </div>
              <div className="check-pill">
                <CheckCircle2 size={16} />
                Introduction to Testing: Test Case Approved
              </div>
              <div className="check-pill">
                <CheckCircle2 size={16} />
                Functional Bug Report Approved by TTL
              </div>
              <div className="check-pill">
                <CheckCircle2 size={16} />
                Phone-First Discipline (OPPO A96)
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
