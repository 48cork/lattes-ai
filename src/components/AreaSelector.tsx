import { AREAS } from '../lib/prompts'

interface AreaSelectorProps {
  area: string
  areaPersonalizada: string
  onAreaChange: (area: string) => void
  onAreaPersonalizadaChange: (value: string) => void
  disabled?: boolean
}

export default function AreaSelector({
  area,
  areaPersonalizada,
  onAreaChange,
  onAreaPersonalizadaChange,
  disabled,
}: AreaSelectorProps) {
  return (
    <div>
      <p className="text-text-subtle text-xs uppercase tracking-[0.18em] font-medium mb-3">
        Área do conhecimento
      </p>
      <div className="relative">
        <select
          value={area}
          onChange={(e) => onAreaChange(e.target.value)}
          disabled={disabled}
          aria-label="Selecione a área do conhecimento"
          className="area-select w-full"
        >
          <option value="">Área geral (sem especialização)</option>
          {AREAS.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
          <option value="personalizado">Personalizado…</option>
        </select>
        {/* Chevron */}
        <svg
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 16 16"
          aria-hidden="true"
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {area === 'personalizado' && (
        <input
          type="text"
          value={areaPersonalizada}
          onChange={(e) => onAreaPersonalizadaChange(e.target.value)}
          disabled={disabled}
          placeholder="Ex: Biotecnologia, Arquitetura, Nutrição…"
          aria-label="Descreva a área de conhecimento"
          className="area-input w-full mt-2"
          maxLength={80}
        />
      )}
    </div>
  )
}
