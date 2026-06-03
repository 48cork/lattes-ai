import Anthropic from 'npm:@anthropic-ai/sdk'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const anthropic = new Anthropic()

const PROMPTS: Record<string, string> = {
  academico:
    'Você é um especialista em escrita acadêmica em português brasileiro. Melhore o texto abaixo mantendo o sentido original, aprimorando clareza, coesão, formalidade e rigor acadêmico. Retorne apenas o texto melhorado, sem explicações.',
  abnt:
    'Você é um especialista em normas ABNT para trabalhos acadêmicos brasileiros. Formate o texto abaixo de acordo com as normas ABNT (NBR 6023, NBR 10520), ajustando citações, referências e estrutura conforme necessário. Retorne apenas o texto formatado, sem explicações.',
  argumentacao:
    'Você é um especialista em argumentação acadêmica em português brasileiro. Revise a argumentação do texto abaixo, fortalecendo a lógica, coerência e encadeamento das ideias, e aplique as melhorias diretamente. Retorne o texto revisado, sem explicações adicionais.',
  gramatica:
    'Você é um revisor gramatical especializado em português brasileiro. Corrija os erros gramaticais, ortográficos e de pontuação do texto abaixo, mantendo o estilo e conteúdo originais. Retorne apenas o texto corrigido, sem explicações.',
  formal:
    'Você é um especialista em linguagem formal acadêmica em português brasileiro. Reescreva o texto abaixo tornando-o mais formal, adequado para trabalhos acadêmicos, eliminando coloquialismos e linguagem informal. Retorne apenas o texto reescrito, sem explicações.',
  resumir:
    'Você é um especialista em síntese acadêmica em português brasileiro. Resuma o texto abaixo mantendo os pontos principais, argumentos centrais e conclusões essenciais, com clareza e concisão. Retorne apenas o resumo, sem explicações adicionais.',
}

const CONTEXTOS_AREA: Record<string, string> = {
  sociologia:
    'O texto pertence à área de Sociologia. Use terminologia sociológica apropriada, referenciando quando pertinente teóricos como Bourdieu, Giddens, Durkheim, Weber, Marx ou autores contemporâneos relevantes. Mantenha rigor teórico e metodológico próprio das Ciências Sociais.',
  direito:
    'O texto pertence à área do Direito. Use linguagem jurídica precisa e terminologia técnico-jurídica adequada ao ordenamento jurídico brasileiro. Observe a clareza argumentativa, o rigor doutrinário e a estrutura lógica exigidos na produção acadêmica e jurídica.',
  medicina:
    'O texto pertence à área de Medicina e Saúde. Use terminologia médica e científica precisa (preferencialmente em português, com equivalentes em latim ou inglês quando necessário). Mantenha a objetividade clínica e o rigor metodológico típicos da literatura médico-científica.',
  engenharia:
    'O texto pertence à área de Engenharia. Use terminologia técnica e científica adequada, com precisão quantitativa e linguagem objetiva. Mantenha o rigor metodológico e a clareza expositiva próprios da produção científica e técnica da área.',
  humanas:
    'O texto pertence à área de Ciências Humanas (História, Filosofia, Antropologia, Psicologia, entre outras). Use vocabulário conceitual preciso e linguagem analítica adequada às tradições epistemológicas da área. Mantenha a profundidade interpretativa e o diálogo teórico característicos.',
  exatas:
    'O texto pertence à área de Ciências Exatas (Matemática, Física, Química, entre outras). Use linguagem científica precisa, objetiva e formal. Preserve a notação técnica quando presente e mantenha a estrutura lógico-demonstrativa própria das ciências formais.',
  educacao:
    'O texto pertence à área de Educação e Pedagogia. Use terminologia pedagógica e didática adequada, referenciando quando pertinente autores como Freire, Vygotsky, Piaget ou outros teóricos relevantes. Mantenha o rigor acadêmico da produção científica em educação.',
  administracao:
    'O texto pertence à área de Administração e Gestão. Use terminologia administrativa, gerencial e organizacional adequada. Mantenha a precisão conceitual e a objetividade analítica próprias da produção acadêmica em Administração, Economia ou áreas afins.',
  letras:
    'O texto pertence à área de Letras, Linguística ou Literatura. Use terminologia linguística e literária precisa, adequada às tradições teóricas da área (gramática, análise do discurso, teoria literária, etc.). Mantenha o rigor analítico e a sensibilidade para a língua próprios da área.',
}

function getContextoArea(area: string, areaPersonalizada: string): string {
  if (area === 'personalizado') {
    const nome = areaPersonalizada?.trim()
    if (!nome) return ''
    return `O texto pertence à área de ${nome}. Adapte o vocabulário, a terminologia e a abordagem metodológica conforme as convenções acadêmicas específicas desta área.`
  }
  return CONTEXTOS_AREA[area] ?? ''
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const { texto, acao = 'academico', area = '', areaPersonalizada = '' } = await req.json()

    const basePrompt = PROMPTS[acao] ?? PROMPTS.academico
    const contextoArea = getContextoArea(area, areaPersonalizada)
    const prompt = contextoArea ? `${basePrompt}\n\n${contextoArea}` : basePrompt

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: `${prompt}\n\n${texto}`,
        },
      ],
    })

    const resultado = message.content[0].type === 'text' ? message.content[0].text : ''

    return new Response(JSON.stringify({ resultado }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
