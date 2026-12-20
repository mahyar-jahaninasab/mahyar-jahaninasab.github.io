// All site content lives here. Every line comes from the career-coach profile
// (master CV, evidence bank E-xxx, publications.csv PUB-xxx) or from the papers / repos themselves.

export const person = {
  name: "Mahyar Jahani-Nasab",
  role: "AI Engineer",
  focusLine: "LLM applications, AI agents & backend systems",
  affiliation: "Research at Monash University · VL4AI Lab",
  location: "Melbourne, Australia",
  workRights: "Full-time work rights in Australia until March 2030", // D-006 wording
  email: "mahyarjahaninasab@gmail.com",
  links: {
    lab: "https://vl4ai.erc.monash.edu/",
    labName: "Vision & Language for Embodied AI (VL4AI) Lab",
    monash: "https://www.monash.edu/",
    linkedin: "https://www.linkedin.com/in/mahyar-jahaninasab-050342115",
    github: "https://github.com/mahyar-jahaninasab",
    scholar: "https://scholar.google.com/citations?hl=en&user=D2dQ6R8AAAAJ",
  },
};

export const focus = [
  "LLM applications",
  "AI agents",
  "RAG & vector search",
  "Fine-tuning",
  "Production monitoring",
  "Planning for AI agents",
];

// Paper cards, newest first. The home page shows the first two; /publications shows all.
// Descriptions written for an industry reader, from each paper's abstract.
export const featuredPapers = [
  {
    title: "Many Plans at Once: Diverse Top-Quality Planning in Continuous Time",
    authors: "Mahyar Jahani-Nasab, Hamid Rezatofighi, Mor Vered, Buser Say",
    venue: "Preprint 2026",
    topic: "AI agents · planning",
    img: "/research/mpao.webp",
    desc: "Most planners give an AI agent one answer. MPAO gives it many good options at once, so a system can still act when its first choice fails. Neural networks propose candidate plans, a checker keeps only the ones that meet every constraint, and the search shifts toward what works. Against five established methods on the same compute budget, it was the only one to solve all 40 test problems.", // E-016, paper abstract
    links: [{ label: "arXiv", href: "https://arxiv.org/abs/2611.27012" }],
    first: true,
  },
  {
    title: "PING: A Physics-Informed Neuro-Symbolic Generator for Continuous-Time Planning",
    authors: "Mahyar Jahani-Nasab, Hamid Rezatofighi, Mor Vered, Buser Say",
    venue: "ICAPS 2026",
    topic: "Generative AI · verification",
    img: "/research/ping.webp",
    desc: "Generative AI for planning with no training data. Untrained neural networks generate thousands of candidate plans in parallel, and a verification engine checks each one against the rules and physics of the task, so only safe, feasible plans come out. Tested on navigation, reservoir control and HVAC (building climate) control.", // PUB-006 abstract
    links: [
      { label: "Paper", href: "https://doi.org/10.1609/icaps.v36i1.42820" },
      { label: "Code", href: "https://github.com/mahyar-jahaninasab/PING" },
    ],
    first: true,
  },
  {
    title: "Enhancing convergence speed with feature enforcing physics-informed neural networks using boundary conditions as prior knowledge",
    authors: "Mahyar Jahani-Nasab, Mohamad Ali Bijarchi",
    venue: "Scientific Reports 2024",
    topic: "Physics-informed ML",
    img: "/sakhtar.webp",
    desc: "Physics-informed neural networks learn from equations as well as data, but they are slow and unreliable to train. FE-PINN builds known conditions into the model up front, so training is faster and fails less often. Open-source code included.", // PUB-001, E-013
    links: [
      { label: "Paper", href: "https://www.nature.com/articles/s41598-024-74711-y" },
      { label: "Code", href: "https://github.com/mahyar-jahaninasab/Feature-Enforcing-PINN" },
    ],
    first: true,
  },
  {
    title: "Revising recurrent neural networks to eliminate numerical derivatives in forming physics-informed loss terms with respect to time",
    authors: "Mahyar Jahani-Nasab, Mohamad Ali Bijarchi",
    venue: "Computational Mechanics 2026",
    topic: "Continuous-time RNN",
    img: "/MIRNN.webp",
    desc: "A recurrent neural network redesigned so it can learn from physics equations over time using exact gradients, which removes a source of numerical error in time-series models.", // PUB-002, E-014
    links: [{ label: "Paper", href: "https://link.springer.com/article/10.1007/s00466-025-02691-5" }],
    first: true,
  },
];

export const otherPapers = [
  {
    authors: "M Seyedi, MM Dodangeh, M Jahani-Nasab, MA Bijarchi",
    title: "Optimization of heat transfer and pressure drop in corrugated channels with varying arc configurations using pattern search and neural networks",
    venue: "Applied Thermal Engineering, 2025",
    href: "",
  },
  {
    authors: "M Rezaeian, Y Bahari, D Bandi, A Montazeri, M Jahaninasab, et al.",
    title: "Thermal conductivity of boronated-holey graphene under mechanical strain: Insights from molecular dynamics",
    venue: "Physica B: Condensed Matter, 2024",
    href: "https://doi.org/10.1016/j.physb.2024.416400",
  },
  {
    authors: "M Jahaninasab, E Taheran, SA Zarabadi, M Aghaei, A Rajabpour",
    title: "A novel approach for reducing feature space dimensionality and developing a universal machine learning model for coated tubes in cross-flow heat exchangers",
    venue: "Energies, 2023",
    href: "https://doi.org/10.3390/en16135185",
  },
];

// Engineering: what I built at each job, named, with the stack used.
export const jobs = [
  {
    company: "Maddyie Labs",
    role: "AI Engineer",
    dates: "Jul 2026 – Oct 2026",
    place: "Melbourne · hybrid",
    note: "AI start-up. The role ended when the company closed in Oct 2026.",
    builds: [
      { name: "Agent orchestration engine", text: "Two-stage engine that picks specialised agents through vector search over agent cards, then routes each request to a suitable LLM tier.", stack: "vector retrieval · multi-tier LLM routing" }, // E-004
      { name: "Graph-RAG compliance platform", text: "Multi-tenant platform for audit and compliance document analysis, with multi-hop retrieval across fragmented corporate filings.", stack: "Graph-RAG · multi-tenant · Python" }, // E-001
      { name: "Graph maintenance jobs", text: "Four background batch jobs: entity resolution, edge pruning, Leiden community detection and automated community summaries.", stack: "entity resolution · Leiden · batch processing" }, // E-002
      { name: "Storage library", text: "Maintained an embedded library that gives services one interface to object storage for binary assets and PostgreSQL for metadata and execution state.", stack: "Google Cloud Storage · MinIO · PostgreSQL" }, // E-003
    ],
  },
  {
    company: "Solico Group",
    role: "AI Software Engineer",
    dates: "Nov 2024 – Jul 2025",
    place: "Tehran · hybrid",
    note: "Product Innovation Team, full-time.",
    builds: [
      { name: "Async RAG backend", text: "Backend microservice for document processing and vector retrieval pipelines.", stack: "Python · FastAPI · asyncio" }, // E-005
      { name: "Production vector database", text: "Scaled Weaviate from a prototype to a multi-replica, fault-tolerant service at 98.7% availability, and added contextual chunking that cut over-chunking by 22%.", stack: "Weaviate · semantic chunking" }, // E-008
      { name: "Handwritten order agent", text: "Fine-tuned TrOCR on Persian handwriting, then used LLM function calling so agents turn handwritten sales orders into shopping-cart updates.", stack: "TrOCR (ViT) · function calling · agents" }, // E-010
      { name: "Real-time voice agent (co-built)", text: "Speech-to-text and streaming text-to-speech over bi-directional WebSockets, with sub-150 ms conversational latency.", stack: "Faster-Whisper · CTranslate2 INT8 · XTTS v2 · WebSockets" }, // E-011
      { name: "Small-model fine-tuning", text: "Led fine-tuning of sub-1B-parameter models on company documents, with synthetic training data filtered by an LLM judge. Adapter training ran up to 5× faster with Unsloth and 4-bit QLoRA.", stack: "Unsloth · QLoRA · LLM-as-a-judge" }, // E-006, E-007
      { name: "LLM and GPU observability", text: "Monitoring for time to first token, time per output token, goodput, context faithfulness and embedding drift.", stack: "Prometheus · Grafana · DCGM · Langfuse · Arize Phoenix" }, // E-009
    ],
  },
  {
    company: "Sharif University of Technology",
    role: "AI Developer / Researcher (part-time)",
    dates: "Aug 2022 – Aug 2024",
    place: "Tehran · on site",
    note: "About 20 hours a week, building ML systems for industry partner Mobarakeh Steel Company.",
    builds: [
      { name: "Steel temperature forecasting", text: "Online ML system that forecasts steel temperature in real time from plant sensor data, with an approve/override step for operators.", stack: "time-series ML · online learning · human in the loop" }, // E-012
      { name: "FE-PINN and continuous-time RNN", text: "Two ML frameworks for physics-informed training, both published as first-author papers.", stack: "PyTorch · automatic differentiation", href: "/publications/" }, // E-013, E-014
    ],
  },
];

// Public repos (github.com/mahyar-jahaninasab), descriptions from each repo's README.
export const repos = [
  { name: "PING", lang: "Python", href: "https://github.com/mahyar-jahaninasab/PING", text: "Training-free continuous-time planner from the ICAPS 2026 paper. Generation, parallel verification and refinement pipeline." },
  { name: "factclash", lang: "Python", href: "https://github.com/mahyar-jahaninasab/factclash", text: "Work in progress. A library that sits between retrieval and the final LLM call and detects contradictory facts in the context before they cause hallucinations." },
  { name: "Feature-Enforcing-PINN", lang: "Python · Jupyter", href: "https://github.com/mahyar-jahaninasab/Feature-Enforcing-PINN", text: "Code for the Scientific Reports paper on faster, more reliable PINN training." },
  { name: "DL_codes", lang: "Python · Jupyter", href: "https://github.com/mahyar-jahaninasab/DL_codes", text: "Modern AI algorithms implemented from scratch, including VAEs, GANs, diffusion models, a character-level RNN and adapter fine-tuning for RoBERTa." },
];

// CV llm-ai-engineer-v2, Technical Skills
export const toolbox = [
  { group: "LLMs & agents", items: "LLMs, RAG, Graph-RAG, agent orchestration, tool calling, LLM evaluation" },
  { group: "Backend", items: "Python, FastAPI, asyncio, PostgreSQL, REST APIs, WebSockets" },
  { group: "Retrieval & data", items: "Weaviate, vector databases, semantic chunking, entity resolution, GCS, MinIO" },
  { group: "Models", items: "PyTorch, QLoRA, Unsloth, TrOCR, Faster-Whisper, XTTS v2" },
  { group: "Delivery", items: "Docker, Git, CI/CD, Linux, Prometheus, Grafana, Langfuse, Arize Phoenix" },
];

export const education = [
  { degree: "PhD, Artificial Intelligence and Data Science", school: "Monash University", dates: "", href: "https://vl4ai.erc.monash.edu/", note: "VL4AI Lab" },
  { degree: "MSc, AI and Data Science", school: "Sharif University of Technology, Tehran", dates: "", href: "", note: "Research-based" },
  { degree: "BSc, Engineering (Robotics)", school: "Imam Khomeini International University, Qazvin", dates: "", href: "", note: "" },
];

// Career announcement post is left out of the home page list.
export const hiddenPostSlugs = ["closing-a-chapter-opening-a-new-one"];
