import { badgeImages, certificateImages, cld, cldPdf } from "./assets";

export type Credential = {
  id: string;
  name: string;
  issuer: string;
  group: (typeof credentialGroups)[number];
  kind: "certificate" | "badge";
  /** Verification, credential, or certificate file. */
  href: string;
  image?: string;
  /** Extra badge page when the certificate link stays primary. */
  badgeHref?: string;
};

export const credentialGroups = [
  "n8n",
  "Make",
  "Zapier",
  "Claude Academy",
  "OpenAI Academy",
  "Google Cloud",
  "HubSpot",
  "IBM",
  "Cisco",
  "Hugging Face",
  "Alibaba Cloud",
  "AI Singapore",
] as const;

const certImage = (id: string) => {
  const found = certificateImages.find((item) => item.id === id);
  if (!found) throw new Error(`Missing certificate image ${id}`);
  return found.src;
};

const badgeImage = (id: string) => {
  const found = badgeImages.find((item) => item.id === id);
  if (!found) throw new Error(`Missing badge image ${id}`);
  return found.src;
};

const doc = (path: string) => cld(path, "c_limit,w_1200,f_auto,q_auto");

const claudeImage: Record<string, string> = {
  "claude-101": cldPdf("v1796397224/certificates/claude-academy-badge-claude-101.pdf"),
  "claude-mcp-intro": cldPdf("v1796397229/certificates/claude-academy-badge-introduction-to-model-context-protocol.pdf"),
  "claude-mcp-advanced": cldPdf("v1796397235/certificates/claude-academy-badge-model-context-protocol-advanced-topics.pdf"),
  "claude-code-101": cldPdf("v1796397198/certificates/claude-academy-badge-claude-code-101.pdf"),
  "claude-ai-fluency": cldPdf("v1796397203/certificates/claude-academy-badge-ai-fluency.pdf"),
  "claude-platform-101": cldPdf("v1796397209/certificates/claude-academy-badge-claude-platform-101.pdf"),
  "claude-evals": cldPdf("v1796459088/certificates/claude-introduction-to-evals-certificate.pdf"),
  "claude-tool-use": cldPdf("v1796459088/certificates/claude-tool-use-with-the-messages-api-certificate.pdf"),
  "claude-code-action": cldPdf("v1796459088/certificates/claude-claude-code-in-action-certificate.pdf"),
  "claude-capabilities": cldPdf("v1796545367/certificates/claude-ai-capabilities-and-limitations-certificate.pdf"),
  "claude-human-agent": cldPdf("v1796545367/certificates/claude-building-effective-human-agent-teams-certificate.pdf"),
  "claude-fluency-builders": cldPdf("v1796545367/certificates/claude-ai-fluency-for-builders-certificate.pdf"),
};

const CREDLY_MAKE =
  "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile";

export const credentials: Credential[] = [
  {
    id: "n8n",
    name: "n8n Level 1",
    issuer: "n8n",
    group: "n8n",
    kind: "certificate",
    href: "https://n8n.io/creators/wayphantomme/",
    image: certImage("n8n-level1"),
  },
  {
    id: "n8n-qs101",
    name: "QS101 n8n Quickstart",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "certificate",
    href: "https://learn.n8n.io/certificates/00c9fc63867142148281dde4f3a2bfd7",
    image: certImage("n8n-qs101"),
    badgeHref: "https://badges.n8n.io/c0725488-8b91-4fea-8866-b758da575351",
  },
  {
    id: "n8n-101",
    name: "N8N101 Essentials",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "certificate",
    href: "https://learn.n8n.io/certificates/a3f82f76db064064830b57d55517f733",
    image: certImage("n8n-101"),
    badgeHref: "https://badges.n8n.io/f751d3b7-1c2c-4cfe-9359-f8c5d5d02adf",
  },
  {
    id: "n8n-102",
    name: "N8N102 Integrations",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "certificate",
    href: "https://learn.n8n.io/certificates/36b9961d682c4d4ca4e23659da03b16a",
    image: certImage("n8n-102"),
    badgeHref: "https://badges.n8n.io/1fc1686c-a6bb-45b9-a39a-8cf16cdc4d4b",
  },
  {
    id: "n8n-103",
    name: "N8N103 In Practice",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "certificate",
    href: "https://learn.n8n.io/certificates/996f6c1316b44c16b901bea128d6c715",
    image: certImage("n8n-103"),
    badgeHref: "https://badges.n8n.io/8946e457-c1f8-4550-aefe-ddc8ad106cfb",
  },
  {
    id: "n8n-ai201",
    name: "AI201 Introduction to Agents",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "certificate",
    href: "https://learn.n8n.io/certificates/b9f6e2f2bc15417fac262046d86b2557",
    image: certImage("n8n-ai201"),
  },
  {
    id: "n8n-foundations",
    name: "n8n Foundations Pathway",
    issuer: "n8n Academy",
    group: "n8n",
    kind: "badge",
    href: "https://badges.n8n.io/6590ee1d-fbaa-47c6-b82a-d717d36c06fe",
  },
  {
    id: "make-cert",
    name: "Make AI Agent Builder",
    issuer: "Make Academy",
    group: "Make",
    kind: "certificate",
    href: CREDLY_MAKE,
    image: certImage("make-ai-agent-cert"),
  },
  {
    id: "make-badge",
    name: "Make AI Agent Builder",
    issuer: "Make · Credly",
    group: "Make",
    kind: "badge",
    href: CREDLY_MAKE,
    image: badgeImage("make-ai-agent-badge"),
  },
  {
    id: "zapier-jumpstart",
    name: "Zapier Jumpstart",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-jumpstart"),
  },
  {
    id: "zapier-chat",
    name: "Chat — Turn AI conversations into action",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-chat"),
  },
  {
    id: "zapier-delegate",
    name: "Delegate — Let AI take action for you",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-delegate"),
  },
  {
    id: "zapier-automate",
    name: "Automate — Put repetitive work on autopilot",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-automate"),
  },
  {
    id: "zapier-engineer",
    name: "Engineer — Build AI systems",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-engineer"),
  },
  {
    id: "zapier-admin",
    name: "Admin Essentials — Govern AI as an admin",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-admin"),
  },
  {
    id: "zapier-atl",
    name: "AI Transformation Leaders",
    issuer: "Zapier",
    group: "Zapier",
    kind: "certificate",
    href: "https://www.upwork.com/freelancers/~01b7d131bb4307adce",
    image: certImage("zapier-atl"),
  },
  ...[
    ["claude-101", "Claude 101", "https://academy.claude.com/verify/4a2c4deeb3d1805958295bc28e20d4d6"],
    ["claude-mcp-intro", "Introduction to MCP", "https://academy.claude.com/verify/51d0948b35db5b6ebf0bdf43aede5a93"],
    ["claude-mcp-advanced", "MCP Advanced Topics", "https://academy.claude.com/verify/2ada6ec945329eb956340c7005f4f122"],
    ["claude-code-101", "Claude Code 101", "https://academy.claude.com/verify/f07135d50ef1a7e146a305d6a219b8e7"],
    ["claude-ai-fluency", "AI Fluency: Framework & Foundations", "https://academy.claude.com/verify/69882bba6d075abb604e4c8cb4640a03"],
    ["claude-platform-101", "Claude Platform 101", "https://academy.claude.com/verify/d258533f062db2f8c3eb34ee4d949bee"],
  ].map(([id, name, href]) => ({
    id,
    name,
    issuer: "Claude Academy",
    group: "Claude Academy" as const,
    kind: "certificate" as const,
    href,
    image: claudeImage[id],
  })),
  {
    id: "claude-evals",
    name: "Introduction to evals",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/98cc62f23185c341ac8919e603349c81",
    image: cldPdf("v1796459088/certificates/claude-introduction-to-evals-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/683f50e3-3bb7-404e-a1bd-fadf23389850",
  },
  {
    id: "claude-tool-use",
    name: "Tool use with the Messages API",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/d7894696cae324334e7fc19819de53e2",
    image: cldPdf("v1796459088/certificates/claude-tool-use-with-the-messages-api-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/592c282a-f43e-41b6-8ad7-0bbb43968f9a",
  },
  {
    id: "claude-code-action",
    name: "Claude Code in action",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/3f1cc8980170a18bdccd31b27112a8fe",
    image: cldPdf("v1796459088/certificates/claude-claude-code-in-action-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/830ee0f7-25a7-4127-9361-c3af0cb41f57",
  },
  {
    id: "claude-capabilities",
    name: "AI capabilities and limitations",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/49b014ab696cd0e403fb0e38c4975c0e",
    image: cldPdf("v1796545367/certificates/claude-ai-capabilities-and-limitations-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/dd6d0cb2-e768-4029-9c61-5936cc8ae8e9",
  },
  {
    id: "claude-human-agent",
    name: "Building effective human-agent teams",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/a4752381793500912916416f9f4979e7",
    image: cldPdf("v1796545367/certificates/claude-building-effective-human-agent-teams-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/d3d773b5-f61f-4888-bd1d-ad50b5293ff9",
  },
  {
    id: "claude-fluency-builders",
    name: "AI Fluency for builders",
    issuer: "Claude Academy",
    group: "Claude Academy",
    kind: "certificate",
    href: "https://academy.claude.com/verify/02cba1ab5457adcc9ad87816a5058171",
    image: cldPdf("v1796545367/certificates/claude-ai-fluency-for-builders-certificate.pdf"),
    badgeHref: "https://academy.claude.com/badges/67497b8b-5e43-4f36-96b8-ad711cfc16f8",
  },
  {
    id: "openai-ai-foundations",
    name: "AI Foundations",
    issuer: "OpenAI Academy",
    group: "OpenAI Academy",
    kind: "badge",
    href: "https://oaiacademy.credential.net/e053bf1e-a7fc-4b74-9226-fa47449ad886",
    image: doc("v1796725033/certificates/openai-ai-foundations-badge.png"),
  },
  {
    id: "openai-applied-foundations",
    name: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    group: "OpenAI Academy",
    kind: "badge",
    href: "https://oaiacademy.credential.net/5fd0b60c-19f8-432e-85ec-af06b189f104",
    image: doc("v1796725040/certificates/openai-applied-ai-foundations-badge.png"),
  },
  {
    id: "openai-agents-workflows",
    name: "Agents and Workflows",
    issuer: "OpenAI Academy",
    group: "OpenAI Academy",
    kind: "badge",
    href: "https://oaiacademy.credential.net/2765d084-6596-40bb-8a66-1a9485ccffde",
    image: doc("v1796725040/certificates/openai-agents-and-workflows-badge.png"),
  },
  {
    id: "openai-apply-ai-pathway",
    name: "Apply AI at Work Pathway Completion",
    issuer: "OpenAI Academy",
    group: "OpenAI Academy",
    kind: "certificate",
    href: "https://oaiacademy.credential.net/a67fac04-a9fb-41b9-b80d-b8333261eff3",
    image: doc("v1796786851/certificates/openai-apply-ai-at-work-pathway-certificate.png"),
  },
  {
    id: "google-prompt-design",
    name: "Prompt Design in Agent Platform (Skill Badge)",
    issuer: "Google Cloud",
    group: "Google Cloud",
    kind: "badge",
    href: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1796610272/certificates/google-prompt-design-agent-platform.png",
    image: doc("v1796610272/certificates/google-prompt-design-agent-platform.png"),
  },
  {
    id: "hubspot-inbound",
    name: "Inbound",
    issuer: "HubSpot Academy",
    group: "HubSpot",
    kind: "certificate",
    href: "https://hubspot-credentials-na1.s3.amazonaws.com/prod/certificates/user/d501e5fb53734ae097e418703ccd0ef9.png",
    image:
      "https://hubspot-credentials-na1.s3.amazonaws.com/prod/certificates/user/d501e5fb53734ae097e418703ccd0ef9.png",
  },
  {
    id: "ibm-ai-fundamentals",
    name: "AI Fundamentals: Foundations for Understanding AI",
    issuer: "IBM SkillsBuild",
    group: "IBM",
    kind: "certificate",
    href: "https://www.credly.com/badges/70833386-c624-496a-9e01-fe59bc543942/public_url",
    image: doc("v1796598016/certificates/ibm-ai-fundamentals.png"),
  },
  {
    id: "cisco-modern-ai",
    name: "Introduction to Modern AI",
    issuer: "Cisco Networking Academy",
    group: "Cisco",
    kind: "certificate",
    href: "https://www.credly.com/badges/c6a4f7a9-10e0-4b4a-b954-ae124cb86714/public_url",
    image: cldPdf("v1796568347/certificates/cisco-introduction-to-modern-ai.pdf"),
  },
  {
    id: "hf-fundamentals-agents",
    name: "Fundamentals of Agents",
    issuer: "Hugging Face",
    group: "Hugging Face",
    kind: "certificate",
    href: "https://huggingface.co/datasets/agents-course/certificates/resolve/main/certificates/wayphantomme/2026-12-06.png",
    image: doc("v1796569280/certificates/huggingface-fundamentals-of-agents.png"),
  },
  {
    id: "alibaba-apsara-genai",
    name: "Apsara Clouder: Generative AI",
    issuer: "Alibaba Cloud",
    group: "Alibaba Cloud",
    kind: "certificate",
    href: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1796599662/certificates/alibaba-cloud-apsara-clouder-generative-ai.png",
    image: doc("v1796599662/certificates/alibaba-cloud-apsara-clouder-generative-ai.png"),
  },
  {
    id: "aisg-genai-fundamentals",
    name: "Generative AI Fundamentals",
    issuer: "AI Singapore",
    group: "AI Singapore",
    kind: "certificate",
    href: "https://res.cloudinary.com/dwsapeq3m/image/upload/v1796604434/certificates/aisg-generative-ai-fundamentals.png",
    image: doc("v1796604434/certificates/aisg-generative-ai-fundamentals.png"),
  },
];

export const certifications = credentials.filter((item) => item.kind === "certificate");
export const badges = credentials.filter((item) => item.kind === "badge");
