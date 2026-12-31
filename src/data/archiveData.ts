export type MilestoneCategory = "Writing & Docs" | "Web3 & Solana" | "Security & QA";

export interface ArchiveMilestone {
  id: string;
  dateStamp: string;
  monthIndex: number; // 8 = Aug .. 12 = Dec
  monthLabel: string;
  category: MilestoneCategory;
  title: string;
  summary: string;
  fieldNotes: string[];
  lesson: string;
  artifacts?: { label: string; url: string }[];
  tags: string[];
}

export const PROFILE = {
  name: "Haseeb Hussain",
  alias: "Kaze",
  location: "Gujrat, Punjab, Pakistan",
  device: "OPPO A96 (Phone-First Workflow)",
  fiverrHandle: "@Inkedbyhaseeb",
  xHandle: "@Haseeb_eth",
  githubHandle: "haseeb7676",
  blogUrl: "https://haseebhussainwriter.blogspot.com",
  solanaWallet: "5cJEHme98W588kSuxfwR8SAcRLJoB6i5iPT6JB4aQsg",
  memoProgramId: "MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr",
};

export const MILESTONES: ArchiveMilestone[] = [
  {
    id: "fiverr-launch",
    dateStamp: "AUG 2026",
    monthIndex: 8,
    monthLabel: "Aug",
    category: "Writing & Docs",
    title: "Launched @Inkedbyhaseeb on Fiverr (Phone-First)",
    summary:
      "Started a writing and editing practice from an OPPO A96, focusing on clear educational crypto and Web3 content, SEO blog posts, and product comparisons.",
    fieldNotes: [
      "Built the initial seller profile around writing and editing only: no design gimmicks, no outsourcing, just structured clarity.",
      "Focused on making complex Web3 concepts, wallets, and DeFi mechanics understandable for real readers.",
      "Proved that an OPPO A96 and disciplined daily writing can launch a real online service business without a desktop studio.",
    ],
    lesson:
      "Waiting for ideal hardware is procrastination in disguise. Shipping clear work from the tool in your pocket beats planning on a desk you do not own yet.",
    tags: ["Fiverr", "Writing", "Web3", "Phone-First"],
  },
  {
    id: "x-haseeb-eth",
    dateStamp: "NOV 2026",
    monthIndex: 11,
    monthLabel: "Nov",
    category: "Web3 & Solana",
    title: "Built @Haseeb_eth on X (Verified Research Identity)",
    summary:
      "Separated my on-chain research identity from my client writing brand, earned X Premium verification, and tracked early-tester programs and legitimate Web3 opportunities.",
    fieldNotes: [
      "Drew a clean line between @Inkedbyhaseeb (client documentation and editorial work) and @Haseeb_eth (Web3 research, early-tester programs, and on-chain exploration).",
      "Used public threads and contests to sharpen research speed and source verification under real deadlines.",
      "Maintained a strict rule against hype and unverified claims, focusing on verifiable protocol mechanics.",
    ],
    lesson:
      "Separating client craft from public research keeps both sharper. Every claim you publish on-chain or on X should survive someone checking the primary source.",
    artifacts: [{ label: "X Profile (@Haseeb_eth)", url: "https://x.com/Haseeb_eth" }],
    tags: ["X", "Web3 Research", "Early Testers", "Verification"],
  },
  {
    id: "jamathon-blog",
    dateStamp: "DEC 2026 · EARLY",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Writing & Docs",
    title: "Launched Technical Documentation Blog for Jamathon",
    summary:
      "Built haseebhussainwriter.blogspot.com specifically for n8n template creators, showcasing setup guides, workflow sticky notes, READMEs, and listing copy.",
    fieldNotes: [
      "Created a focused, zero-crypto portfolio blog tailored exclusively to automation builders and SaaS workflow creators.",
      "Published structured deliverables: step-by-step setup guides, clear workflow sticky notes, repository READMEs, and conversion-ready listing copy.",
      "Treated documentation as product UX rather than an afterthought.",
    ],
    lesson:
      "A narrow, unmistakable portfolio speaks louder than a general bio. Showing exact README and setup-guide samples removes buyer friction immediately.",
    artifacts: [
      { label: "Documentation Blog", url: "https://haseebhussainwriter.blogspot.com" },
    ],
    tags: ["n8n", "Documentation", "Jamathon", "READMEs"],
  },
  {
    id: "fiverr-reposition",
    dateStamp: "DEC 2026 · MID",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Writing & Docs",
    title: "Repositioned @Inkedbyhaseeb for SaaS & n8n Documentation",
    summary:
      "Evolved my Fiverr positioning to 'n8n Template Documentation Writer for SaaS and AI Tool Creators' with dedicated gigs for AEO articles, SaaS blogs, and comparisons.",
    fieldNotes: [
      "Studied real competitor gigs and buyer search terms instead of guessing titles or generic copy.",
      "Aligned Fiverr gig structure with the new Jamathon documentation samples for consistent positioning across platforms.",
      "Expanded into Answer Engine Optimization (AEO) articles designed for both human readers and AI search engines.",
    ],
    lesson:
      "Positioning is a multiplier. The same writing skill becomes far more valuable when aimed at a specific technical bottleneck like workflow documentation.",
    tags: ["Fiverr", "SaaS", "AEO", "Positioning"],
  },
  {
    id: "web3-security-reports",
    dateStamp: "DEC 2026 · MID-LATE",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Security & QA",
    title: "Submitted Confidential Web3 Security Vulnerability Reports",
    summary:
      "Moved from writing about Web3 infrastructure to actively inspecting open-source repositories and submitting responsible disclosure reports to security teams.",
    fieldNotes: [
      "Read production source code line by line to separate real security flaws from working-as-designed behavior.",
      "Documented reproducible proofs of concept, impact analysis, and clear remediation notes in every disclosure.",
      "Learned to respect negative findings too: confirming an invariant holds is real engineering work, not wasted time.",
    ],
    lesson:
      "Reading code critically changes how you write documentation and how you test software. Security work rewards patience, evidence, and honesty over volume.",
    tags: ["Security", "Bug Bounty", "Open Source", "Disclosure"],
  },
  {
    id: "utest-academy-28",
    dateStamp: "DEC 2026 · LATE",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Security & QA",
    title: "Completed 28/28 uTest Academy Courses at 100%",
    summary:
      "Finished the full uTest Academy curriculum and scored 100% on every single quiz, building a formal foundation in structured QA testing and defect reporting.",
    fieldNotes: [
      "Completed all 28 courses covering exploratory testing, test case execution, environment diagnostics, and bug report field standards.",
      "Treated every quiz as a precision check rather than rushing through for a badge.",
      "Internalized the exact standards Testing Team Leads look for: single-action steps, unambiguous titles, and clean full-screen visual evidence.",
    ],
    lesson:
      "Structured QA is technical writing under pressure. A bug report only helps an engineer when every step is atomic and every claim is proven.",
    tags: ["uTest", "QA", "28/28 Courses", "100% Score"],
  },
  {
    id: "utest-practice-cycle",
    dateStamp: "DEC 2026 · LATE",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Security & QA",
    title: "Passed uTest Introduction to Testing Practice Cycle Requirements",
    summary:
      "Earned approval on both the required Test Case and a reproducible Functional Bug Report after tightening every field to match Testing Team Lead review feedback.",
    fieldNotes: [
      "When an initial issue was flagged as working-as-designed, discarded it cleanly and hunted down an undeniable product-sorting defect instead.",
      "Rewrote the title, isolated 5 single-action reproduction steps, removed redundant environment fields, and uploaded a clean full-screen highlighted capture.",
      "Both the Test Case and the Functional Bug Report were approved by the Testing Team Lead.",
    ],
    lesson:
      "Feedback is not rejection; it is a rubric. Discarding weak work fast and returning with an airtight reproduction is how you earn trust in QA.",
    tags: ["uTest", "Functional Bug", "Approved", "Iteration"],
  },
  {
    id: "solana-2026-archive",
    dateStamp: "DEC 31, 2026",
    monthIndex: 12,
    monthLabel: "Dec",
    category: "Web3 & Solana",
    title: "Anchored the 2026 Archive to Solana Mainnet & Devnet",
    summary:
      "Built this interactive personal archive with live Solana JSON-RPC telemetry, a Web Crypto SHA-256 Time Capsule studio, and an SPL Memo transaction verifier.",
    fieldNotes: [
      "Connected directly to Solana Mainnet and Devnet via multi-endpoint JSON-RPC with automatic CORS-safe fallback.",
      "Implemented real SPL Memo (MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr) signing for Phantom/Solflare alongside a zero-wallet Solana CLI command generator.",
      "Built an on-chain Capsule Verifier so anyone can paste a Solana signature and inspect its immutable UTF-8 memo proof.",
    ],
    lesson:
      "A personal archive is strongest when it is both human and verifiable. Combining editorial storytelling with cryptographic proof makes a year feel tangible.",
    tags: ["Solana", "SPL Memo", "SHA-256", "DEV Challenge"],
  },
];

export const MONTHLY_ACTIVITY = [
  { month: "Aug", count: 1, focus: "Fiverr Launch" },
  { month: "Sep", count: 0, focus: "Client Writing" },
  { month: "Oct", count: 0, focus: "SEO & Reviews" },
  { month: "Nov", count: 1, focus: "X Research Brand" },
  { month: "Dec", count: 6, focus: "Docs, QA, Security & Solana" },
];

export const DOMAIN_BREAKDOWN = [
  {
    label: "Technical Writing & Docs",
    count: 3,
    colorVar: "var(--accent-terracotta)",
    note: "@Inkedbyhaseeb, n8n Jamathon blog, SaaS/AEO positioning",
  },
  {
    label: "Security & QA Engineering",
    count: 3,
    colorVar: "var(--accent-gold)",
    note: "28/28 uTest courses (100%), practice cycle approvals, security disclosures",
  },
  {
    label: "Web3 & Solana Research",
    count: 2,
    colorVar: "var(--accent-jade)",
    note: "@Haseeb_eth verification, Solana RPC & SPL Memo Time Capsule",
  },
];

export const NOTE_TO_2027 = {
  date: "December 31, 2026",
  location: "Gujrat, Punjab, Pakistan",
  salutation: "Dear Haseeb in December 2027,",
  paragraphs: [
    "You spent the second half of 2026 proving something simple to yourself: you do not need a perfect setup to start building real craft. From an OPPO A96 in Gujrat, you launched @Inkedbyhaseeb, narrowed your focus to technical documentation for n8n and SaaS builders, earned 100% across all 28 uTest Academy courses, got your first functional bug report approved, and started auditing open-source Web3 infrastructure with discipline.",
    "When you open this note a year from now, check four things honestly. First, did you turn that technical documentation niche into steady, recurring client work instead of chasing random gigs? Second, did you keep your QA and security standards high, submitting fewer, sharper reports backed by undeniable proofs of concept? Third, did you ship more public tools and code on GitHub instead of only writing about other people's work? Fourth, did you protect your patience during quiet weeks when payouts were slow?",
    "Do not forget how 2026 felt at the end of December: hungry, focused, and unwilling to settle for generic output. Keep your writing human, keep your proofs verifiable, and keep shipping.",
  ],
  signoff: "Haseeb Hussain (Kaze)",
};
