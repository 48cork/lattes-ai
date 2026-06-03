import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useMelhorar() {
  const [resultado, setResultado] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(false)
  const [acaoAtiva, setAcaoAtiva] = useState<string | null>(null)

  async function melhorar(texto: string, acao: string, area = '', areaPersonalizada = '') {
    setCarregando(true)
    setAcaoAtiva(acao)
    setResultado(null)
    try {
      const { data, error } = await supabase.functions.invoke('melhorar', {
        body: { texto, acao, area, areaPersonalizada },
      })
      if (error) throw error
      setResultado(data.resultado)
    } catch {
      setResultado('Erro ao processar. Tente novamente.')
    } finally {
      setCarregando(false)
      setAcaoAtiva(null)
    }
  }

  return { melhorar, resultado, carregando, acaoAtiva }
}
