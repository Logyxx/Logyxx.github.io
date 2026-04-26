export default function NewsIQ() {
  return (
    <main className="min-h-screen pt-20 px-6 pb-16 flex items-center justify-center">
      <div className="max-w-lg text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-forest-border text-xs font-mono text-ink-muted mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-ink-muted" />
          NewsIQ · Coming Soon
        </div>
        <h1 className="text-4xl font-bold text-ink-primary mb-4">Market Intelligence</h1>
        <p className="text-ink-secondary leading-relaxed mb-8">
          Real-time news scraping, fine-tuned financial sentiment analysis, RAG-powered
          natural language queries, and live trend dashboards — all in one platform.
        </p>
        <div className="grid grid-cols-2 gap-3 text-left mb-8">
          {[
            { icon: '◈', label: 'News Scraper', desc: 'HN, Reddit, RSS feeds' },
            { icon: '◉', label: 'Sentiment Model', desc: 'Fine-tuned on FinPhrase' },
            { icon: '◎', label: 'RAG Queries', desc: 'Ask across news corpus' },
            { icon: '◌', label: 'Live Dashboard', desc: 'Real-time trend charts' },
          ].map(({ icon, label, desc }) => (
            <div key={label} className="p-4 rounded-xl border border-forest-border bg-bg-card">
              <div className="text-forest-accent text-lg mb-2">{icon}</div>
              <div className="text-sm font-medium text-ink-primary">{label}</div>
              <div className="text-xs text-ink-muted mt-0.5">{desc}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-ink-muted">Building DocFlow first. NewsIQ follows the same architecture pattern.</p>
      </div>
    </main>
  )
}
