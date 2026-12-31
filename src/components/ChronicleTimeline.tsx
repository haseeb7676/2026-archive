import { useMemo, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
} from "lucide-react";
import {
  MILESTONES,
  type ArchiveMilestone,
  type MilestoneCategory,
} from "../data/archiveData";

const CATEGORIES: Array<"All" | MilestoneCategory> = [
  "All",
  "Writing & Docs",
  "Web3 & Solana",
  "Security & QA",
];

function badgeClass(cat: MilestoneCategory): string {
  if (cat === "Writing & Docs") return "cat-badge writing";
  if (cat === "Web3 & Solana") return "cat-badge web3";
  return "cat-badge security";
}

export function ChronicleTimeline() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | MilestoneCategory
  >("All");
  const [query, setQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "fiverr-launch": true,
    "utest-practice-cycle": true,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MILESTONES.filter((m) => {
      if (selectedCategory !== "All" && m.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        m.title,
        m.summary,
        m.dateStamp,
        m.category,
        m.lesson,
        ...m.tags,
        ...m.fieldNotes,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [selectedCategory, query]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="chronicle" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-num">Section I · Verified Ledger</div>
            <h2 className="section-title">The 2026 Chronicle</h2>
            <p className="section-desc">
              Every verified milestone from August to December 2026, documented
              honestly with field notes and lessons learned.
            </p>
          </div>
          <div className="date-stamp">
            Showing {filtered.length} of {MILESTONES.length} entries
          </div>
        </div>

        <div className="timeline-controls">
          <div className="filter-pills" role="tablist" aria-label="Filter milestones">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`pill-btn ${selectedCategory === cat ? "active" : ""}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} />
            <input
              type="search"
              className="search-input"
              placeholder="Search n8n, uTest, Solana, Fiverr..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search milestones"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="alert-box info">
            No milestones matched your filter. Try clearing the search query or
            switching back to All.
          </div>
        ) : (
          <div className="timeline-list">
            {filtered.map((item: ArchiveMilestone) => {
              const isOpen = !!expandedIds[item.id];
              return (
                <article
                  key={item.id}
                  className="milestone-card"
                  data-cat={item.category}
                >
                  <div className="milestone-top">
                    <div className="milestone-badges">
                      <span className="date-stamp">{item.dateStamp}</span>
                      <span className={badgeClass(item.category)}>
                        {item.category}
                      </span>
                    </div>
                    <button
                      type="button"
                      className="expand-btn"
                      onClick={() => toggleExpand(item.id)}
                      aria-expanded={isOpen}
                    >
                      {isOpen ? (
                        <>
                          Hide Notes <ChevronUp size={14} />
                        </>
                      ) : (
                        <>
                          Field Notes <ChevronDown size={14} />
                        </>
                      )}
                    </button>
                  </div>

                  <h3 className="milestone-title">{item.title}</h3>
                  <p className="milestone-summary">{item.summary}</p>

                  {isOpen && (
                    <div className="milestone-details">
                      <ul className="field-notes">
                        {item.fieldNotes.map((note, idx) => (
                          <li key={idx}>{note}</li>
                        ))}
                      </ul>

                      <div className="lesson-box">
                        <strong>What It Taught Me</strong>
                        {item.lesson}
                      </div>

                      <div className="artifact-row">
                        {item.artifacts?.map((art) => (
                          <a
                            key={art.url}
                            href={art.url}
                            target="_blank"
                            rel="noreferrer"
                            className="artifact-link"
                          >
                            {art.label} <ExternalLink size={13} />
                          </a>
                        ))}
                        {item.tags.map((tag) => (
                          <span key={tag} className="tag-chip">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
