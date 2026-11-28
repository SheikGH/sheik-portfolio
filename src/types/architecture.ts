export type ArchitectureTopic = {
  id: string;
  title: string;
  summary: string;
  mermaid: string;
  technologies: string[];
  advantages: string[];
  realWorldUsage: string;
  /** Conceptual examples are not claims of a specific employer implementation. */
  conceptual: boolean;
};

export type AiCapabilityStatus = "implemented" | "learning" | "planned";

export type AiCapability = {
  id: string;
  title: string;
  status: AiCapabilityStatus;
  summary: string;
  businessValue: string;
  relatedTopics?: string[];
};

export type AiExample = {
  id: string;
  title: string;
  status: AiCapabilityStatus;
  description: string;
};

export type AiInnovationContent = {
  intro: string;
  enterpriseAngle: string;
  capabilities: AiCapability[];
  examples: AiExample[];
  positioningNote: string;
};
