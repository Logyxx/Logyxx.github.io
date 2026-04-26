import { Link } from 'react-router-dom'

const projects = [
  {
    href: 'https://logyxx.github.io/docflow',
    external: true,
    tag: 'Live',
    name: 'DocFlow',
    tagline: 'Enterprise Document Intelligence',
    description:
      'Upload contracts, reports, invoices and policies. DocFlow classifies each document with a custom-trained model, indexes the content, and lets you query across your entire corpus in plain English.',
    stack: ['DistilBERT', 'FastAPI', 'FAISS', 'LangChain', 'Groq'],
    icon: '⬡',
    color: 'from-forest-accent/20 to-transparent',
    border: 'border-forest-accent/40',
  },
  {
    href: '/newsiq',
    external: false,
    tag: 'Coming Soon',
    name: 'NewsIQ',
    tagline: 'Real-Time Market Intelligence',
    description:
      'Continuously scrapes news from HN, Reddit and RSS feeds, runs fine-tuned financial sentiment analysis on headlines, and lets you ask what the market is saying about any topic — with a live trends dashboard.',
    stack: ['DistilBERT', 'FastAPI', 'RAG', 'LangChain', 'Groq'],
    icon: '◈',
    color: 'from-blue-900/20 to-transparent',
    border: 'border-blue-700/30',
  },
]

const stats = [
  { value: '9', label: 'Deployed Projects' },
  { value: '2', label: 'Production Systems' },
  { value: '100%', label: 'Open Source' },
]

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="min-h-screen flex flex-col justify-center px-6 pt-16">
        <div className="max-w-4xl mx-auto w-full">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-forest-border bg-bg-card text-ink-muted text-xs font-mono tracking-wider mb-8 animate-fade-up">
            <span className="w-1.5 h-1.5 rounded-full bg-forest-accent animate-pulse-slow" />
            Applied AI Engineering
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6 animate-fade-up opacity-0-init" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
            <span className="text-ink-primary">Production</span>
            <br />
            <span className="text-forest-accent">AI Systems</span>
            <br />
            <span className="text-ink-primary">that ship.</span>
          </h1>

          <p className="text-ink-secondary text-lg md:text-xl max-w-xl leading-relaxed mb-10" style={{ opacity: 0, animation: 'fadeUp 0.6s ease-out 0.25s forwards' }}>
            Logyxx builds intelligent pipelines, fine-tuned models, and full-stack AI
            applications — from document intelligence to real-time market analysis.
          </p>

          <div className="flex flex-wrap gap-4" style={{ opacity: 0, animation: 'fadeUp 0.6s ease-out 0.35s forwards' }}>
            <a
              href="https://logyxx.github.io/docflow"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-forest-accent hover:bg-forest-accent-hover text-white font-semibold rounded-lg transition-all duration-200 text-sm"
            >
              Try DocFlow →
            </a>
            <a
              href="https://github.com/Logyxx"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-forest-border hover:border-forest-accent text-ink-secondary hover:text-ink-primary font-medium rounded-lg transition-all duration-200 text-sm"
            >
              View on GitHub
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-10 mt-16 pt-10 border-t border-forest-border" style={{ opacity: 0, animation: 'fadeUp 0.6s ease-out 0.45s forwards' }}>
            {stats.map(({ value, label }) => (
              <div key={label}>
                <div className="text-2xl font-bold text-ink-primary">{value}</div>
                <div className="text-xs text-ink-muted mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div className="flex justify-center mt-20 pb-10">
          <div className="flex flex-col items-center gap-2 text-ink-muted text-xs">
            <span>Projects</span>
            <div className="w-px h-8 bg-gradient-to-b from-forest-border to-transparent" />
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono text-ink-muted tracking-widest uppercase">Systems</span>
            <h2 className="text-3xl font-bold text-ink-primary mt-2">AI Applications</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p) => p.external ? (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative p-6 rounded-xl border border-forest-border bg-bg-card hover:border-forest-accent/60 hover:bg-bg-hover transition-all duration-300 flex flex-col"
              >
                {/* Gradient top */}
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${p.color} rounded-t-xl`} />

                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="text-2xl text-forest-accent opacity-60">{p.icon}</div>
                  <span className={`text-xs px-2 py-1 rounded-full border font-mono ${
                    p.tag === 'Live'
                      ? 'border-forest-accent/50 text-forest-accent bg-forest-accent/10'
                      : 'border-forest-border text-ink-muted'
                  }`}>
                    {p.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-ink-primary mb-1">{p.name}</h3>
                <p className="text-xs text-ink-muted font-mono mb-3">{p.tagline}</p>
                <p className="text-sm text-ink-secondary leading-relaxed flex-1">{p.description}</p>

                {/* Stack */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {p.stack.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded border border-forest-border text-ink-muted font-mono">
                      {s}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="mt-6 text-sm text-forest-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Open →
                </div>
              </a>
            ) : (
              <Link
                key={p.href}
                to={p.href}
                className="group relative p-6 rounded-xl border border-forest-border bg-bg-card hover:border-forest-accent/60 hover:bg-bg-hover transition-all duration-300 flex flex-col"
              >
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${p.color} rounded-t-xl`} />
                <div className="flex items-start justify-between mb-4">
                  <div className="text-2xl text-forest-accent opacity-60">{p.icon}</div>
                  <span className={`text-xs px-2 py-1 rounded-full border font-mono ${
                    p.tag === 'Live'
                      ? 'border-forest-accent/50 text-forest-accent bg-forest-accent/10'
                      : 'border-forest-border text-ink-muted'
                  }`}>
                    {p.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-ink-primary mb-1">{p.name}</h3>
                <p className="text-xs text-ink-muted font-mono mb-3">{p.tagline}</p>
                <p className="text-sm text-ink-secondary leading-relaxed flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-2 mt-6">
                  {p.stack.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded border border-forest-border text-ink-muted font-mono">{s}</span>
                  ))}
                </div>
                <div className="mt-6 text-sm text-forest-accent opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  Open →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Component portfolio strip */}
      <section className="px-6 py-16 border-t border-forest-border">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-mono text-ink-muted tracking-widest uppercase">Foundation</span>
              <h2 className="text-2xl font-bold text-ink-primary mt-1">Component Portfolio</h2>
              <p className="text-sm text-ink-secondary mt-1">The building blocks — 9 deployed projects across RAG, agents, MLOps and microservices.</p>
            </div>
            <a
              href="https://github.com/Logyxx"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-forest-accent hover:text-forest-accent-hover transition-colors hidden md:block"
            >
              View all →
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {componentProjects.map(({ name, deploy, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 rounded-lg border border-forest-border bg-bg-secondary hover:border-forest-accent/40 hover:bg-bg-hover transition-all duration-200 group"
              >
                <span className="text-sm text-ink-secondary group-hover:text-ink-primary transition-colors">{name}</span>
                <span className="text-xs text-ink-muted font-mono">{deploy}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-10 border-t border-forest-border">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded bg-forest-accent flex items-center justify-center text-white text-xs font-bold">L</div>
            <span className="text-ink-muted text-sm">Logyxx · Applied AI Engineering</span>
          </div>
          <div className="flex gap-6 text-sm text-ink-muted">
            <a href="https://github.com/Logyxx" target="_blank" rel="noopener noreferrer" className="hover:text-ink-primary transition-colors">GitHub</a>
            <a href="https://github.com/lakshmenroy" target="_blank" rel="noopener noreferrer" className="hover:text-ink-primary transition-colors">Built by Laksh Menroy</a>
          </div>
        </div>
      </footer>
    </main>
  )
}

const componentProjects = [
  { name: 'RAG Doc Chatbot', deploy: 'HF Spaces', url: 'https://huggingface.co/spaces/lakshmenroy/rag-doc-chatbot' },
  { name: 'AI Smart Agent', deploy: 'HF Spaces', url: 'https://huggingface.co/spaces/lakshmenroy/ai-smart-agent' },
  { name: 'ML Sentiment', deploy: 'HF Spaces', url: 'https://huggingface.co/spaces/lakshmenroy/ml-sentiment-analyzer' },
  { name: 'MLOps Pipeline', deploy: 'Render', url: 'https://mlops-pipeline-x734.onrender.com' },
  { name: 'API Library Manager', deploy: 'Render', url: 'https://api-library-manager-1.onrender.com' },
  { name: 'Realtime Data Stream', deploy: 'Render', url: 'https://realtime-data-stream-ysgp.onrender.com' },
  { name: 'Microservices App', deploy: 'Render', url: 'https://microservices-users-nfzc.onrender.com' },
  { name: 'Auto News Scraper', deploy: 'GitHub Actions', url: 'https://github.com/Logyxx/auto-news-scraper' },
  { name: 'Data Viz Dashboard', deploy: 'Streamlit', url: '#' },
]
