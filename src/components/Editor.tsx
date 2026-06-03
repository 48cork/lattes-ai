import { useState } from 'react'
import { useMelhorar } from '../hooks/useMelhorar'
import AreaSelector from './AreaSelector'

const ACOES = [
  { id: 'academico',    label: 'Estilo acadêmico', icon: '🎓' },
  { id: 'abnt',         label: 'Formatar ABNT',    icon: '📋' },
  { id: 'argumentacao', label: 'Argumentação',     icon: '💡' },
  { id: 'gramatica',    label: 'Gramática',         icon: '✏️' },
  { id: 'formal',       label: 'Mais formal',       icon: '🎩' },
  { id: 'resumir',      label: 'Resumir',           icon: '📝' },
]

function contarPalavras(t: string) {
  return t.trim() ? t.trim().split(/\s+/).length : 0
}

export default function Editor() {
  const [texto, setTexto] = useState('')
  const [acaoSelecionada, setAcaoSelecionada] = useState('academico')
  const [areaSelecionada, setAreaSelecionada] = useState('')
  const [areaPersonalizada, setAreaPersonalizada] = useState('')
  const [copiado, setCopiado] = useState(false)
  const { melhorar, resultado, carregando } = useMelhorar()

  const palavras = contarPalavras(texto)

  async function handleCopiar() {
    if (!resultado) return
    await navigator.clipboard.writeText(resultado)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="editor-card w-full max-w-4xl flex flex-col gap-6 animate-fade-in">

      {/* Textarea + contador */}
      <div className="relative">
        <textarea
          className="editor-textarea w-full min-h-[280px] p-6 resize-none"
          placeholder="Cole ou digite seu texto acadêmico aqui…"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          disabled={carregando}
          aria-label="Texto para melhorar"
        />
        {texto && (
          <span
            className="absolute bottom-3 right-4 text-text-subtle text-xs select-none pointer-events-none tabular-nums"
            aria-live="polite"
          >
            {palavras} {palavras === 1 ? 'palavra' : 'palavras'} · {texto.length} caracteres
          </span>
        )}
      </div>

      {/* Seleção de área do conhecimento */}
      <AreaSelector
        area={areaSelecionada}
        areaPersonalizada={areaPersonalizada}
        onAreaChange={setAreaSelecionada}
        onAreaPersonalizadaChange={setAreaPersonalizada}
        disabled={carregando}
      />

      {/* Seleção de ação */}
      <div>
        <p className="text-text-subtle text-xs uppercase tracking-[0.18em] font-medium mb-3">
          Tipo de melhoria
        </p>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Selecione o tipo de melhoria"
        >
          {ACOES.map((acao) => (
            <button
              key={acao.id}
              onClick={() => setAcaoSelecionada(acao.id)}
              disabled={carregando}
              aria-pressed={acaoSelecionada === acao.id}
              className={`action-pill${acaoSelecionada === acao.id ? ' selected' : ''}`}
            >
              <span aria-hidden="true">{acao.icon}</span>
              <span>{acao.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Botão principal */}
      <button
        onClick={() => melhorar(texto, acaoSelecionada, areaSelecionada, areaPersonalizada)}
        disabled={!texto.trim() || carregando}
        aria-busy={carregando}
        className="btn-primary w-full"
      >
        {carregando ? (
          <>
            <svg
              className="animate-spin h-5 w-5 shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 22 6.477 22 12h-4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Processando…
          </>
        ) : (
          '✨ Melhorar'
        )}
      </button>

      {/* Resultado */}
      {resultado && (
        <div className="result-card animate-slide-up" role="region" aria-label="Resultado">
          <div className="flex items-center justify-between mb-4">
            <span className="text-primary text-xs uppercase tracking-[0.18em] font-semibold">
              ✓ Resultado
            </span>
            <button
              onClick={handleCopiar}
              className={`copy-btn${copiado ? ' copied' : ''}`}
              aria-label="Copiar texto resultado"
            >
              {copiado ? '✓ Copiado' : 'Copiar'}
            </button>
          </div>
          <p className="text-text-main whitespace-pre-wrap leading-relaxed text-[0.9375rem]">
            {resultado}
          </p>
        </div>
      )}

    </div>
  )
}
