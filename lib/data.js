/* Portfolio content — all real, from the brief. ES module export. */
export const PORTFOLIO = {
  person: {
    name: "Dhananjay Panage",
    nameUpper: "DHANANJAY PANAGE",
    title: "Generative AI Engineer",
    location: "Mumbai, India",
    subtitle: "3+ years · LangGraph · RAG · Multi-Agent Systems · AWS · FastAPI",
    tagline: "Building production-grade agentic AI systems and event-driven backends.",
    email: "dhananjaypanage11@gmail.com",
    links: {
      github: "https://github.com/dhananjay1438",
      linkedin: "https://linkedin.com/in/dhananjay-panage",
      stackoverflow: "https://stackoverflow.com/users/9676206/linux-geek",
      resume: "/dhananjay_panage_gen_ai_resume.pdf",
    },
  },

  about:
    "Generative AI Engineer with 3+ years building production-grade agentic AI systems and event-driven backends. Deep expertise in Multi-Agent Orchestration (LangGraph), RAG, and LLM-powered backend engineering. Contributed to flagship AI products at Aditya Birla Group — including a chairman-level financial intelligence platform, an NL-to-SQL enterprise interface, and an agentic presentation-generation pipeline.",

  stats: [
    { value: 3, suffix: "+", label: "Years building AI & backends" },
    { value: 4, suffix: "", label: "Agent systems shipped" },
    { value: 3, suffix: "", label: "Flagship ABG AI products" },
  ],

  experience: [
    {
      role: "Gen AI Engineer",
      org: "Birla AI Labs · Aditya Birla Group",
      period: "Mar 2025 — Present",
      current: true,
      points: [
        "Chairman-Level Financial Intelligence Platform — multi-agent RAG, SQL analytics, natural-language queries.",
        "Database Chat NL-to-SQL Agent — deployed across multiple ABG business units.",
        "Agentic Presentation Generation Pipeline — analyze → enrich → generate → render.",
        "Multi-Agent Deep Research Pipeline — LangGraph 6-agent chain with a coverage-audit loop.",
        "Provider-Agnostic RAG Pipeline — swappable embedder / vector store / LLM, with a semantic cache.",
      ],
    },
    {
      role: "Lead Software Developer",
      org: "Phynart · Smart Home IoT",
      period: "Mar 2023 — Jan 2025",
      current: false,
      points: [
        "Architected 5 core microservices + 6 AWS Lambda event processors (SNS → SQS → Lambda).",
        "Sole backend engineer reporting to the CTO; cut p95 latency from ~1s to 200–300ms.",
        "Zero critical production incidents across a 22-month tenure.",
      ],
    },
  ],

  projects: [
    {
      name: "Agentic Presentation Pipeline",
      stack: ["LangGraph", "LangChain", "FastAPI", "Pydantic"],
      desc: "Natural-language request → fully rendered slide deck via a 5-stage agentic pipeline.",
      tag: "Agentic",
    },
    {
      name: "Financial Intelligence Platform",
      stack: ["LangGraph", "Pinecone", "PostgreSQL", "FastAPI"],
      desc: "Chairman-level multi-agent RAG for Aditya Birla Group analytics and decision support.",
      tag: "Multi-Agent RAG",
    },
    {
      name: "Database Chat (NL-to-SQL)",
      stack: ["LangChain", "LangGraph", "PostgreSQL", "FastAPI"],
      desc: "Plain-English questions → accurate SQL over complex enterprise schemas.",
      tag: "NL-to-SQL",
    },
    {
      name: "Multi-Agent Deep Research",
      stack: ["LangGraph", "Pinecone", "Async I/O", "Pydantic"],
      desc: "A 6-agent research chain with a coverage-audit loop that closes its own gaps.",
      tag: "Research",
    },
  ],

  skills: [
    { group: "Gen AI / LLMs", items: ["LangGraph", "LangChain", "Multi-Agent Systems", "RAG", "Agentic Workflows", "Prompt Engineering", "Semantic Caching", "NL-to-SQL"] },
    { group: "Models & Tooling", items: ["OpenAI", "Anthropic (Claude)", "Vector Search", "LangSmith", "Pydantic"] },
    { group: "Data & Storage", items: ["Pinecone", "Redis", "PostgreSQL"] },
    { group: "Backend & APIs", items: ["FastAPI", "Async I/O", "Microservices", "Next.js", "REST APIs"] },
    { group: "Cloud & Infra", items: ["AWS", "GCP", "Azure", "Lambda", "SQS", "SNS", "Step Functions", "App Runner", "Docker", "CI/CD"] },
    { group: "Integrations", items: ["Microsoft Graph", "Teams API", "Calendar API"] },
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  ],

  nav: [
    { id: "about", label: "About" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" },
  ],
};
