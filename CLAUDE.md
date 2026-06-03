# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install          # instalar dependências
npm run dev          # servidor de desenvolvimento (http://localhost:5173)
npm run build        # build de produção (tsc + vite build)
npm run preview      # prévia do build local
```

Copie `.env.example` para `.env` e preencha as variáveis do Supabase antes de rodar.

Para deploy da Edge Function:
```bash
supabase functions deploy melhorar
```
A variável `ANTHROPIC_API_KEY` deve estar configurada nos secrets do projeto Supabase (`lattes-ai`, ref: `xmsjamyhwadvitzvsohp`).

## Architecture

```
src/
├── App.tsx                  # Shell: header + layout raiz
├── components/Editor.tsx    # Textarea + seleção de ação + resultado
├── hooks/useMelhorar.ts     # Lógica de chamada à Edge Function
└── lib/supabase.ts          # Cliente Supabase (singleton)

supabase/functions/melhorar/ # Edge Function (Deno) — chama Anthropic API
```

**Fluxo de IA:** `Editor` → `useMelhorar` → `supabase.functions.invoke('melhorar')` → Edge Function Deno → `@anthropic-ai/sdk` → Claude. A chave Anthropic nunca fica exposta no frontend.

## Project Overview

**Lattes.ai** é uma ferramenta de escrita acadêmica em português com IA. A experiência é focada e sem distrações: o usuário vem escrever, então a UI fica fora do caminho.

- **Tagline:** "IA para quem escreve de verdade"
- **Supabase project:** `lattes-ai` (ref: `xmsjamyhwadvitzvsohp`)

## Funcionalidades

### Editor acadêmico
- Textarea central para colar ou digitar texto acadêmico
- Contador de palavras e caracteres em tempo real
- Seleção do tipo de melhoria antes de processar (pill buttons)
- Botão principal "✨ Melhorar" com spinner durante processamento
- Exibição do resultado com botão de copiar

### 6 ações de melhoria
Cada ação envia o parâmetro `acao` para a Edge Function, que usa um prompt especializado diferente:

| ID | Label | Prompt foco |
|----|-------|-------------|
| `academico` | Estilo acadêmico | Formalidade, clareza, norma culta acadêmica |
| `abnt` | Formatar ABNT | Adequação às normas ABNT (citações, referências, estrutura) |
| `argumentacao` | Argumentação | Coerência lógica, encadeamento de ideias, solidez dos argumentos |
| `gramatica` | Gramática | Correção ortográfica, concordância, pontuação |
| `formal` | Mais formal | Registro formal, eliminação de coloquialismos |
| `resumir` | Resumir | Síntese mantendo as ideias principais |

### Processamento
- Frontend chama `supabase.functions.invoke('melhorar', { body: { texto, acao } })`
- Edge Function (Deno) recebe `texto` e `acao`, monta o prompt adequado e chama `claude-3-5-sonnet`
- Resultado retorna como `{ resultado: string }`

## Roadmap

Funcionalidades planejadas para próximas versões:

- **Diagnóstico do texto** — explicação do que foi melhorado e por quê, linha a linha
- **Seleção de seção** — indicar a seção do trabalho (introdução, metodologia, desenvolvimento, conclusão, resumo/abstract) para prompts ainda mais contextualizados
- **Comparação antes/depois** — visualização lado a lado do texto original e melhorado, com diff destacado
- **Histórico de melhorias** — salvar sessões no Supabase por usuário autenticado
- **Autenticação de usuários** — login via Supabase Auth (e-mail/Google)
- **Plano de assinatura** — R$ 29/mês com acesso ilimitado às melhorias

## Design System

### Colors

| Token | Value | Usage |
|-------|-------|-------|
| `primary` | `#10b981` | Botões, focus rings, confirmações |
| `primary-light` | `#34d399` | Hover, gradientes, destaques |
| `primary-dark` | `#059669` | Gradientes escuros |
| `background` | `#0f172a` | Fundo base |
| `surface` | `#1e293b` | Painéis e cards |
| `surface-hi` | `#334155` | Elementos elevados |
| `text-main` | `#e2e8f0` | Texto primário |
| `text-muted` | `#94a3b8` | Texto secundário |
| `text-subtle` | `#64748b` | Labels, placeholders |
| `error` | `#f87171` | Estados de erro |

### Typography

- Fonte corpo: **Inter** (`Inter, ui-sans-serif, system-ui`)
- Fonte logo: **Space Grotesk** (`"Space Grotesk", ui-sans-serif`)
- Body: `0.9375rem` / 400 weight / 1.8 line-height
- Logo: `text-5xl` / 800 weight

### Spacing & Shape

- Border radius: `sm=8px`, `md=12px`, `lg=16px`, `full=9999px`
- Card principal: `border-radius: 20px`, glassmorphism com `backdrop-blur(24px)`

### UI Principles

- Fundo escuro azulado (`#0f172a`), acentos esmeralda apenas — nunca branco ou cores vivas
- A textarea ocupa o máximo de espaço possível
- Botão principal: gradiente esmeralda (`#10b981 → #34d399`) com texto escuro
- Cards: glassmorphism com borda sutil (`rgba(148,163,184,0.12)`)
- Animações máximas de 300ms, sem reflows desnecessários

## Tone of Voice (UI copy)

Curto, direto, encorajador — em português brasileiro. Exemplos: *"Cole seu texto aqui"*, *"Processando…"*, *"✓ Resultado"*. Nunca técnico ou frio.
