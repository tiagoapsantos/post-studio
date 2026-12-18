import { useState } from 'react';
import { Check, Copy, Sparkles } from 'lucide-react';
import {
  FORMATS,
  PRESETS,
  THEMES,
  type FormatId,
  type ThemeId,
} from './data/postData';

export function App() {
  const [format, setFormat] = useState<FormatId>('instagram');
  const [theme, setTheme] = useState<ThemeId>('editorial');
  const [eyebrow, setEyebrow] = useState(PRESETS[0].eyebrow);
  const [headline, setHeadline] = useState(PRESETS[0].headline);
  const [body, setBody] = useState(PRESETS[0].body);
  const [cta, setCta] = useState(PRESETS[0].cta);
  const [handle, setHandle] = useState('@tiagoapsantos');
  const [hashtags, setHashtags] = useState(PRESETS[0].hashtags);
  const [copied, setCopied] = useState(false);

  const activeFormat = FORMATS[format];
  const activeTheme = THEMES[theme];

  function applyPreset(id: string) {
    const p = PRESETS.find((item) => item.id === id);
    if (!p) return;
    setEyebrow(p.eyebrow);
    setHeadline(p.headline);
    setBody(p.body);
    setCta(p.cta);
    setHashtags(p.hashtags);
  }

  function handleCopyCaption() {
    const fullText = `${headline}\n\n${body}\n\n${cta}\n\n${hashtags}`;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900">
      <header className="sticky top-0 z-30 border-b border-stone-300 bg-[#f6f4ef]/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-stone-900">
            <span className="font-editorial text-base">Post Studio</span>
            <span className="rounded border border-stone-300 bg-[#fffdf9] px-1.5 py-0.5 font-mono text-[10px] text-stone-600">
              PoC
            </span>
          </div>
          <span className="font-mono text-xs text-stone-500">
            Design &amp; Social Media
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs uppercase tracking-widest text-[#c2410c]">
            Criador Visual de Peças
          </span>
          <h1 className="font-editorial mt-1 text-3xl text-stone-900 sm:text-4xl">
            Do briefing ao post pronto em segundos.
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Painel de Controlo */}
          <div className="space-y-5 rounded-md border border-stone-300 bg-[#fffdf9] p-6 lg:col-span-5">
            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone-500">
                1. Formato
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(FORMATS) as FormatId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setFormat(id)}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium transition ${
                      format === id
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef] text-stone-700 hover:border-stone-500'
                    }`}
                  >
                    {FORMATS[id].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-widest text-stone-500">
                2. Paleta Visual
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(Object.keys(THEMES) as ThemeId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTheme(id)}
                    className={`rounded-md border px-2.5 py-2 text-xs font-medium transition ${
                      theme === id
                        ? 'border-stone-900 bg-stone-900 text-[#f6f4ef]'
                        : 'border-stone-300 bg-[#f6f4ef] text-stone-700 hover:border-stone-500'
                    }`}
                  >
                    {THEMES[id].label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-stone-500">
                <Sparkles className="h-3 w-3 text-[#c2410c]" />
                3. Modelos Rápidos de Copy
              </span>
              <div className="flex flex-wrap gap-2">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => applyPreset(p.id)}
                    className="rounded border border-stone-300 bg-[#f6f4ef] px-2.5 py-1 text-xs text-stone-700 transition hover:border-stone-900"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 border-t border-stone-200 pt-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Título Principal
                </label>
                <input
                  type="text"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                  className="w-full rounded-md border border-stone-300 bg-[#f6f4ef]/60 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-stone-600">
                  Texto de Apoio
                </label>
                <textarea
                  rows={3}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  className="w-full rounded-md border border-stone-300 bg-[#f6f4ef]/60 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">
                    CTA
                  </label>
                  <input
                    type="text"
                    value={cta}
                    onChange={(e) => setCta(e.target.value)}
                    className="w-full rounded-md border border-stone-300 bg-[#f6f4ef]/60 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-stone-600">
                    Autor / Handle
                  </label>
                  <input
                    type="text"
                    value={handle}
                    onChange={(e) => setHandle(e.target.value)}
                    className="w-full rounded-md border border-stone-300 bg-[#f6f4ef]/60 px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pré-visualização ao Vivo */}
          <div className="flex flex-col justify-between rounded-md border border-stone-300 bg-[#efece6] p-6 lg:col-span-7">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-mono text-xs text-stone-600">
                {activeFormat.label} · {activeFormat.ratioLabel}
              </span>
              <button
                type="button"
                onClick={handleCopyCaption}
                className="inline-flex items-center gap-1.5 rounded-md border border-stone-300 bg-[#fffdf9] px-3 py-1.5 text-xs font-medium text-stone-800 transition hover:border-stone-900"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-700" />
                    <span className="text-emerald-700">Legenda copiada</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copiar legenda</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center py-4">
              <div
                className={`flex w-full flex-col justify-between rounded-md border p-7 shadow-lg transition-all ${activeFormat.aspectClass} ${activeTheme.bg} ${activeTheme.text} ${activeTheme.border}`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-[11px] uppercase tracking-widest ${activeTheme.muted}`}>
                    {eyebrow}
                  </span>
                  <span className={`font-mono text-[11px] ${activeTheme.muted}`}>
                    {handle}
                  </span>
                </div>

                <div className="my-auto py-4">
                  <h2 className="font-editorial text-2xl leading-tight sm:text-3xl">
                    {headline}
                  </h2>
                  <p className={`mt-3 text-sm leading-relaxed ${activeTheme.muted}`}>
                    {body}
                  </p>
                </div>

                <div>
                  <span
                    className={`inline-block rounded px-3.5 py-2 text-xs font-semibold ${activeTheme.accent}`}
                  >
                    {cta}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-stone-300 py-8 text-center text-xs text-stone-500">
        Post Studio — Prova de Conceito desenvolvida para portfólio.
      </footer>
    </div>
  );
}

export default App;
