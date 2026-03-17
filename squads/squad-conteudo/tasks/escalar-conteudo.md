# Task: Escalar Conteudo — Scaling de Conteudo Vencedor

**Task ID:** escalar-conteudo
**Version:** 2.0
**Executor:** @alex-hormozi (primary — content scaling e multiplicacao de formatos) com @gary-vaynerchuk (support — repurposing e distribuicao em volume)
**Purpose:** Identificar conteudos de alto desempenho (top performers) dos perfis @ivanfurtado.cdr e/ou @cdrgroup.assessoria, analisar por que funcionaram usando framework de 7 alavancas, criar variacoes sistematicas de formato/angulo/profundidade, adaptar para o tom de cada perfil (personal vs agency), e planejar rollout de escala com calendario e metricas de tracking
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile` | enum | Yes | ivanfurtado.cdr, cdrgroup.assessoria, ambos |
| `time_range` | enum | Yes | 7d, 14d, 30d, 60d, 90d — periodo para identificar top performers |
| `top_n` | number | No | Quantos top performers analisar (default: 5) |
| `target_variations` | number | No | Quantas variacoes por top performer (default: 5) |
| `posts_data` | object | No | Dados dos posts do periodo (se disponivel via scraper) |
| `formats_priority` | list | No | Formatos prioritarios para escalar: reels, carrosseis, stories, feed, collab (default: todos) |
| `scaling_mode` | enum | No | quick (1-2 semanas), standard (30 dias), aggressive (volume maximo) |
| `niche` | string | No | Nicho de atuacao (default: ecommerce/marketing digital) |
| `cross_profile` | boolean | No | Se true, adaptar conteudo vencedor de um perfil pro outro (default: false) |
| `exclude_posts` | list | No | IDs de posts para excluir da analise (ja escalados anteriormente) |

## Preconditions

- [ ] Pelo menos 1 perfil definido (personal, agency ou ambos)
- [ ] Periodo de analise definido (minimo 7 dias, ideal 30+)
- [ ] Perfil tem pelo menos 15 posts no periodo selecionado (senao ampliar periodo)
- [ ] Tipo de perfil claro — impacta criterios de "sucesso" (personal = engajamento, agency = leads/autoridade)
- [ ] Se cross_profile = true, ambos os perfis devem ter posts no periodo
- [ ] Se dados de posts fornecidos, validar que contem: tipo, data, likes, comentarios, shares, saves, alcance

## Steps

### Step 1: Coleta e Ranking de Performance (@alex-hormozi — 15 min)

1. **Coletar dados de performance do periodo:**

   **Se scraper disponivel:**
   ```bash
   node squads/cdr-design/scripts/scrape-instagram.mjs --profile {handle} --limit 50 --download
   ```

   **Se dados manuais, montar tabela completa:**

   | # | Data | Formato | Tema/Assunto | Likes | Comments | Shares | Saves | Alcance | ER% |
   |---|------|---------|-------------|-------|----------|--------|-------|---------|-----|
   | 1 | | | | | | | | | |
   | ... | | | | | | | | | |

2. **Calcular Score de Performance Composto (SPC):**

   O SPC combina multiplos sinais para ranquear posts de forma justa, nao apenas por likes.

   ```yaml
   formula_spc:
     pesos:
       saves: 3.0       # Save = sinal mais forte de valor percebido
       shares: 2.5       # Share = validacao publica
       comments: 2.0     # Comment = engajamento ativo
       likes: 1.0        # Like = engajamento passivo
       alcance_bonus: 0.5 # Alcance acima da media = bonus

     calculo: |
       SPC = (saves * 3.0) + (shares * 2.5) + (comments * 2.0) + (likes * 1.0)
       Se alcance > media_alcance * 1.5: SPC *= 1.2 (bonus viral)
       Se alcance < media_alcance * 0.5: SPC *= 0.8 (penalidade)
   ```

   **Por que esses pesos:**
   - Save = a pessoa quer ver de novo = conteudo de alto valor
   - Share = a pessoa colocou o nome dela pra recomendar = validacao social
   - Comment = parou pra digitar = conexao emocional ou intelectual
   - Like = menor esforco = baseline

3. **Ranquear posts por SPC:**

   | Rank | Post | Formato | Tema | SPC | ER% | Destaque |
   |------|------|---------|------|-----|-----|----------|
   | #1 | {post} | | | | | Maior save rate |
   | #2 | {post} | | | | | Mais compartilhado |
   | #3 | {post} | | | | | Mais comentarios |
   | #4 | {post} | | | | | Maior alcance |
   | #5 | {post} | | | | | Melhor ER geral |

4. **Se profile = "ambos", ranquear separadamente:**

   **Top Performers — @ivanfurtado.cdr (Personal):**

   | Rank | Post | SPC | Por que se destacou |
   |------|------|-----|---------------------|
   | #1 | | | |
   | ... | | | |

   **Top Performers — @cdrgroup.assessoria (Agency):**

   | Rank | Post | SPC | Por que se destacou |
   |------|------|-----|---------------------|
   | #1 | | | |
   | ... | | | |

### Step 2: Analise de Por Que Funcionou — 7 Alavancas (@alex-hormozi — 20 min)

**Para CADA top performer, analisar as 7 alavancas de performance:**

1. **Framework das 7 Alavancas:**

   | # | Alavanca | Pergunta-Chave | Impacto |
   |---|----------|---------------|---------|
   | A1 | **Hook** | A primeira linha/3 segundos prenderam? Como? | Retencao |
   | A2 | **Angulo** | Qual perspectiva unica foi usada? | Diferenciacao |
   | A3 | **Emocao** | Que emocao dominante o conteudo ativou? | Engajamento |
   | A4 | **Formato** | O formato potencializou a mensagem? | Alcance |
   | A5 | **Timing** | Foi postado em momento relevante (trend, data, contexto)? | Viralidade |
   | A6 | **Valor** | Que tipo de valor entregou (prático, emocional, social)? | Saves/Shares |
   | A7 | **CTA** | O CTA gerou a acao desejada? | Conversao |

2. **Analise detalhada por top performer:**

   ```yaml
   top_performer_N:
     post: "{descricao do post}"
     formato: "{reel|carrossel|feed|stories}"
     tema: "{tema}"
     spc: {score}

     alavancas:
       hook:
         tipo: "{H1-H12 — ver task escrever-caption}"
         texto: "{primeira linha ou primeiros 3s}"
         score: "{1-5}"
         nota: "{por que funcionou/nao funcionou}"

       angulo:
         perspectiva: "{contra-intuitivo|bastidores|dados|storytelling|provocacao|tutorial|comparacao}"
         unicidade: "{1-5}"
         nota: "{o que torna esse angulo diferente}"

       emocao:
         primaria: "{curiosidade|medo|desejo|urgencia|identificacao|surpresa|raiva|orgulho}"
         secundaria: "{outra emocao presente}"
         intensidade: "{1-5}"
         nota: "{como a emocao foi ativada}"

       formato:
         tipo: "{formato usado}"
         adequacao: "{1-5}"
         nota: "{formato ajudou ou atrapalhou a mensagem}"

       timing:
         dia_semana: "{dia}"
         horario: "{hora}"
         contexto_externo: "{trend, noticia, data comemorativa, nenhum}"
         relevancia: "{1-5}"

       valor:
         tipo: "{pratico|emocional|social|intelectual|financeiro}"
         tangibilidade: "{1-5}"
         salvavel: true|false
         nota: "{que valor concreto o seguidor levou}"

       cta:
         tipo: "{engajamento|salvar|compartilhar|link|venda|dm}"
         texto: "{texto do CTA}"
         eficacia: "{1-5}"
         nota: "{gerou acao? por que?}"

     score_alavancas: "{soma / 35 * 100}%"
     alavancas_fortes: ["{A1, A3, ...}"]
     alavancas_fracas: ["{A5, A7, ...}"]
     insight_principal: "{1 frase: por que esse post funcionou}"
   ```

3. **Sintese — Padroes entre Top Performers:**

   ```yaml
   padroes_encontrados:
     hooks_que_funcionam:
       - "{padrao 1 — ex: numeros concretos no hook}"
       - "{padrao 2 — ex: perguntas provocativas}"
     angulos_vencedores:
       - "{padrao — ex: contra-intuitivo sempre performa}"
     emocoes_dominantes:
       - "{emocao — ex: curiosidade + identificacao}"
     formatos_com_melhor_spc:
       - "{formato — ex: carrossel educacional}"
     temas_que_ressoam:
       - "{tema — ex: erros comuns, bastidores}"
     horarios_otimos:
       dia: "{dia}"
       hora: "{hora}"
     o_que_nao_funciona:
       - "{anti-padrao 1}"
       - "{anti-padrao 2}"
   ```

### Step 3: Gerar Variacoes Sistematicas (@alex-hormozi + @gary-vaynerchuk — 25 min)

**Para CADA top performer, criar variacoes usando a Matriz de Escala 5x5:**

1. **Matriz de Escala 5x5 — Eixos de Variacao:**

   | Eixo | Descricao | Exemplos |
   |------|----------|----------|
   | **E1: Formato** | Mudar o formato mantendo a mensagem | Reel → Carrossel, Feed → Stories |
   | **E2: Angulo** | Mudar a perspectiva mantendo o tema | Tutorial → Hot take, Dados → Storytelling |
   | **E3: Profundidade** | Expandir ou condensar o conteudo | Dica rapida → Serie de 5 partes |
   | **E4: Audiencia** | Adaptar para outro segmento do publico | Iniciante → Avancado, Dono de e-com → Gestor de trafego |
   | **E5: Contexto** | Atualizar o conteudo com novo contexto | Trend atual, dado novo, caso recente |

2. **Para cada top performer, gerar 5 variacoes:**

   ```yaml
   variacoes_top_N:
     original:
       post: "{descricao do post original}"
       formato: "{formato}"
       spc: {score}

     variacao_1_formato:
       eixo: "E1 — Formato"
       descricao: "{o que muda}"
       novo_formato: "{formato novo}"
       hook: "{novo hook adaptado ao formato}"
       por_que_funciona: "{logica — ex: carrossel permite aprofundar os 3 pontos que o reel mencionou}"
       esforco: "baixo|medio|alto"

     variacao_2_angulo:
       eixo: "E2 — Angulo"
       descricao: "{o que muda}"
       novo_angulo: "{novo angulo}"
       hook: "{novo hook com novo angulo}"
       por_que_funciona: "{logica}"
       esforco: "baixo|medio|alto"

     variacao_3_profundidade:
       eixo: "E3 — Profundidade"
       descricao: "{o que muda}"
       nivel: "expandir|condensar|serie"
       hook: "{novo hook}"
       por_que_funciona: "{logica}"
       esforco: "baixo|medio|alto"

     variacao_4_audiencia:
       eixo: "E4 — Audiencia"
       descricao: "{para quem adapta}"
       publico_novo: "{segmento}"
       hook: "{novo hook para esse publico}"
       por_que_funciona: "{logica}"
       esforco: "baixo|medio|alto"

     variacao_5_contexto:
       eixo: "E5 — Contexto"
       descricao: "{novo contexto}"
       atualizacao: "{dado novo, trend, caso}"
       hook: "{novo hook contextualizado}"
       por_que_funciona: "{logica}"
       esforco: "baixo|medio|alto"
   ```

3. **Regras de variacao:**

   | Regra | Descricao |
   |-------|----------|
   | **Nao copiar** | Variacao NAO e copia — e a mesma ideia com nova embalagem |
   | **Manter a alavanca forte** | Se o hook era a alavanca forte, manter hook forte na variacao |
   | **Corrigir a alavanca fraca** | Se CTA era fraco, melhorar CTA na variacao |
   | **Espacar no calendario** | Variacoes do mesmo post: minimo 5-7 dias entre elas |
   | **Nunca mesma primeira linha** | Hooks diferentes em cada variacao (mesmo tema) |
   | **Formatos diferentes** | Pelo menos 3 formatos distintos entre as 5 variacoes |

### Step 4: Adaptacao Dual Profile — Personal vs Agency (@alex-hormozi — 15 min)

**REGRA CRITICA:** Se profile = "ambos" ou cross_profile = true, CADA variacao precisa ser adaptada para ambos os perfis.

1. **Matriz de Adaptacao por Perfil:**

   | Aspecto | @ivanfurtado.cdr (Personal) | @cdrgroup.assessoria (Agency) |
   |---------|----------------------------|-------------------------------|
   | **Voz** | Primeira pessoa (eu, meu, minha) | Nos, nosso time, a CDR |
   | **Tom** | Informal, provocativo, opinativo | Consultivo, autoritativo, orientado a resultado |
   | **Storytelling** | Experiencia pessoal, bastidores, vulnerabilidade | Cases de clientes, dados de mercado, metodologia |
   | **Hook** | "Eu perdi R$50K aprendendo isso..." | "Nosso cliente saiu de R$10K para R$100K/mes" |
   | **CTA** | "Me conta nos comentarios", "Salva ai" | "Solicite um diagnostico gratuito", "Fale com nosso time" |
   | **Prova social** | Resultados pessoais, jornada, aprendizados | Portfolio de clientes, ROAS, faturamento gerenciado |
   | **Assuntos exclusivos** | Mindset, rotina, erros pessoais, lifestyle empreendedor | Metodologia, processos, ferramentas, analises de mercado |
   | **Controversia** | Pode provocar (opiniao forte, hot takes) | Evitar (dados e autoridade, nunca "briga") |

2. **Para cada variacao, gerar versao adaptada:**

   ```yaml
   adaptacao_dual:
     variacao_N:
       versao_personal:
         hook: "{hook adaptado — linguagem informal, primeira pessoa}"
         angulo: "{como o Ivan contaria isso}"
         cta: "{CTA pessoal}"
         tom: "{informal/provocativo/storytelling}"
         exemplo_abertura: |
           "{texto de abertura adaptado para @ivanfurtado.cdr}"

       versao_agency:
         hook: "{hook adaptado — linguagem consultiva, terceira pessoa}"
         angulo: "{como a CDR apresentaria isso}"
         cta: "{CTA profissional}"
         tom: "{consultivo/autoritativo/orientado a dados}"
         exemplo_abertura: |
           "{texto de abertura adaptado para @cdrgroup.assessoria}"

       pode_ir_nos_dois: true|false
       perfil_prioritario: "{personal|agency}"
       motivo: "{por que esse conteudo funciona melhor em qual perfil}"
   ```

3. **Cross-pollination (conteudo vencedor de um perfil adaptado pro outro):**

   | Post Original | Perfil Origem | Adaptacao pro Outro | Viabilidade |
   |--------------|--------------|---------------------|-------------|
   | {post personal} | @ivanfurtado.cdr | Como adaptar pra agency? | Alta/Media/Baixa |
   | {post agency} | @cdrgroup.assessoria | Como adaptar pra personal? | Alta/Media/Baixa |

   **Regras de cross-pollination:**
   - Posts de bastidores pessoais = NAO adaptar pra agency (nao faz sentido)
   - Posts de dados/resultados = funciona nos dois (adaptar linguagem)
   - Posts de opiniao forte = personal only (agency nao provoca)
   - Posts de metodologia = funciona nos dois (personal = "o que eu uso", agency = "nosso metodo")
   - Posts de cases de clientes = agency first, personal pode repostar com perspectiva pessoal

### Step 5: Plano de Rollout e Calendario (@gary-vaynerchuk — 15 min)

1. **Priorizar variacoes por impacto esperado:**

   ```yaml
   priorizacao:
     criterios:
       - potencial_de_performance: 40% # baseado nas alavancas do original
       - esforco_de_producao: 30%      # inversamente proporcional (facil = melhor)
       - diversidade_de_formato: 20%   # formatos variados = melhor
       - timing_relevancia: 10%        # se encaixa no momento atual
   ```

   | Prioridade | Variacao | Top Performer Fonte | Eixo | Perfil | Esforco | Score Estimado |
   |-----------|---------|-------------------|------|--------|---------|---------------|
   | P1 | V{n} | TP#1 | E{n} | Personal | Baixo | Alto |
   | P2 | V{n} | TP#2 | E{n} | Agency | Medio | Alto |
   | P3 | V{n} | TP#1 | E{n} | Ambos | Baixo | Medio-Alto |
   | ... | ... | ... | ... | ... | ... | ... |

2. **Calendario de rollout por modo:**

   **Modo Quick (1-2 semanas):**

   | Semana | Dia | Perfil | Variacao | Formato | Fonte | Status |
   |--------|-----|--------|---------|---------|-------|--------|
   | S1 | Seg | Personal | V1 | Reel | TP#1 | Pendente |
   | S1 | Ter | Agency | V2 | Carrossel | TP#2 | Pendente |
   | S1 | Qua | — | Conteudo original | — | — | — |
   | S1 | Qui | Personal | V3 | Carrossel | TP#1 | Pendente |
   | S1 | Sex | Agency | V4 | Reel | TP#3 | Pendente |
   | S2 | ... | ... | ... | ... | ... | ... |

   **Modo Standard (30 dias):**

   | Semana | Personal (3-4/sem) | Agency (2-3/sem) | Mix |
   |--------|-------------------|-----------------|-----|
   | S1 | V1, V3, V5 | V2, V4 | 60% scaled, 40% original |
   | S2 | V6, V8, V10 | V7, V9 | 50% scaled, 50% original |
   | S3 | V11, V13 | V12, V14 | 40% scaled, 60% original |
   | S4 | V15 | V16 | 30% scaled, 70% original |

   **Modo Aggressive (volume maximo):**

   | Dia | Personal | Agency | Total |
   |-----|---------|--------|-------|
   | Seg | 2 posts + Stories | 1 post + Stories | 3+ |
   | Ter | 1 post + Stories | 2 posts + Stories | 3+ |
   | ... | ... | ... | ... |
   | **Semanal** | **10-12 posts** | **7-10 posts** | **17-22** |

3. **Regras de rollout:**

   | Regra | Descricao |
   |-------|----------|
   | **Intercalacao obrigatoria** | Nunca 3 variacoes seguidas sem conteudo original |
   | **Espacamento de tema** | Variacoes do mesmo post: min 5 dias de distancia |
   | **Perfil alternado** | Se ambos os perfis, alternar (nao 5 seguidos no mesmo) |
   | **Teste A/B natural** | Mesma variacao em formato diferente em cada perfil = teste |
   | **Review semanal** | Apos 7 dias, revisar performance e ajustar semana seguinte |
   | **Kill fast** | Se variacao performou < 50% do original, cancelar similares |

### Step 6: Framework de Tracking e Iteracao (@alex-hormozi — 10 min)

1. **Dashboard de performance das variacoes:**

   | Variacao | Perfil | Formato | SPC | ER% | vs Original | Status |
   |---------|--------|---------|-----|-----|-------------|--------|
   | V1 | Personal | Reel | {n} | {%} | {+/-}% | Publicado |
   | V2 | Agency | Carrossel | {n} | {%} | {+/-}% | Pendente |
   | ... | ... | ... | ... | ... | ... | ... |

2. **Classificacao pos-publicacao:**

   | Resultado | Criterio | Acao |
   |----------|---------|------|
   | **WINNER** | SPC >= 120% do original | Escalar novamente (gerar mais variacoes DESSE) |
   | **SOLID** | SPC entre 80-119% do original | Manter no calendario, nao priorizar escala |
   | **UNDERPERFORMER** | SPC entre 50-79% do original | Analisar o que falhou, nao repetir o eixo |
   | **FLOP** | SPC < 50% do original | Cancelar variacoes similares, registrar anti-padrao |

3. **Loop de escala (Flywheel):**

   ```
   Top Performers → Analise 7 Alavancas → Variacoes 5x5 → Publicar → Medir
        ^                                                                |
        |__________________ WINNERS viram novos Top Performers __________|
   ```

   **Regra do Flywheel:** Winners da Rodada 1 alimentam a Rodada 2. O sistema se auto-melhora.

4. **Relatorio de escala (semanal):**

   ```yaml
   relatorio_escala:
     periodo: "{data inicio} a {data fim}"
     variacoes_publicadas: {numero}
     winners: {numero} ({%} do total)
     solids: {numero} ({%})
     underperformers: {numero} ({%})
     flops: {numero} ({%})
     alcance_total_variacoes: {numero}
     alcance_total_originais: {numero}
     multiplicador_de_alcance: "{variacoes / originais}x"
     melhor_eixo_de_variacao: "{E1-E5}"
     pior_eixo_de_variacao: "{E1-E5}"
     padroes_novos_encontrados:
       - "{padrao}"
     anti_padroes_confirmados:
       - "{anti-padrao}"
     recomendacao_proxima_rodada: |
       {1-2 frases sobre o que priorizar na proxima rodada}
   ```

### Step 7: Entrega do Plano Completo (@alex-hormozi + @gary-vaynerchuk — 10 min)

1. **Compilar entrega final:**

   ```markdown
   ## Plano de Escala de Conteudo — {perfil(s)}
   **Periodo Analisado:** {periodo}
   **Top Performers Analisados:** {numero}
   **Variacoes Geradas:** {numero total}
   **Modo de Rollout:** {quick|standard|aggressive}
   **Estrategistas:** Alex Hormozi (Scaling) + Gary Vaynerchuk (Repurposing)

   ---

   ### Resumo Executivo
   {1 paragrafo: o que foi encontrado, quantas variacoes geradas, impacto esperado}

   ### Top Performers Identificados
   {tabela ranqueada por SPC}

   ### Padroes de Performance
   {sintese das 7 alavancas — o que funciona e o que nao funciona}

   ### Variacoes Geradas
   {tabela com todas as variacoes, eixos, e briefs}

   ### Adaptacao Dual Profile
   {como cada variacao foi adaptada para personal vs agency}

   ### Calendario de Rollout
   {calendario completo por semana}

   ### Framework de Tracking
   {dashboard template para acompanhar performance}

   ### Proximos Passos
   1. {acao imediata — publicar P1 e P2}
   2. {acao semana 1 — review de performance}
   3. {acao semana 2-4 — Rodada 2 com winners}
   ```

2. **Regras de apresentacao:**
   - Findings ordenados por impacto (maior primeiro)
   - Cada variacao DEVE ter brief completo (hook, angulo, CTA)
   - Variacoes devem ser distintas entre si (nao 5 copias com pequenas mudancas)
   - Calendario realista (nao prometer 50 posts em 1 semana se producao e limitada)
   - Sempre separar claramente o que e para personal vs agency
   - Nunca recomendar escalar conteudo que flopou (SPC < media)
   - Linguagem direta — Ivan nao tem paciencia pra enrolacao

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Plano de escala completo | `docs/conteudo/escala-{perfil}-{date}.md` | Plano com ranking, variacoes e calendario |
| Ranking de top performers | Dentro do plano | Posts ranqueados por SPC com analise |
| Analise 7 alavancas | Dentro do plano | Por que cada top performer funcionou |
| Variacoes geradas | Dentro do plano | 5 variacoes por top performer com briefs |
| Adaptacoes dual profile | Dentro do plano | Versao personal e agency de cada variacao |
| Calendario de rollout | Dentro do plano | Agenda de publicacao por semana |
| Dashboard de tracking | Dentro do plano | Template para medir performance pos-publicacao |

## Validation

- [ ] Top performers identificados com Score de Performance Composto (SPC) — nao apenas likes
- [ ] Minimo de top_n posts analisados (default: 5)
- [ ] Analise completa das 7 alavancas para CADA top performer
- [ ] Padroes sintetizados entre todos os top performers (hooks, angulos, emocoes, formatos)
- [ ] Anti-padroes identificados (o que NAO funciona)
- [ ] Minimo de target_variations variacoes por top performer (default: 5)
- [ ] Variacoes usam Matriz de Escala 5x5 (formato, angulo, profundidade, audiencia, contexto)
- [ ] Cada variacao tem brief completo (hook, angulo, CTA, por_que_funciona)
- [ ] Variacoes sao distintas entre si (nao copias com pequenas mudancas)
- [ ] Adaptacao dual profile feita quando profile = "ambos" ou cross_profile = true
- [ ] Tom e linguagem corretos por perfil (personal = informal, agency = consultivo)
- [ ] Cross-pollination analisada (viabilidade de adaptar de um perfil pro outro)
- [ ] Calendario de rollout respeita regras (intercalacao, espacamento, alternancia de perfil)
- [ ] Modo de scaling coerente com capacidade de producao
- [ ] Framework de tracking inclui classificacao pos-publicacao (Winner/Solid/Under/Flop)
- [ ] Loop de escala (Flywheel) documentado para iteracao continua
- [ ] Plano legivel e acionavel — Ivan precisa conseguir executar, nao so ler
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Escalar Conteudo Task v2.0*
