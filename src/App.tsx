import { useEffect, useMemo, useRef, useState } from "react"
import {
  templates,
  toolConfig,
  useCases,
  type Template,
  type UseCase,
} from "./data/templates"

function Header({
  onHome,
  onCategory,
  onSearch,
}: {
  onHome: () => void
  onCategory: (value: UseCase) => void
  onSearch: () => void
}) {
  return (
    <header className="hub-header">
      <div className="hub-header-main">
        <button className="hub-wordmark" onClick={onHome}>
<img src="/favicon.webp" alt="Simon Kirrane" />
          <span>
            Simon Kirrane
            <small>Template Library</small>
          </span>
        </button>
        <nav className="category-nav" aria-label="Template categories">
          {useCases.slice(0, 4).map((item) => (
            <button key={item} onClick={() => onCategory(item)}>
              {item}
            </button>
          ))}
        </nav>
        <button className="search-cta" onClick={onSearch}>
          <SearchIcon />
          <span>Search library</span>
          <kbd>/</kbd>
        </button>
      </div>
    </header>
  )
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  )
}

function TemplatePreview({
  template,
  large = false,
}: {
  template: Template
  large?: boolean
}) {
  return (
    <div
      className={`template-preview accent-${template.accent}${
        large ? " large" : ""
      }`}
    >
      <div className="preview-bar">
        <span />
        <span>{template.tool}</span>
      </div>
      <div className="preview-canvas">
        <div className="preview-index">
          {String(template.id).padStart(3, "0")}
        </div>
        <div className="preview-title">{template.title}</div>
        <div className="preview-lines">
          <i />
          <i />
          <i />
        </div>
        <div className="preview-grid">
          <b />
          <b />
          <b />
        </div>
      </div>
    </div>
  )
}

function TemplateCard({
  template,
  onNavigate,
}: {
  template: Template
  onNavigate: (slug: string) => void
}) {
  return (
    <a
      className="template-card"
      href={`/${template.slug}`}
      onClick={(event) => {
        event.preventDefault()
        onNavigate(template.slug)
      }}
    >
      <TemplatePreview template={template} />
      <div className="card-content">
        <div className="card-meta">
          <span>{template.tool}</span>
          <span>{template.complexity}</span>
        </div>
        <h3>{template.title}</h3>
        <p>{template.description}</p>
        <div className="card-action">
          View template <ArrowIcon />
        </div>
      </div>
    </a>
  )
}

function HomePage({
  onNavigate,
  initialUseCase,
  searchRef,
}: {
  onNavigate: (slug: string) => void
  initialUseCase: UseCase | "All"
  searchRef: React.RefObject<HTMLInputElement | null>
}) {
  const [query, setQuery] = useState("")
  const [useCase, setUseCase] = useState<string>(initialUseCase)

  useEffect(() => {
    setUseCase(initialUseCase)
  }, [initialUseCase])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "/" && document.activeElement?.tagName !== "INPUT") {
        event.preventDefault()
        searchRef.current?.focus()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [searchRef])

  const filtered = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase()
    return templates.filter((template) => {
      const matchesQuery =
        !normalisedQuery ||
        [
          template.title,
          template.description,
          template.tool,
          template.useCase,
          template.audience,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalisedQuery)
      return (
        matchesQuery &&
        (useCase === "All" || template.useCase === useCase)
      )
    })
  }, [query, useCase])

  const reset = () => {
    setQuery("")
    setUseCase("All")
  }

  return (
    <>
      <section className="hub-hero">
        <div className="hub-hero-copy">
          <p className="eyebrow">Templates by Simon Kirrane</p>
          <h1>
            Systems for
            <br />
            <em>better work.</em>
          </h1>
        </div>
        <div className="hub-hero-intro">
          <p>
            Battle-tested operational frameworks, Notion systems and Confluence
            assets built for high-growth teams, content leaders and people who
            make things happen.
          </p>
          <div className="hero-note">
            <span>{templates.length}</span>
            <p>Practical templates. No blank pages. No performative process.</p>
          </div>
        </div>
      </section>

      <section className="library-shell" id="library">
        <div className="library-heading">
          <div>
            <p className="eyebrow">Explore the library</p>
            <h2>Find your starting point.</h2>
          </div>
          <p>
            Three focused systems to begin with. Search by task, tool or
            audience—each asset is designed to survive contact with a real team.
          </p>
        </div>

        <div className="search-panel">
          <label className="instant-search">
            <SearchIcon />
            <span className="sr-only">Search templates</span>
            <input
              ref={searchRef}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by keyword, tool or audience…"
            />
            <kbd>/</kbd>
          </label>
        </div>

        <div className="results-summary">
          <p>
            Showing <strong>{filtered.length}</strong> of {templates.length}{" "}
            templates
          </p>
          {(query || useCase !== "All") && (
            <button onClick={reset}>Show all templates</button>
          )}
        </div>

        {filtered.length ? (
          <div className="template-grid">
            {filtered.map((template) => (
              <TemplateCard
                key={template.slug}
                template={template}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p className="eyebrow">No exact match</p>
            <h3>Try a broader idea.</h3>
            <p>
              Search for a task, tool or audience rather than a template name.
            </p>
            <button onClick={reset}>Reset the library</button>
          </div>
        )}
      </section>
    </>
  )
}

function DetailPage({
  template,
  onHome,
  onNavigate,
}: {
  template: Template
  onHome: () => void
  onNavigate: (slug: string) => void
}) {
  const related = templates
    .filter((item) => item.slug !== template.slug)
    .slice(0, 2)
  const config = toolConfig[template.tool]

  useEffect(() => {
    document.title = `${template.title} — Simon Kirrane Templates`
    window.scrollTo(0, 0)
    return () => {
      document.title = "Templates by Simon Kirrane"
    }
  }, [template])

  return (
    <main className="detail-page">
      <div className="detail-inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <button onClick={onHome}>Template library</button>
          <span>/</span>
          <button onClick={onHome}>{template.useCase}</button>
          <span>/</span>
          <strong>{template.title}</strong>
        </nav>

        <header className="detail-hero">
          <div>
            <div className="detail-meta">
              <span>{template.tool}</span>
              <span>{template.useCase}</span>
              <span>{template.complexity}</span>
            </div>
            <h1>{template.title}</h1>
            <p>{template.description}</p>
          </div>
          <span className="detail-number">
            {String(template.id).padStart(3, "0")}
          </span>
        </header>

        <div className="detail-layout">
          <article className="detail-content">
            <TemplatePreview template={template} large />

            <section>
              <p className="eyebrow">Overview</p>
              <h2>A useful system, not another empty document.</h2>
              <p className="lead">
                This {template.format.toLowerCase()} turns a complex, often
                fuzzy piece of work into a sequence of clear decisions. It gives
                {` ${template.audience.toLowerCase()} `} enough structure to
                move quickly without replacing judgement with process.
              </p>
              <p>
                Use it at the start of a project to frame the work, during
                delivery to keep collaborators aligned, or afterwards to make
                learning visible. Each section contains prompts, examples and
                decision points rather than decorative fields.
              </p>
            </section>

            <aside className="editorial-callout">
              <span>The principle</span>
              <p>
                A good template should remove uncertainty—not remove the need to
                think.
              </p>
            </aside>

            <section>
              <p className="eyebrow">Why I built this</p>
              <h2>Because the blank page is rarely the real problem.</h2>
              <p>
                Most teams already have enough ideas. What they lack is a shared
                way to make choices, expose assumptions and carry context from
                one person to the next. I built this framework from patterns
                used across publishing, SaaS, content strategy and
                transformation work.
              </p>
              <p>
                It is deliberately opinionated where that helps momentum and
                deliberately open where the answer depends on your audience,
                product or organisation.
              </p>
            </section>

            <section>
              <p className="eyebrow">Inside the template</p>
              <h2>Four layers of useful structure.</h2>
              <ol className="structure-list">
                <li>
                  <span>01</span>
                  <div>
                    <h3>Frame the decision</h3>
                    <p>
                      Define the audience, problem and outcome before filling in
                      activity.
                    </p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <h3>Make the thinking visible</h3>
                    <p>
                      Prompts surface assumptions, evidence, constraints and
                      open questions.
                    </p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <h3>Turn insight into action</h3>
                    <p>
                      Clear ownership and next steps keep the document connected
                      to delivery.
                    </p>
                  </div>
                </li>
                <li>
                  <span>04</span>
                  <div>
                    <h3>Build in the review</h3>
                    <p>
                      Revisit the decisions, capture learning and improve the
                      system over time.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
          </article>

          <aside className="action-sidebar">
            <div className="action-card">
              <p className="eyebrow">Ready to use</p>
              <h2>Start with the system. Make it yours.</h2>
              <p>
                Duplicate the asset, follow the embedded guidance and adapt it
                to your team.
              </p>
              <a href={config.destination} target="_blank" rel="noreferrer">
                {config.cta} <ArrowIcon />
              </a>
              <dl>
                <div>
                  <dt>Format</dt>
                  <dd>{template.format}</dd>
                </div>
                <div>
                  <dt>Complexity</dt>
                  <dd>{template.complexity}</dd>
                </div>
                <div>
                  <dt>Best for</dt>
                  <dd>{template.audience}</dd>
                </div>
                <div>
                  <dt>Last updated</dt>
                  <dd>{template.updated}</dd>
                </div>
              </dl>
            </div>
            <p className="sidebar-note">
              Built from 20+ years across publishing, B2B SaaS and content
              transformation.
            </p>
          </aside>
        </div>
      </div>

      <section className="related-section">
        <div className="related-inner">
          <div className="related-heading">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2>More templates.</h2>
            </div>
            <button onClick={onHome}>View all {templates.length}</button>
          </div>
          <div className="template-grid">
            {related.map((item) => (
              <TemplateCard
                key={item.slug}
                template={item}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function Footer() {
  return (
    <footer className="hub-footer">
      <div>
        <p className="eyebrow">Templates by Simon Kirrane</p>
        <h2>Make the work clearer.</h2>
      </div>
      <div className="footer-nav">
        <a href="https://www.simonkirrane.com/">Main portfolio ↗</a>
        <a href="https://www.linkedin.com/in/simon-kirrane/">LinkedIn ↗</a>
      </div>
      <p className="copyright">© 2026 Simon Kirrane</p>
    </footer>
  )
}

export default function App() {
  const searchRef = useRef<HTMLInputElement>(null)
  const [path, setPath] = useState(window.location.pathname)
  const [selectedUseCase, setSelectedUseCase] = useState<UseCase | "All">("All")

  useEffect(() => {
    const onPopState = () => setPath(window.location.pathname)
    window.addEventListener("popstate", onPopState)
    return () => window.removeEventListener("popstate", onPopState)
  }, [])

  const currentSlug = path.replace(/^\/|\/$/g, "")
  const currentTemplate = templates.find(
    (template) => template.slug === currentSlug,
  )

  const navigate = (slug = "") => {
    const nextPath = slug ? `/${slug}` : "/"
    window.history.pushState({}, "", nextPath)
    setPath(nextPath)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const goToCategory = (value: UseCase) => {
    setSelectedUseCase(value)
    navigate()
    window.setTimeout(() => {
      document.querySelector("#library")?.scrollIntoView({ behavior: "smooth" })
    }, 0)
  }

  const openSearch = () => {
    setSelectedUseCase("All")
    navigate()
    window.setTimeout(() => {
      searchRef.current?.focus()
      document.querySelector("#library")?.scrollIntoView({ behavior: "smooth" })
    }, 0)
  }

  return (
    <>
      <Header
        onHome={() => {
          setSelectedUseCase("All")
          navigate()
        }}
        onCategory={goToCategory}
        onSearch={openSearch}
      />
      {currentTemplate ? (
        <DetailPage
          template={currentTemplate}
          onHome={() => navigate()}
          onNavigate={navigate}
        />
      ) : (
        <HomePage
          onNavigate={navigate}
          initialUseCase={selectedUseCase}
          searchRef={searchRef}
        />
      )}
      <Footer />
    </>
  )
}
