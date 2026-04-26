import { useState, useRef } from 'react'

type DocType = 'contract' | 'report' | 'invoice' | 'policy'

interface Document {
  id: string
  name: string
  type: DocType
  confidence: number
  uploadedAt: string
  size: string
  summary: string
}

interface ClassifyResult {
  type: DocType
  confidence: number
  summary: string
}

const TYPE_META: Record<DocType, { label: string; color: string; bg: string; icon: string }> = {
  contract: { label: 'Contract', color: 'text-emerald-400', bg: 'bg-emerald-900/20 border-emerald-700/40', icon: '📄' },
  report:   { label: 'Report',   color: 'text-blue-400',    bg: 'bg-blue-900/20 border-blue-700/40',    icon: '📊' },
  invoice:  { label: 'Invoice',  color: 'text-amber-400',   bg: 'bg-amber-900/20 border-amber-700/40',  icon: '🧾' },
  policy:   { label: 'Policy',   color: 'text-purple-400',  bg: 'bg-purple-900/20 border-purple-700/40', icon: '📋' },
}

// Placeholder: calls real backend once deployed
const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:8000'

export default function DocFlow() {
  const [tab, setTab] = useState<'upload' | 'library' | 'query'>('upload')
  const [documents, setDocuments] = useState<Document[]>([])
  const [dragging, setDragging] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [lastResult, setLastResult] = useState<ClassifyResult | null>(null)
  const [queryText, setQueryText] = useState('')
  const [queryAnswer, setQueryAnswer] = useState('')
  const [queryLoading, setQueryLoading] = useState(false)
  const [filterType, setFilterType] = useState<DocType | 'all'>('all')
  const fileRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    if (!file.name.endsWith('.pdf') && !file.name.endsWith('.txt')) return
    setProcessing(true)
    setLastResult(null)

    try {
      const form = new FormData()
      form.append('file', file)
      const res = await fetch(`${BACKEND_URL}/upload`, { method: 'POST', body: form })
      const data = await res.json()
      const result: ClassifyResult = { type: data.type, confidence: data.confidence, summary: data.summary }
      setLastResult(result)
      setDocuments(prev => [{
        id: crypto.randomUUID(),
        name: file.name,
        type: result.type,
        confidence: result.confidence,
        uploadedAt: new Date().toLocaleString(),
        size: `${(file.size / 1024).toFixed(1)} KB`,
        summary: result.summary,
      }, ...prev])
    } catch {
      // backend not connected — show demo result
      const demoTypes: DocType[] = ['contract', 'report', 'invoice', 'policy']
      const demoType = demoTypes[Math.floor(Math.random() * demoTypes.length)]
      const demoConf = 0.85 + Math.random() * 0.14
      const result: ClassifyResult = {
        type: demoType,
        confidence: demoConf,
        summary: `Demo mode — backend not connected. Detected as ${demoType} with ${(demoConf * 100).toFixed(1)}% confidence.`,
      }
      setLastResult(result)
      setDocuments(prev => [{
        id: crypto.randomUUID(),
        name: file.name,
        type: result.type,
        confidence: result.confidence,
        uploadedAt: new Date().toLocaleString(),
        size: `${(file.size / 1024).toFixed(1)} KB`,
        summary: result.summary,
      }, ...prev])
    } finally {
      setProcessing(false)
    }
  }

  async function handleQuery() {
    if (!queryText.trim()) return
    setQueryLoading(true)
    setQueryAnswer('')
    try {
      const res = await fetch(`${BACKEND_URL}/query`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: queryText, filter_type: filterType === 'all' ? null : filterType }),
      })
      const data = await res.json()
      setQueryAnswer(data.answer)
    } catch {
      setQueryAnswer('Demo mode — backend not connected. In production this queries your document corpus via FAISS + Groq.')
    } finally {
      setQueryLoading(false)
    }
  }

  const filteredDocs = filterType === 'all' ? documents : documents.filter(d => d.type === filterType)

  return (
    <main className="min-h-screen pt-20 px-6 pb-16">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-forest-border text-xs font-mono text-ink-muted mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-forest-accent" />
            DocFlow
          </div>
          <h1 className="text-4xl font-bold text-ink-primary mb-2">Document Intelligence</h1>
          <p className="text-ink-secondary">Upload documents, classify with AI, query your entire corpus.</p>
        </div>

        {/* Tab bar */}
        <div className="flex gap-1 mb-8 border-b border-forest-border">
          {(['upload', 'library', 'query'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2.5 text-sm font-medium capitalize transition-all duration-200 border-b-2 -mb-px ${
                tab === t
                  ? 'border-forest-accent text-ink-primary'
                  : 'border-transparent text-ink-muted hover:text-ink-secondary'
              }`}
            >
              {t}
              {t === 'library' && documents.length > 0 && (
                <span className="ml-2 px-1.5 py-0.5 rounded-full bg-forest-accent/20 text-forest-accent text-xs">
                  {documents.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Upload tab */}
        {tab === 'upload' && (
          <div className="space-y-6">
            {/* Drop zone */}
            <div
              onDragOver={e => { e.preventDefault(); setDragging(true) }}
              onDragLeave={() => setDragging(false)}
              onDrop={e => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f) }}
              onClick={() => fileRef.current?.click()}
              className={`relative cursor-pointer rounded-xl border-2 border-dashed transition-all duration-200 p-16 text-center ${
                dragging
                  ? 'border-forest-accent bg-forest-accent/5'
                  : 'border-forest-border hover:border-forest-accent/50 hover:bg-bg-hover'
              }`}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.txt"
                className="hidden"
                onChange={e => { const f = e.target.files?.[0]; if (f) handleFile(f) }}
              />
              {processing ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="w-10 h-10 rounded-full border-2 border-forest-accent border-t-transparent animate-spin" />
                  <p className="text-ink-secondary text-sm">Classifying document...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-bg-card border border-forest-border flex items-center justify-center text-2xl">
                    📂
                  </div>
                  <p className="text-ink-primary font-medium">Drop a PDF or TXT file</p>
                  <p className="text-ink-muted text-sm">or click to browse</p>
                  <div className="flex gap-2 mt-2">
                    {Object.entries(TYPE_META).map(([k, v]) => (
                      <span key={k} className={`text-xs px-2 py-1 rounded-full border ${v.bg} ${v.color}`}>{v.label}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Classification result */}
            {lastResult && !processing && (
              <div className="rounded-xl border border-forest-border bg-bg-card p-6 animate-fade-up">
                <h3 className="text-sm font-mono text-ink-muted mb-4 uppercase tracking-wider">Classification Result</h3>
                <div className="flex items-center gap-4">
                  <div className={`px-4 py-2 rounded-lg border text-lg font-semibold ${TYPE_META[lastResult.type].bg} ${TYPE_META[lastResult.type].color}`}>
                    {TYPE_META[lastResult.type].icon} {TYPE_META[lastResult.type].label}
                  </div>
                  <div>
                    <div className="text-ink-primary font-semibold">{(lastResult.confidence * 100).toFixed(1)}% confidence</div>
                    <ConfidenceBar value={lastResult.confidence} />
                  </div>
                </div>
                <p className="text-ink-secondary text-sm mt-4 leading-relaxed">{lastResult.summary}</p>
              </div>
            )}
          </div>
        )}

        {/* Library tab */}
        {tab === 'library' && (
          <div className="space-y-4">
            {/* Filter */}
            <div className="flex gap-2 flex-wrap">
              {(['all', 'contract', 'report', 'invoice', 'policy'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilterType(f)}
                  className={`px-3 py-1.5 rounded-md text-sm capitalize transition-all ${
                    filterType === f
                      ? 'bg-forest-accent text-white'
                      : 'border border-forest-border text-ink-muted hover:text-ink-primary hover:border-forest-accent/40'
                  }`}
                >
                  {f === 'all' ? `All (${documents.length})` : `${TYPE_META[f].label}`}
                </button>
              ))}
            </div>

            {filteredDocs.length === 0 ? (
              <div className="text-center py-20 text-ink-muted">
                <div className="text-4xl mb-3">📭</div>
                <p className="text-sm">No documents yet. Upload one first.</p>
              </div>
            ) : (
              filteredDocs.map(doc => (
                <div key={doc.id} className="rounded-xl border border-forest-border bg-bg-card p-5 hover:border-forest-accent/40 transition-all">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-ink-primary truncate">{doc.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${TYPE_META[doc.type].bg} ${TYPE_META[doc.type].color}`}>
                          {TYPE_META[doc.type].icon} {TYPE_META[doc.type].label}
                        </span>
                      </div>
                      <p className="text-sm text-ink-secondary leading-relaxed">{doc.summary}</p>
                    </div>
                    <div className="text-right text-xs text-ink-muted whitespace-nowrap">
                      <div>{doc.confidence ? `${(doc.confidence * 100).toFixed(0)}%` : ''}</div>
                      <div>{doc.size}</div>
                      <div className="mt-1">{doc.uploadedAt}</div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Query tab */}
        {tab === 'query' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-forest-border bg-bg-card p-6">
              <h3 className="text-sm font-mono text-ink-muted uppercase tracking-wider mb-4">Query Your Corpus</h3>

              {/* Filter by type */}
              <div className="flex gap-2 mb-4 flex-wrap">
                <span className="text-xs text-ink-muted self-center mr-1">Filter:</span>
                {(['all', 'contract', 'report', 'invoice', 'policy'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilterType(f)}
                    className={`px-3 py-1 rounded text-xs capitalize transition-all ${
                      filterType === f
                        ? 'bg-forest-accent text-white'
                        : 'border border-forest-border text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    {f === 'all' ? 'All docs' : TYPE_META[f as DocType].label}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={queryText}
                  onChange={e => setQueryText(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleQuery()}
                  placeholder='e.g. "Which contracts expire before Q3?" or "Summarise all risk clauses"'
                  className="flex-1 bg-bg-secondary border border-forest-border rounded-lg px-4 py-3 text-sm text-ink-primary placeholder-ink-muted focus:outline-none focus:border-forest-accent transition-colors"
                />
                <button
                  onClick={handleQuery}
                  disabled={queryLoading || !queryText.trim()}
                  className="px-5 py-3 bg-forest-accent hover:bg-forest-accent-hover disabled:opacity-40 text-white font-medium rounded-lg transition-all text-sm whitespace-nowrap"
                >
                  {queryLoading ? '...' : 'Ask'}
                </button>
              </div>
            </div>

            {queryAnswer && (
              <div className="rounded-xl border border-forest-border bg-bg-card p-6 animate-fade-up">
                <h3 className="text-xs font-mono text-ink-muted uppercase tracking-wider mb-3">Answer</h3>
                <p className="text-ink-primary leading-relaxed">{queryAnswer}</p>
              </div>
            )}

            <div className="rounded-xl border border-forest-border/50 bg-bg-secondary p-5">
              <h4 className="text-xs font-mono text-ink-muted mb-3">Example queries</h4>
              <div className="space-y-2">
                {[
                  'Which contracts expire before Q3?',
                  'Summarise all risk clauses across these documents',
                  'What are the payment terms in the invoices?',
                  'List all compliance requirements in the policies',
                ].map(q => (
                  <button
                    key={q}
                    onClick={() => setQueryText(q)}
                    className="block w-full text-left text-sm text-ink-secondary hover:text-ink-primary px-3 py-2 rounded hover:bg-bg-hover transition-colors"
                  >
                    → {q}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function ConfidenceBar({ value }: { value: number }) {
  return (
    <div className="w-32 h-1.5 bg-bg-secondary rounded-full mt-1.5">
      <div
        className="h-full bg-forest-accent rounded-full transition-all duration-500"
        style={{ width: `${value * 100}%` }}
      />
    </div>
  )
}
