import type { AiInnovationContent } from "@/types/architecture";

export const aiInnovation: AiInnovationContent = {
  intro:
    "I focus on practical AI for enterprise software — document intelligence, survey assistants, chatbots and developer productivity — while staying honest about what is delivered in professional contexts, what I am learning, and what is planned.",
  enterpriseAngle:
    "Traditional enterprise applications can be enhanced with AI without replacing core architecture. APIs, workflows and databases remain the system of record; AI becomes an orchestration layer that extracts data, drafts survey structure, answers questions and accelerates routine work under clear controls.",
  positioningNote:
    "This is applied AI engineering for product features and delivery speed — not AI/ML research scientist positioning. Hope AI coursework is in progress alongside professional delivery.",
  capabilities: [
    {
      id: "document-intelligence",
      title: "Document Intelligence",
      status: "implemented",
      summary:
        "Extracting identity and structured data from images, PDFs and Excel to reduce manual entry in enterprise back-office workflows.",
      businessValue:
        "Less manual data entry and faster preparation of survey or case content in professional delivery contexts.",
    },
    {
      id: "generative-ai",
      title: "Generative AI",
      status: "implemented",
      summary:
        "Using LLMs to assist survey building and convert mixed inputs (images, screenshots, Excel, Word, voice) into structured survey JSON.",
      businessValue:
        "Faster content creation and guided authoring experiences in survey and internal tools.",
      relatedTopics: ["ai-chatbot"],
    },
    {
      id: "chatbots",
      title: "AI Chatbots",
      status: "implemented",
      summary:
        "Integrating survey-building and assistant experiences into enterprise Angular/.NET applications.",
      businessValue:
        "Lower friction for authors and operators working with complex enterprise screens and survey flows.",
      relatedTopics: ["ai-chatbot"],
    },
    {
      id: "nlp",
      title: "NLP fundamentals",
      status: "implemented",
      summary:
        "Applying language-understanding support including Arabic-English transcription across documents, voice and video in relevant project contexts.",
      businessValue:
        "Broader input channels for enterprise content capture and downstream workflows.",
    },
    {
      id: "ml-forecasting",
      title: "ML-assisted forecasting support",
      status: "implemented",
      summary:
        "Contributed to ML-based population and economic-growth forecasting support alongside enterprise application delivery.",
      businessValue:
        "Supports data-driven planning inputs without claiming research-scientist ownership of model science.",
    },
    {
      id: "ai-assisted-dev",
      title: "AI-assisted software development",
      status: "implemented",
      summary:
        "Using Cursor AI, GitHub Copilot and Claude to accelerate scaffolding, reviews, documentation and delivery — including reusable Clean Architecture templates.",
      businessValue:
        "Reported ~40% development-time savings and faster project foundation setup when paired with coding standards and review.",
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
      id: "doc-extraction",
      title: "AI document and identity extraction",
      status: "implemented",
      description:
        "Extract structured fields from images, PDFs and Excel for enterprise survey and back-office workflows.",
    },
    {
      id: "survey-generation",
      title: "AI-powered survey generation",
      status: "implemented",
      description:
        "Assist authors by turning mixed inputs into structured survey JSON and guided survey-building chatbot flows.",
    },
    {
      id: "nlp-transcription",
      title: "Arabic-English NLP transcription support",
      status: "implemented",
      description:
        "Language support across documents, voice and video in relevant professional contexts.",
    },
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
      id: "ai-scaffolding",
      title: "AI-assisted coding and project scaffolding",
      status: "implemented",
      description:
        "Accelerate Clean Architecture project setup and routine implementation with AI tooling and reusable templates such as Scripts_Auto_DotNetCore.",
    },
  ],
};
