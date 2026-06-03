export type AreaId =
  | 'sociologia'
  | 'direito'
  | 'medicina'
  | 'engenharia'
  | 'humanas'
  | 'exatas'
  | 'educacao'
  | 'administracao'
  | 'letras'
  | 'personalizado'

export interface Area {
  id: AreaId
  label: string
  contexto: string
}

export const AREAS: Area[] = [
  {
    id: 'sociologia',
    label: 'Sociologia',
    contexto:
      'O texto pertence à área de Sociologia. Use terminologia sociológica apropriada, referenciando quando pertinente teóricos como Bourdieu, Giddens, Durkheim, Weber, Marx ou autores contemporâneos relevantes. Mantenha rigor teórico e metodológico próprio das Ciências Sociais.',
  },
  {
    id: 'direito',
    label: 'Direito',
    contexto:
      'O texto pertence à área do Direito. Use linguagem jurídica precisa e terminologia técnico-jurídica adequada ao ordenamento jurídico brasileiro. Observe a clareza argumentativa, o rigor doutrinário e a estrutura lógica exigidos na produção acadêmica e jurídica.',
  },
  {
    id: 'medicina',
    label: 'Medicina / Saúde',
    contexto:
      'O texto pertence à área de Medicina e Saúde. Use terminologia médica e científica precisa (preferencialmente em português, com equivalentes em latim ou inglês quando necessário). Mantenha a objetividade clínica e o rigor metodológico típicos da literatura médico-científica.',
  },
  {
    id: 'engenharia',
    label: 'Engenharia',
    contexto:
      'O texto pertence à área de Engenharia. Use terminologia técnica e científica adequada, com precisão quantitativa e linguagem objetiva. Mantenha o rigor metodológico e a clareza expositiva próprios da produção científica e técnica da área.',
  },
  {
    id: 'humanas',
    label: 'Ciências Humanas',
    contexto:
      'O texto pertence à área de Ciências Humanas (História, Filosofia, Antropologia, Psicologia, entre outras). Use vocabulário conceitual preciso e linguagem analítica adequada às tradições epistemológicas da área. Mantenha a profundidade interpretativa e o diálogo teórico característicos.',
  },
  {
    id: 'exatas',
    label: 'Ciências Exatas',
    contexto:
      'O texto pertence à área de Ciências Exatas (Matemática, Física, Química, entre outras). Use linguagem científica precisa, objetiva e formal. Preserve a notação técnica quando presente e mantenha a estrutura lógico-demonstrativa própria das ciências formais.',
  },
  {
    id: 'educacao',
    label: 'Educação',
    contexto:
      'O texto pertence à área de Educação e Pedagogia. Use terminologia pedagógica e didática adequada, referenciando quando pertinente autores como Freire, Vygotsky, Piaget ou outros teóricos relevantes. Mantenha o rigor acadêmico da produção científica em educação.',
  },
  {
    id: 'administracao',
    label: 'Administração',
    contexto:
      'O texto pertence à área de Administração e Gestão. Use terminologia administrativa, gerencial e organizacional adequada. Mantenha a precisão conceitual e a objetividade analítica próprias da produção acadêmica em Administração, Economia ou áreas afins.',
  },
  {
    id: 'letras',
    label: 'Letras / Linguística',
    contexto:
      'O texto pertence à área de Letras, Linguística ou Literatura. Use terminologia linguística e literária precisa, adequada às tradições teóricas da área (gramática, análise do discurso, teoria literária, etc.). Mantenha o rigor analítico e a sensibilidade para a língua próprios da área.',
  },
]

export function getContextoArea(areaId: string, areaPersonalizada?: string): string {
  if (areaId === 'personalizado') {
    const nome = areaPersonalizada?.trim()
    if (!nome) return ''
    return `O texto pertence à área de ${nome}. Adapte o vocabulário, a terminologia e a abordagem metodológica conforme as convenções acadêmicas específicas desta área.`
  }
  return AREAS.find((a) => a.id === areaId)?.contexto ?? ''
}
