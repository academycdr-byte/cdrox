# Task: Roteiro de Reels / Video

**Task ID:** roteiro-reels
**Version:** 1.0
**Executor:** @brendan-kane (primary — estrutura viral e retencao) + @leandro-ladeira (secondary — caption do Reel)
**Purpose:** Escrever roteiro completo de Reel/video para Instagram com timestamps, direcoes visuais, texto overlay, narração marcada com beats de retencao a cada 3-5 segundos, usando a estrutura de 4 Componentes (Hook, Retenção, Recompensa, CTA) otimizada para tempo de visualizacao e compartilhamento
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `topic` | string | Yes | Tema/assunto do Reel |
| `duration` | enum | Yes | 15s, 30s, 60s, 90s (impacta profundamente a estrutura) |
| `style` | enum | Yes | educational, story, hot-take, tutorial, before-after, list, trend |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `target_emotion` | enum | No | curiosidade, surpresa, identificacao, urgencia, inspiracao (default: curiosidade) |
| `niche` | string | No | Nicho de atuacao |
| `reference_reel` | string | No | Link de Reel de referencia para estilo |
| `visual_resources` | enum | No | talking-head, b-roll, screen-recording, text-only, mixed (default: talking-head) |
| `cta_goal` | enum | No | seguir, salvar, compartilhar, link, dm, comentar (default: seguir) |
| `caption_included` | boolean | No | Gerar caption junto (default: true) |

## Preconditions

- [ ] Tema definido (o que o Reel vai abordar)
- [ ] Duracao definida (afeta drasticamente a estrutura)
- [ ] Estilo definido (determina o framework de roteiro)
- [ ] Tipo de perfil definido (afeta linguagem e abordagem)
- [ ] Se tutorial, ter clareza dos passos a serem mostrados
- [ ] Se trend, identificar a trend especifica e audio

## Steps

### Step 1: Planejamento Estrutural (@brendan-kane — 5 min)

1. **Definir a estrategia do Reel:**

   ```yaml
   estrategia:
     tema: "{tema}"
     duracao: "{15s|30s|60s|90s}"
     estilo: "{educational|story|hot-take|tutorial|before-after|list|trend}"
     perfil: "{personal|agency}"
     tese_central: "{a UNICA ideia que o Reel comunica}"
     emocao_alvo: "{emocao que queremos provocar}"
     gatilho_compartilhamento: "{por que alguem mandaria isso pro amigo}"
     metricas_alvo: "tempo de visualizacao + {shares|saves|follows}"
   ```

   **REGRA CRITICA:** Um Reel = UMA ideia. Se tem 2 ideias, sao 2 Reels.

2. **Framework de duracao:**

   | Duracao | Estrutura | Melhor Para | Beats de Retencao |
   |---------|----------|-------------|-------------------|
   | **15s** | Hook (0-3s) → Punchline (3-12s) → CTA (12-15s) | Hot-takes, trends, piadas do nicho | 2-3 beats |
   | **30s** | Hook (0-3s) → Setup (3-10s) → Payoff (10-25s) → CTA (25-30s) | Dicas rapidas, antes/depois, listas curtas | 4-6 beats |
   | **60s** | Hook (0-3s) → Contexto (3-15s) → Conteudo (15-50s) → CTA (50-60s) | Tutoriais, storytelling, educacional | 8-12 beats |
   | **90s** | Hook (0-3s) → Setup (3-20s) → Desenvolvimento (20-70s) → Climax (70-85s) → CTA (85-90s) | Stories longas, tutoriais detalhados | 12-18 beats |

3. **Os 4 Componentes (Brendan Kane Framework):**

   ```
   COMPONENTE 1: HOOK (0-3 segundos)
   → Parar o scroll. Gerar curiosidade IMEDIATA.
   → Se nao prender em 3s, o Reel morre.

   COMPONENTE 2: RETENCAO (3s ate 80% do video)
   → Manter assistindo. Pattern interrupts a cada 3-5s.
   → Cada "beat" renova o motivo de continuar.

   COMPONENTE 3: RECOMPENSA (ultimos 20%)
   → Entregar o prometido no hook.
   → A pessoa deve pensar "valeu a pena assistir".

   COMPONENTE 4: CTA (ultimos 3-5 segundos)
   → Acao clara. Uma coisa so.
   → "Segue pra mais" / "Salva pra depois" / "Manda pra alguem"
   ```

### Step 2: Escrever o Hook (0-3 segundos) (@brendan-kane — 10 min)

**REGRA:** Os primeiros 3 segundos determinam 90% do desempenho do Reel. Investir MAIS tempo aqui do que no resto do roteiro.

1. **Selecionar tipo de hook visual + verbal:**

   | # | Hook Visual | Hook Verbal | Combinacao |
   |---|------------|-------------|------------|
   | VH1 | Close-up no rosto | Declaracao chocante | "NUNCA faca isso no seu perfil" + rosto expressivo |
   | VH2 | Texto grande na tela | Pergunta | "Voce comete esse erro?" em texto + cara de duvida |
   | VH3 | Before/after rapido | Resultado | Flash do antes → "Em 30 dias isso mudou" |
   | VH4 | Movimento brusco | Comando | Entrar no frame + "Para tudo e presta atencao" |
   | VH5 | POV / camera subjetiva | Contexto | Camera 1a pessoa + "Quando o cliente manda..." |
   | VH6 | Tela verde / grafico | Dado/numero | Grafico subindo + "234% de aumento" |
   | VH7 | Trend template | Audio sync | Lip sync ou coreografia do audio |

2. **Escrever 3 opcoes de hook:**

   ```yaml
   hook_opcoes:
     opcao_a:
       visual: "{o que aparece na tela}"
       texto_overlay: "{texto escrito na tela}"
       narracao: "{o que a pessoa fala}"
       formula: "VH{n}"
     opcao_b:
       visual: "{visual}"
       texto_overlay: "{texto}"
       narracao: "{narracao}"
       formula: "VH{n}"
     opcao_c:
       visual: "{visual}"
       texto_overlay: "{texto}"
       narracao: "{narracao}"
       formula: "VH{n}"
     selecionado: "{A|B|C}"
     motivo: "{por que esse hook e o mais forte}"
   ```

3. **Checklist do hook:**

   - [ ] Prende atencao em < 1 segundo (visual) + < 3 segundos (verbal)?
   - [ ] Cria curiosidade que so se resolve assistindo o resto?
   - [ ] Funciona SEM audio (texto overlay suficiente)?
   - [ ] Nao entrega o punchline (senao nao tem motivo de assistir)?
   - [ ] E relevante pro publico-alvo (nao e clickbait generico)?

### Step 3: Escrever Corpo com Beats de Retencao (@brendan-kane — 15 min)

**REGRA CRITICA:** A cada 3-5 segundos, o viewer decide se continua ou sai. Cada "beat" e um micro-hook que renova a atencao.

1. **Tipos de beats de retencao:**

   | Beat | Descricao | Exemplo | Quando Usar |
   |------|----------|---------|-------------|
   | **Visual cut** | Troca de angulo/cena | Corte para outro angulo | A cada 3-5s |
   | **Text change** | Novo texto na tela | Novo bullet point aparece | A cada 5-7s |
   | **Tonal shift** | Mudanca de energia | Voz alta → sussurro | A cada 10-15s |
   | **Open loop** | Promessa futura | "mas o pior ainda ta por vir" | A cada 15-20s |
   | **Pattern interrupt** | Algo inesperado | Som, gesto, zoom | A cada 5-10s |
   | **Data drop** | Numero/dado impactante | "87% das pessoas erram isso" | Conforme necessario |
   | **Rhetorical Q** | Pergunta ao viewer | "Ja pensou nisso?" | A cada 10-15s |

2. **Carregar template de roteiro:** `squads/squad-conteudo/templates/roteiro-reel-tmpl.md`

3. **Escrever roteiro timestamped completo:**

   **Para Reel de 15s:**

   | Tempo | Narracao/Audio | Visual | Texto Overlay | Beat |
   |-------|---------------|--------|--------------|------|
   | 0-1s | | {visual de abertura} | | Hook visual |
   | 1-3s | "{hook verbal}" | {expressao/movimento} | "{texto hook}" | Hook verbal |
   | 3-7s | "{setup/contexto}" | {visual} | "{texto}" | Setup |
   | 7-12s | "{punchline/conteudo}" | {visual} | "{texto}" | Payoff |
   | 12-15s | "{CTA}" | {visual} | "{texto CTA}" | CTA |

   **Para Reel de 30s:**

   | Tempo | Narracao/Audio | Visual | Texto Overlay | Beat |
   |-------|---------------|--------|--------------|------|
   | 0-1s | | {hook visual} | | Hook visual |
   | 1-3s | "{hook verbal}" | {expressao} | "{texto}" | Hook |
   | 3-8s | "{contexto}" | {visual} | "{texto}" | Setup |
   | 8-10s | "{beat de retencao}" | {corte/mudanca} | "{texto}" | Pattern interrupt |
   | 10-18s | "{conteudo principal}" | {visual} | "{texto}" | Desenvolvimento |
   | 18-20s | "{beat de retencao}" | {mudanca visual} | "{texto}" | Pattern interrupt |
   | 20-25s | "{payoff/conclusao}" | {visual} | "{texto}" | Recompensa |
   | 25-30s | "{CTA}" | {visual} | "{texto CTA}" | CTA |

   **Para Reel de 60s:**

   | Tempo | Narracao/Audio | Visual | Texto Overlay | Beat |
   |-------|---------------|--------|--------------|------|
   | 0-1s | | {hook visual} | | Hook visual |
   | 1-3s | "{hook verbal}" | {expressao} | "{texto}" | Hook |
   | 3-8s | "{contexto do problema}" | {visual} | "{texto}" | Contexto |
   | 8-10s | "{transicao/beat}" | {corte} | "{texto}" | Beat 1 |
   | 10-18s | "{ponto 1}" | {visual} | "{texto}" | Conteudo |
   | 18-20s | "{beat retencao}" | {mudanca} | "{texto}" | Beat 2 |
   | 20-28s | "{ponto 2}" | {visual} | "{texto}" | Conteudo |
   | 28-30s | "{beat retencao}" | {mudanca} | "{texto}" | Beat 3 |
   | 30-40s | "{ponto 3 / climax}" | {visual} | "{texto}" | Climax |
   | 40-42s | "{beat retencao}" | {mudanca} | "{texto}" | Beat 4 |
   | 42-50s | "{conclusao / takeaway}" | {visual} | "{texto}" | Recompensa |
   | 50-55s | "{reforco / recap}" | {visual} | "{texto}" | Recap |
   | 55-60s | "{CTA}" | {visual} | "{texto CTA}" | CTA |

   **Para Reel de 90s:** (seguir mesma logica, beat a cada 5s, 12-18 beats total)

4. **Regras de retencao obrigatorias:**

   | Regra | Descricao | Obrigatorio |
   |-------|----------|------------|
   | Corte a cada 3-5s | Nunca ficar parado no mesmo angulo por mais de 5s | SIM |
   | Texto SEMPRE na tela | 80% do publico assiste sem som | SIM |
   | Nao entregar cedo demais | Se entrega o payoff cedo, viewer sai | SIM |
   | Open loop no meio | "mas espera, tem mais..." ou equivalente | Para 60s+ |
   | Ultimo frame strategico | Terminar em frame que faz rewatchs | Recomendado |
   | Loop natural | Ultimo segundo conecta com primeiro (gera replay) | Para 15-30s |

### Step 4: Escrever o CTA Visual + Verbal (@brendan-kane — 5 min)

1. **CTA por objetivo:**

   | Objetivo | CTA Verbal | CTA Visual | Texto Overlay |
   |----------|-----------|-----------|--------------|
   | Seguir | "Segue pra mais conteudo assim" | Aponta pra cima/perfil | "SEGUE ↑" |
   | Salvar | "Salva pra assistir de novo" | Gesto de salvar | "SALVA esse Reel" |
   | Compartilhar | "Manda pra quem precisa ouvir isso" | Gesto de enviar | "ENVIA pra alguem" |
   | Comentar | "Comenta [palavra] se voce concorda" | Aponta pra baixo | "COMENTA ↓" |
   | Link | "Link na bio pra [beneficio]" | Aponta pra bio | "LINK NA BIO" |
   | DM | "Manda [palavra] no DM" | Aponta pra DM | "MANDA no DM" |

2. **CTA escrito:**

   ```yaml
   cta:
     verbal: "{o que a pessoa fala}"
     visual: "{o que aparece na tela}"
     texto_overlay: "{texto escrito}"
     timing: "{timestamp}"
     duracao: "{segundos}"
   ```

### Step 5: Adicionar Notas de Producao (@brendan-kane — 5 min)

1. **Notas tecnicas de filmagem:**

   ```yaml
   producao:
     orientacao: "vertical (9:16)"
     resolucao_minima: "1080x1920"
     iluminacao: "{natural frontal | ring light | luz ambiente}"
     enquadramento: "{close-up | meio corpo | corpo inteiro | variado}"
     cenario: "{descricao do cenario ideal}"
     figurino: "{sugestao de roupa/visual}"
     props: ["{objetos necessarios}"]
     audio:
       tipo: "{voz original | audio trend | musica de fundo}"
       musica_sugerida: "{sugestao se aplicavel}"
       audio_trend: "{nome do audio se trend}"
     edicao:
       cortes: "{quantidade de cortes}"
       transicoes: "{tipos de transicao}"
       efeitos: "{zoom, slow-mo, speed ramp, etc}"
       legenda_automatica: true # SEMPRE — 80% assiste sem som
   ```

2. **Timeline visual simplificada:**

   ```
   [0s]----HOOK----[3s]----SETUP----[Xs]----CONTEUDO----[Ys]----PAYOFF----[Zs]----CTA----[FIM]
       |              |                |                    |                  |
     Visual         Verbal          Beat 1              Beat 2             Beat 3
     Impact         Hook            Retencao            Retencao           Conversao
   ```

### Step 6: Escrever Caption do Reel (@leandro-ladeira — 5 min)

**Se caption_included = true:**

1. **Caption de Reel segue regras especificas:**
   - Mais curta que carrossel/feed (50-150 palavras)
   - Hook da caption DIFERENTE do hook do video (complementar, nao repetir)
   - Caption expande ou contextualiza o que o video mostrou
   - CTA da caption pode ser diferente do CTA do video

2. **Escrever caption seguindo task `escrever-caption.md`** (versao simplificada para Reel)

3. **Entregar caption junto com roteiro:**

   ```markdown
   ## Caption do Reel

   {caption completa}

   {hashtags}
   ```

### Step 7: Revisao Final & Qualidade (@brendan-kane — 5 min)

1. **Carregar checklist:** `squads/squad-conteudo/checklists/roteiro-reels-checklist.md`

2. **Validacao critica do roteiro:**

   | Criterio | Check | Status |
   |----------|-------|--------|
   | Hook prende em 3 segundos? | Y/N | |
   | Beat de retencao a cada 3-5s? | Y/N | |
   | Funciona SEM audio (texto overlay)? | Y/N | |
   | Nao tem "tempo morto" (pausa sem acao)? | Y/N | |
   | Payoff entrega o prometido no hook? | Y/N | |
   | CTA claro e unico? | Y/N | |
   | Timestamps marcados corretamente? | Y/N | |
   | Direcoes visuais incluidas? | Y/N | |
   | Tese central e UMA so ideia? | Y/N | |
   | Duracao real bate com duracao target? | Y/N | |

3. **Entregar roteiro final formatado:**

   ```markdown
   ## Roteiro de Reel — {tema}
   **Duracao:** {duration}
   **Estilo:** {style}
   **Perfil:** {profile_type}
   **Roteirista:** Brendan Kane (Content Lab Squad)

   ---

   {TABELA TIMESTAMPED COMPLETA}

   ---

   ## Notas de Producao
   {notas tecnicas}

   ## Caption
   {caption se incluida}

   ## Checklist de Filmagem
   - [ ] Ring light ou luz natural frontal posicionada
   - [ ] Celular fixo no tripe (vertical 9:16)
   - [ ] Cenario limpo e alinhado com o tema
   - [ ] Audio teste feito (sem eco/ruido)
   - [ ] Props necessarios em maos
   - [ ] Roteiro revisado e memorizado (nao ler — falar naturalmente)
   ```

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Roteiro timestamped | Entregue diretamente | Tabela com tempo, narracao, visual, texto overlay |
| Caption do Reel | Dentro da entrega | Caption otimizada para o Reel |
| Notas de producao | Dentro da entrega | Orientacoes tecnicas de filmagem e edicao |
| Checklist de filmagem | Dentro da entrega | Checklist pre-gravacao |
| Opcoes de hook | Dentro da entrega | 3 opcoes de hook com justificativa |

## Validation

- [ ] Hook escrito com formula visual + verbal identificada
- [ ] 3 opcoes de hook geradas com justificativa da escolha
- [ ] Hook prende em < 3 segundos (visual + verbal)
- [ ] Roteiro timestamped completo com todas as colunas (tempo, narracao, visual, texto, beat)
- [ ] Beat de retencao a cada 3-5 segundos (sem "tempo morto")
- [ ] Texto overlay em 90%+ do video (funciona sem som)
- [ ] Tese central e UMA unica ideia (nao 2+ ideias misturadas)
- [ ] Payoff entrega o prometido no hook (nao e clickbait)
- [ ] CTA claro e unico nos ultimos 3-5 segundos
- [ ] Duracao real alinhada com duracao target
- [ ] Notas de producao incluem: iluminacao, enquadramento, audio, edicao
- [ ] Caption incluida (se caption_included = true)
- [ ] Checklist de filmagem incluido
- [ ] Roteiro legivel e acionavel (pessoa consegue filmar sozinha)
- [ ] Checklist de qualidade de Reels preenchido
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Roteiro de Reels Task v1.0*
