// Single source of truth for site content.
// Keeping copy here means the components stay structural and content is editable in one place.

export const site = {
  name: "Adil Cholas",
  role: "Product Manager — Fintech & AI",
  email: "adilcholas@gmail.com",
  location: "Kochi, India · works globally",
  links: {
    linkedin: "https://www.linkedin.com/in/adil-cholas",
    github: "https://github.com/adilcholas",
    medium: "https://medium.com/@adilcholas",
    cv: "/Adil_Cholas_Product_Manager.pdf",
  },
};

export const hero = {
  eyebrow: "Product Manager — Fintech & AI",
  headline: ["I build products from", "every seat at the table."],
  subline:
    "Product leader with engineering hands, design instincts, and an operator's view of the business. Driving 0-to-1 AI and fintech products at Finlytyx AI Labs.",
  primary: { label: "View selected work", href: "#work" },
  secondary: { label: "How I operate", href: "#principles" },
};

export const proof = [
  { figure: "5+ yrs", label: "Product · Design · Engineering" },
  { figure: "100+", label: "Developers mentored" },
  { figure: "First-cycle", label: "VAPT certification" },
  { figure: "UN HQ, NYC", label: "Speaker — CSW69" },
];

export const pillars = [
  {
    n: "01",
    title: "Business",
    earned: "Finlytyx · CUSAT MBA",
    body: "I treat the P&L as a product constraint, not someone else's problem — acquisition strategy, pricing experiments, segment bets.",
  },
  {
    n: "02",
    title: "Technology",
    earned: "Ewire Softtech",
    body: "3+ years shipping cross-platform fintech to first-cycle VAPT certification. Feasibility gets validated in the meeting, not two sprints later.",
  },
  {
    n: "03",
    title: "Design",
    earned: "Beegains",
    body: "A professional UX research and prototyping background. User pain points are observed firsthand, never imported from a deck.",
  },
  {
    n: "04",
    title: "Execution",
    earned: "Every release since 2020",
    body: "Backlogs owned end-to-end, every deliverable reviewed against spec, Mixpanel evidence driving the next sprint.",
  },
];

export const principles = [
  {
    n: "01",
    title: "Review every deliverable against the original spec",
    body: "Design, code, copy — checked against acceptance criteria before QA, so misalignment is caught early instead of late.",
  },
  {
    n: "02",
    title: "Evidence over opinion",
    body: "Real sessions in Mixpanel set the next sprint's priorities. Funnel behaviour decides the roadmap, not the loudest voice in the room.",
  },
  {
    n: "03",
    title: "Allocate on capacity and skill, not availability",
    body: "Quarterly goals broken into weekly deliverables, assigned to fit — which has cut rework cycles noticeably.",
  },
  {
    n: "04",
    title: "Acquisition friction is product feedback",
    body: "I sit in on sales conversations and user calls, then feed real objections straight back into the roadmap as fixes.",
  },
  {
    n: "05",
    title: "Ship with security from day one",
    body: "Releases hit VAPT certification on the first audit cycle, not the third — security is a design input, not a final gate.",
  },
];

export type CaseStudy = {
  slug: string;
  title: string;
  sector: string;
  role: string;
  timeframe: string;
  status: string;
  outcome: string;
  pillars: string;
  context: string;
  constraint: string;
  roleDetail: string;
  decisions: {
    n: string;
    call: string;
    options: string;
    why: string;
    pillars: string;
    result: string;
  }[];
  results: string[];
  reflection: string;
};

export const work: CaseStudy[] = [
  {
    slug: "finx",
    title: "FinX",
    sector: "Fintech · Collections",
    role: "Product Development Lead",
    timeframe: "2022 — 2025",
    status: "Shipped",
    outcome:
      "Turned a manual, spreadsheet-heavy recovery process into a tracked, prioritized pipeline with configurable rule logic and agent dashboards.",
    pillars: "Technology × Business",
    context:
      "Field and digital recovery teams were running collections out of spreadsheets — no prioritization, no audit trail, and recovery policy changes meant a developer round-trip every time.",
    constraint:
      "Recovery rules varied per client and changed often. Hard-coding the workflow meant a release per policy change; the business needed flexibility without handing operators a developer's complexity.",
    roleDetail:
      "Owned roadmap input and feature prioritization alongside leadership, and acted as the connective tissue between design, engineering, and QA through to release.",
    decisions: [
      {
        n: "01 / 03",
        call: "A configurable rules engine over hard-coded recovery flows",
        options: "hard-coded flows (fast) · rules engine (flexible) · full BPM suite (heavy)",
        why: "Per-client policy variance made hard-coding a release treadmill; a BPM suite was operator-hostile overkill.",
        pillars: "TECHNOLOGY × BUSINESS",
        result: "Policy changes became configuration, not deployment.",
      },
      {
        n: "02 / 03",
        call: "Agent dashboards organized around prioritized queues",
        options: "flat task list · status board · prioritized queue",
        why: "Recovery value concentrates in a few accounts; surfacing them first changed how agents spent their day.",
        pillars: "DESIGN × EXECUTION",
        result: "Agents worked the highest-value accounts first by default.",
      },
    ],
    results: [
      "Spreadsheet-driven recovery replaced by a tracked pipeline",
      "Policy changes shipped as configuration, not code",
      "Field and digital recovery unified under one rule model",
    ],
    reflection:
      "I'd invest earlier in instrumenting the agent dashboards. We shipped the prioritization logic before we could measure how agents actually moved through queues, and the first round of tuning was more intuition than evidence than I'd like.",
  },
  {
    slug: "openmcq",
    title: "OpenMCQ",
    sector: "EdTech · AI",
    role: "Product Manager",
    timeframe: "2024 — present",
    status: "Live",
    outcome:
      "An AI-powered engine that generates and adapts MCQ practice from source material — paired with a payment-funnel redesign that addressed a real drop-off problem.",
    pillars: "Design × Execution",
    context:
      "Educators needed a faster path from syllabus to assessment, and learners needed targeted revision. The generation worked — but a measurable share of users abandoned at the payment step.",
    constraint:
      "Generation quality and adaptivity had to stay high while the funnel was reworked, and the redesign had to earn trust before asking for payment — not after.",
    roleDetail:
      "Ran the product direction, conducted the UX research on the payment drop-off, and scoped a value-first onboarding redesign that moved the paywall behind a demonstrated outcome.",
    decisions: [
      {
        n: "01 / 02",
        call: "Value-first onboarding — show the outcome before the paywall",
        options: "paywall up front · trial credits · value-first reveal",
        why: "Research showed users abandoned before they had experienced the core value; asking for payment first inverted the trust sequence.",
        pillars: "DESIGN × BUSINESS",
        result: "Payment was reframed as a continuation of value already felt.",
      },
    ],
    results: [
      "Generation-to-assessment path compressed for educators",
      "Payment drop-off diagnosed through first-hand UX research",
      "Onboarding redesigned around demonstrated value, not promises",
    ],
    reflection:
      "The research should have come before the first funnel, not after. We built the obvious flow, watched it leak, then learned why — a sequence I now reverse by default.",
  },
  {
    slug: "imuthoot-gold",
    title: "iMuthoot Gold",
    sector: "Fintech · Regulated",
    role: "Product Development Lead",
    timeframe: "2022 — 2025",
    status: "Shipped",
    outcome:
      "A gold-backed financial-services app built to handle high-trust, regulated workflows on a clean, mobile-first experience.",
    pillars: "Technology × Execution",
    context:
      "Gold-backed lending carries regulatory weight and high transaction trust. The product had to feel effortless to a customer while satisfying compliance and security underneath.",
    constraint:
      "Regulated workflows leave little room for shortcuts, and security certification couldn't be a final gate — it had to be designed in from the first sprint.",
    roleDetail:
      "Owned the requirements-to-release pipeline and the design–engineering handoff, ensuring the release cleared VAPT certification on the first audit cycle.",
    decisions: [
      {
        n: "01 / 02",
        call: "Security certification treated as a design input, not a final gate",
        options: "certify at the end · certify per-milestone · design-to-certify",
        why: "Retrofitting security after build is where fintech timelines die; baking it in protected the schedule.",
        pillars: "TECHNOLOGY × EXECUTION",
        result: "VAPT cleared on the first audit cycle, not the third.",
      },
    ],
    results: [
      "First-cycle VAPT certification",
      "Regulated workflows on a mobile-first experience",
      "Requirements-to-release pipeline owned end-to-end",
    ],
    reflection:
      "Designing to certify worked, but it front-loads effort the team feels before they see the payoff. I'd spend more time early showing why the discipline pays — the schedule it protects isn't visible until the audit.",
  },
  {
    slug: "elocker",
    title: "eLocker",
    sector: "Verification · Trust",
    role: "Product Manager",
    timeframe: "2021 — 2022",
    status: "Shipped",
    outcome:
      "A verification layer connecting issuing authorities, holders, and verifiers — with a trust model that made direct verification possible without intermediaries.",
    pillars: "Business × Design",
    context:
      "Document verification relied on intermediaries. The opportunity was a trust model that let verifiers confirm authenticity directly from the issuing authority.",
    constraint:
      "Trust models live or die on their sharing permissions. Get the permission boundaries wrong and you either leak data or break verification entirely.",
    roleDetail:
      "Owned the spec — defining the trust model and the sharing permissions that made direct verification work between three distinct parties.",
    decisions: [
      {
        n: "01 / 02",
        call: "Permission model centered on the holder, not the verifier",
        options: "verifier-pull · authority-push · holder-mediated",
        why: "Holder-mediated sharing kept consent with the person the document is about, which the trust model depended on.",
        pillars: "DESIGN × BUSINESS",
        result: "Direct verification without an intermediary holding the data.",
      },
    ],
    results: [
      "Direct verification without intermediaries",
      "Trust model spanning issuers, holders, and verifiers",
      "Sharing permissions specified from first principles",
    ],
    reflection:
      "The trust model was right; the rollout underestimated how much issuing authorities needed hand-holding to adopt a new permission paradigm. The spec was the easy part.",
  },
  {
    slug: "cashier",
    title: "Cashier",
    sector: "Fintech · Operations",
    role: "Product Development Lead",
    timeframe: "2022 — 2025",
    status: "Shipped",
    outcome:
      "An end-to-end cash management system covering counter operations, reconciliation, and audit trails — designed around real branch workflows.",
    pillars: "Design × Technology",
    context:
      "Finance teams needed to close the day cleanly. Existing tools ignored how a branch actually moves cash across counter operations and reconciliation.",
    constraint:
      "Branch workflows are habitual and unforgiving; a system that fought the way tellers already worked would simply be bypassed.",
    roleDetail:
      "Designed the system around observed branch workflows so reconciliation and audit trails fit the day instead of interrupting it.",
    decisions: [
      {
        n: "01 / 02",
        call: "Model the system on the real end-of-day sequence",
        options: "ledger-first · counter-first · day-close-first",
        why: "Tellers think in the rhythm of the day's close; matching that sequence made the tool feel like an aid, not an audit.",
        pillars: "DESIGN × TECHNOLOGY",
        result: "Finance teams could close the day cleanly, with trails intact.",
      },
    ],
    results: [
      "Counter operations, reconciliation, and audit in one flow",
      "Designed around observed branch behaviour",
      "Clean day-close for finance teams",
    ],
    reflection:
      "I'd have shadowed more branches before locking the day-close sequence. Branches varied more than our first sample suggested, and a couple of edge-case workflows surfaced late.",
  },
];

export const speaking = {
  headline: "I can hold a room as well as I can ship a release.",
  body: "Product leadership shows up in front of people, not just in a backlog. From the UN Headquarters in New York to developer cohorts in Kochi, I translate hard technical ideas into something an audience can actually use.",
  highlight: {
    title: "Youth Empowerment Engagement — CSW69",
    place: "United Nations Headquarters, New York",
    body: "Represented youth perspective at the 69th session of the Commission on the Status of Women — speaking to an international audience on empowerment and opportunity.",
  },
  stats: [
    { figure: "100+", label: "Developers mentored" },
    { figure: "500+", label: "Students — career workshops" },
    { figure: "2", label: "Ed-tech platforms — curriculum built" },
  ],
  topics: [
    "Building AI products that earn user trust",
    "0-to-1 product in fintech and regulated spaces",
    "Careers in product for engineers and designers",
  ],
};

export const writing = [
  { title: "Why I review every deliverable against the original spec", date: "May 2026" },
  { title: "Designing to certify: security as a product input", date: "Apr 2026" },
  { title: "Acquisition friction is the best product feedback you'll get", date: "Mar 2026" },
];
