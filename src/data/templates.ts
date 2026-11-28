export type Tool = "Confluence" | "Notion" | "PDF Playbook"
export type UseCase = "Strategy" | "GEO / SEO" | "Operations"
export type Complexity = "Starter" | "Advanced" | "Team system"

export type Template = {
  id: number
  slug: string
  title: string
  tool: Tool
  useCase: UseCase
  complexity: Complexity
  description: string
  updated: string
  audience: string
  format: string
  accent: number
  featured: number
}

export const templates: Template[] = [
  {
    id: 1,
    slug: "content-strategy-canvas-notion",
    title: "Content Strategy Canvas",
    tool: "Notion",
    useCase: "Strategy",
    complexity: "Advanced",
    description:
      "Turn audience insight, commercial goals and editorial choices into one clear operating view.",
    updated: "18 Jun 2026",
    audience: "Content leads and heads of marketing",
    format: "Notion workspace template",
    accent: 0,
    featured: 100,
  },
  {
    id: 2,
    slug: "ai-citation-readiness-audit-pdf-playbook",
    title: "AI Citation Readiness Audit",
    tool: "PDF Playbook",
    useCase: "GEO / SEO",
    complexity: "Starter",
    description:
      "Assess whether content is specific, attributable and structured enough to become a source.",
    updated: "06 Jun 2026",
    audience: "GEO and content teams",
    format: "Printable PDF worksheet",
    accent: 2,
    featured: 95,
  },
  {
    id: 3,
    slug: "editorial-production-system-confluence",
    title: "Editorial Production System",
    tool: "Confluence",
    useCase: "Operations",
    complexity: "Team system",
    description:
      "A visible path from idea to live asset with ownership, standards and fewer hidden handoffs.",
    updated: "22 May 2026",
    audience: "Editorial operations teams",
    format: "Confluence page template",
    accent: 4,
    featured: 90,
  },
]

export const useCases = Array.from(
  new Set(templates.map((template) => template.useCase)),
)

export const toolConfig: Record<
  Tool,
  {
    cta: string
    destination: string
  }
> = {
  Confluence: {
    cta: "Get Confluence template",
    destination: "https://www.kolekti.com/resources/templates",
  },
  Notion: {
    cta: "Get Notion template",
    destination: "https://www.notion.so/templates",
  },
  "PDF Playbook": {
    cta: "Access playbook",
    destination: "https://www.simonkirrane.com/",
  },
}
