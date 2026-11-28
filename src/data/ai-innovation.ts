import type { AiInnovationContent } from "@/types/architecture";

export const aiInnovation: AiInnovationContent = {
  intro:
    "I focus on practical AI for enterprise software — assistants, document intelligence and developer productivity — while staying honest about what is implemented, what I am learning, and what is planned.",
  enterpriseAngle:
    "Traditional enterprise applications can be enhanced with AI without replacing core architecture. APIs, workflows and databases remain the system of record; AI becomes an orchestration layer that answers questions, drafts content and accelerates routine work under clear controls.",
  positioningNote:
    "This is applied AI engineering for product features and delivery speed — not AI/ML research scientist positioning.",
  capabilities: [
    {
      id: "generative-ai",
      title: "Generative AI",
      status: "learning",
      summary:
        "Using LLMs to draft responses, generate structured content and assist users inside business applications.",
      businessValue:
        "Faster content creation and guided user experiences in surveys, support and internal tools.",
      relatedTopics: ["ai-chatbot"],
    },
    {
      id: "rag",
      title: "Retrieval-Augmented Generation (RAG)",
      status: "learning",
      summary:
        "Grounding answers in approved documents and knowledge bases instead of relying on the model alone.",
      businessValue:
        "More trustworthy FAQ and policy answers with a path to citations and content ownership.",
      relatedTopics: ["rag"],
    },
    {
      id: "mcp",
      title: "Model Context Protocol (MCP)",
      status: "learning",
      summary:
        "Connecting assistants to tools — FAQ search, documents, databases and app actions — through a consistent protocol.",
      businessValue:
        "Extensible assistants that can take safe, explicit actions beyond chat text.",
      relatedTopics: ["mcp"],
    },
    {
      id: "chatbots",
      title: "AI Chatbots",
      status: "learning",
      summary:
        "Integrating chatbot experiences into Angular/.NET applications for FAQs, guided help and knowledge Q&A.",
      businessValue:
        "Lower support friction and faster onboarding for complex enterprise screens.",
      relatedTopics: ["ai-chatbot"],
    },
    {
      id: "nlp",
      title: "NLP fundamentals",
      status: "learning",
      summary:
        "Applying language-understanding basics for intent handling, extraction and chatbot quality.",
      businessValue:
        "Better routing of user questions into FAQ, documents or workflow tools.",
    },
    {
      id: "document-intelligence",
      title: "Document Intelligence",
      status: "planned",
      summary:
        "Extracting structure and meaning from documents to feed surveys, search and downstream workflows.",
      businessValue:
        "Less manual data entry and faster preparation of survey or case content.",
    },
    {
      id: "ai-assisted-dev",
      title: "AI-assisted software development",
      status: "implemented",
      summary:
        "Using Cursor AI, GitHub Copilot and Claude to accelerate scaffolding, reviews, documentation and delivery.",
      businessValue:
        "Reported development-time savings and higher consistency when paired with coding standards and review.",
    },
    {
      id: "ai-architecture",
      title: "AI application architecture",
      status: "learning",
      summary:
        "Designing orchestration layers that combine LLMs, RAG, MCP tools and enterprise APIs behind Clean Architecture boundaries.",
      businessValue:
        "Lets teams adopt AI incrementally without coupling business systems to a single model vendor.",
      relatedTopics: ["ai-chatbot", "rag", "mcp"],
    },
  ],
  examples: [
    {
      id: "faq-chatbot",
      title: "FAQ chatbot",
      status: "learning",
      description:
        "Answer common product or process questions from curated FAQ content before escalating to humans.",
    },
    {
      id: "document-qa",
      title: "Document question answering",
      status: "learning",
      description:
        "Retrieve relevant document chunks and generate grounded answers for manuals, policies or specs.",
    },
    {
      id: "db-chatbot",
      title: "Database-assisted chatbot",
      status: "learning",
      description:
        "Use controlled tools to answer questions from application data instead of free-form SQL by end users.",
    },
    {
      id: "survey-generation",
      title: "AI-powered survey generation",
      status: "planned",
      description:
        "Assist authors with draft questions and structure for enterprise surveys — initiative/planned depending on program context.",
    },
    {
      id: "ai-scaffolding",
      title: "AI-assisted coding and project scaffolding",
      status: "implemented",
      description:
        "Accelerate Clean Architecture project setup and routine implementation with AI tooling and reusable templates such as Scripts_Auto_DotNetCore.",
    },
  ],
};
