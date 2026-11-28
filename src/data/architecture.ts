import type { ArchitectureTopic } from "@/types/architecture";

/**
 * Architecture diagrams as Mermaid source. Keep employer-specific details out —
 * diagrams are conceptual teaching/showcase assets.
 */
export const architectureTopics: ArchitectureTopic[] = [
  {
    id: "clean-architecture",
    title: "Clean Architecture",
    summary:
      "Organizes enterprise applications so business rules stay independent of UI frameworks, databases and external services.",
    mermaid: `flowchart TB
  UI["Presentation / UI<br/>Angular · React · APIs"]
  APP["Application Layer<br/>Use Cases · CQRS Handlers"]
  DOM["Domain Layer<br/>Entities · Rules · Interfaces"]
  INF["Infrastructure<br/>EF Core · SQL · Oracle · Messaging"]

  UI --> APP
  APP --> DOM
  INF --> DOM
  APP --> INF`,
    technologies: [
      "ASP.NET Core",
      "C#",
      "MediatR",
      "Entity Framework Core",
      "Dependency Injection",
    ],
    advantages: [
      "Business logic remains testable and framework-agnostic.",
      "Clear dependency direction reduces accidental coupling.",
      "Supports long-lived enterprise systems that must evolve safely.",
    ],
    realWorldUsage:
      "Useful for enterprise survey platforms, back-office systems and API backends where domain rules must outlive UI or ORM choices.",
    conceptual: true,
  },
  {
    id: "microservices",
    title: "Microservices Architecture",
    summary:
      "Splits a large system into independently deployable services aligned to business capabilities, communicating over APIs.",
    mermaid: `flowchart LR
  Client["Clients<br/>Web · Mobile"] --> GW["API Gateway"]
  GW --> S1["Survey Service"]
  GW --> S2["Workflow Service"]
  GW --> S3["Identity / Auth"]
  S1 --> DB1[(Survey DB)]
  S2 --> DB2[(Workflow DB)]
  S1 -. events .-> BUS["Message Bus"]
  S2 -. events .-> BUS`,
    technologies: [
      "ASP.NET Core Web API",
      "API Gateway",
      "REST",
      "Docker fundamentals",
      "Oracle / SQL Server",
    ],
    advantages: [
      "Teams can deliver and scale services independently.",
      "Failures can be isolated to a bounded context.",
      "Enables technology choices per service when justified.",
    ],
    realWorldUsage:
      "Common in government and enterprise platforms where survey, workflow, reporting and identity concerns should not share one monolith database model.",
    conceptual: true,
  },
  {
    id: "cqrs",
    title: "CQRS",
    summary:
      "Command Query Responsibility Segregation separates write operations from read models so each can be optimized independently.",
    mermaid: `flowchart TB
  UI["UI / API Consumers"]
  CMD["Commands<br/>Create · Update · Workflow"]
  QRY["Queries<br/>Read Models · Projections"]
  WRITE[(Write Store)]
  READ[(Read Store / Views)]

  UI --> CMD
  UI --> QRY
  CMD --> WRITE
  WRITE -. project .-> READ
  QRY --> READ`,
    technologies: ["MediatR", "ASP.NET Core", "EF Core", "SQL Server", "Oracle"],
    advantages: [
      "Read paths can be shaped for screens without complicating writes.",
      "Complex workflows stay explicit as commands.",
      "Pairs naturally with Clean Architecture application layers.",
    ],
    realWorldUsage:
      "Helpful when back-office screens need rich listings while write-side workflows enforce strict business validation.",
    conceptual: true,
  },
  {
    id: "api-gateway",
    title: "API Gateway",
    summary:
      "A single entry point that routes client requests to backend services and centralizes cross-cutting concerns.",
    mermaid: `flowchart TB
  Web["Angular / React Clients"] --> GW["API Gateway"]
  Mobile["Mobile / Partners"] --> GW
  GW --> AUTH["AuthN / AuthZ"]
  GW --> RT["Routing · Rate Limits · Logging"]
  RT --> SVC1["Service A"]
  RT --> SVC2["Service B"]
  RT --> SVC3["Service C"]`,
    technologies: ["API Gateway", "REST APIs", "ASP.NET Core", "Swagger"],
    advantages: [
      "Clients talk to one stable edge instead of many service URLs.",
      "Security, logging and throttling can be applied consistently.",
      "Backend service topology can change without rewriting every client.",
    ],
    realWorldUsage:
      "Typical for microservices-based enterprise portals where browsers should not call every internal service directly.",
    conceptual: true,
  },
  {
    id: "ai-chatbot",
    title: "Enterprise AI Chatbot Architecture",
    summary:
      "Conceptual reference for adding an AI assistant to enterprise apps using an orchestration layer over LLMs, RAG, MCP tools, FAQ and data services.",
    mermaid: `flowchart TB
  FE["Angular Frontend"] --> API["ASP.NET Core API"]
  API --> ORCH["AI Orchestration Layer"]
  ORCH --> LLM["LLM"]
  ORCH --> RAG["RAG"]
  ORCH --> MCP["MCP Tools"]
  ORCH --> FAQ["FAQ"]
  ORCH --> DOCS["Document Search"]
  ORCH --> DB["Database Services"]`,
    technologies: [
      "Angular",
      "ASP.NET Core",
      "RAG",
      "MCP",
      "Ollama / LLM providers",
      "SQL Server",
    ],
    advantages: [
      "Keeps AI concerns behind a controllable orchestration boundary.",
      "Allows mixing FAQ, documents and database tools per question type.",
      "Supports gradual adoption without rewriting the whole enterprise app.",
    ],
    realWorldUsage:
      "Conceptual pattern for e-commerce assistants, survey help chatbots and internal knowledge assistants. Not a claim that every component is live in Estbyaan.",
    conceptual: true,
  },
  {
    id: "rag",
    title: "RAG Architecture",
    summary:
      "Retrieval-Augmented Generation grounds model answers in your documents so responses stay closer to approved enterprise content.",
    mermaid: `flowchart LR
  Q["User Question"] --> ORCH["Orchestrator"]
  ORCH --> RET["Retriever"]
  RET --> IDX["Document Index / Embeddings"]
  RET --> CTX["Top-K Context"]
  CTX --> LLM["LLM"]
  Q --> LLM
  LLM --> ANS["Grounded Answer + Citations"]`,
    technologies: ["RAG", "Embeddings", "Document stores", "ASP.NET Core", "LLM"],
    advantages: [
      "Reduces hallucinated answers for policy and product questions.",
      "Lets teams update knowledge by refreshing documents, not retraining models.",
      "Works well for FAQ expansion and document Q&A scenarios.",
    ],
    realWorldUsage:
      "Learning and implementation projects use RAG for document-based answers; enterprise rollout should add governance, citation and access control.",
    conceptual: true,
  },
  {
    id: "mcp",
    title: "MCP Integration Architecture",
    summary:
      "Model Context Protocol (MCP) connects an AI orchestrator to tools and data sources through a consistent tool interface.",
    mermaid: `flowchart TB
  USER["User / Chat UI"] --> ORCH["AI Orchestrator"]
  ORCH --> MCP["MCP Host"]
  MCP --> T1["Tool: FAQ Search"]
  MCP --> T2["Tool: Document Lookup"]
  MCP --> T3["Tool: Database Query"]
  MCP --> T4["Tool: App Actions"]
  T1 --> DATA[(Enterprise Data & Services)]
  T2 --> DATA
  T3 --> DATA
  T4 --> DATA`,
    technologies: ["MCP", "LLM tooling", "ASP.NET Core", "SQL Server", "APIs"],
    advantages: [
      "Tools can be added without redesigning the chat UI every time.",
      "Encourages explicit, auditable tool calls instead of opaque prompts only.",
      "Supports composing FAQ, documents and database assistants safely.",
    ],
    realWorldUsage:
      "Used in learning chatbot work to demonstrate tool-calling patterns. Production use should enforce authorization and least-privilege tool scopes.",
    conceptual: true,
  },
];

export function getArchitectureTopic(id: string): ArchitectureTopic | undefined {
  return architectureTopics.find((topic) => topic.id === id);
}
