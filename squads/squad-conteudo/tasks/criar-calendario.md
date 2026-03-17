# Task: Criar Calendario Editorial Mensal

**Task ID:** criar-calendario
**Version:** 1.0
**Executor:** @rafael-kiso (primary — estrategia e pilares) + @paulo-cuenca (secondary — narrativa e posicionamento)
**Purpose:** Criar calendario editorial mensal completo com temas semanais, formatos por dia, briefs de conteudo, integracao com datas especiais e campanhas de Meta Ads, otimizado para o algoritmo do Instagram e alinhado com os pilares de conteudo do perfil
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `month` | string | Yes | Mes de referencia (ex: "Abril 2026") |
| `content_pillars` | list | Yes | 3-5 pilares de conteudo definidos (ex: educacional, cases, bastidores) |
| `niche` | string | Yes | Nicho de atuacao |
| `special_dates` | list | No | Datas comemorativas/campanhas do mes (ex: Dia das Maes, Black Friday) |
| `meta_ads_calendar` | object | No | Campanhas de Meta Ads planejadas para o mes (para alinhar conteudo organico) |
| `previous_month_data` | object | No | Metricas do mes anterior (melhores posts, ER medio, formatos que performaram) |
| `posting_frequency` | string | No | Frequencia desejada (default: 5x semana) |
| `stories_frequency` | string | No | Frequencia de stories (default: 5-10/dia) |
| `business_goals` | list | No | Objetivos do mes (lancamento, captacao, vendas, autoridade) |
| `content_series` | list | No | Series ativas (ex: "Terça do Case", "Quinta da Dica") |

## Preconditions

- [ ] Pilares de conteudo definidos (minimo 3, maximo 5)
- [ ] Tipo de perfil definido (personal ou agency)
- [ ] Mes claramente definido com ano
- [ ] Se dados do mes anterior fornecidos, conter: top 5 posts, ER medio, formatos que mais engajaram
- [ ] Se campanhas Meta Ads fornecidas, conter: datas, ofertas, publico-alvo

## Steps

### Step 1: Review do Mes Anterior (@rafael-kiso — 10 min)

1. **Se dados do mes anterior disponiveis:**

   ```yaml
   review_mes_anterior:
     er_medio: "{%}"
     melhor_formato: "{Reel|Carrossel|Feed}"
     melhor_pilar: "{pilar que mais engajou}"
     melhor_dia: "{dia da semana}"
     melhor_horario: "{horario}"
     top_3_posts:
       - tipo: "{formato}"
         tema: "{tema}"
         er: "{%}"
         por_que_funcionou: "{analise}"
       - ...
     bottom_3_posts:
       - tipo: "{formato}"
         tema: "{tema}"
         er: "{%}"
         por_que_nao_funcionou: "{analise}"
       - ...
     aprendizados:
       - "{aprendizado 1}"
       - "{aprendizado 2}"
       - "{aprendizado 3}"
   ```

2. **Se dados NAO disponiveis:**
   - Usar benchmarks do nicho como referencia
   - Recomendar que o mes seguinte use dados deste mes como baseline
   - Aplicar regras gerais: Reels > Carrosséis > Feed estatico para alcance

3. **Extrair insights acionaveis:**

   | Insight | Acao no Calendario |
   |---------|-------------------|
   | Reels de X tema performam 2x melhor | Priorizar esse tema em Reels |
   | Carrosséis educacionais tem mais saves | Manter 2+ carrosséis educacionais/semana |
   | Postagens as 19h tem mais alcance | Definir horario padrao 19h |
   | {insight} | {acao} |

### Step 2: Definir Tema Mensal & Temas Semanais (@paulo-cuenca — 10 min)

1. **Tema mensal (narrativa macro):**

   ```yaml
   tema_mensal:
     titulo: "{tema central do mes}"
     narrativa: "{arco narrativo — comecar com X, desenvolver Y, fechar com Z}"
     conexao_com_objetivo: "{como esse tema serve o objetivo do mes}"
     hashtag_mensal: "#{hashtag}" # opcional, para rastreabilidade
   ```

   **Exemplos por objetivo:**
   - **Lancamento:** "Bastidores da Construcao" → revelar processo → gerar expectativa → lancar
   - **Autoridade:** "Mitos do {nicho}" → desconstruir crenças → mostrar expertise → CTA consultoria
   - **Vendas:** "Resultados Reais" → cases → prova social → oferta limitada
   - **Captacao:** "Semana do {tema gratuito}" → valor → lead magnet → nurture

2. **Temas semanais (4-5 semanas):**

   | Semana | Tema | Objetivo | Formato Foco |
   |--------|------|----------|-------------|
   | Semana 1 | "{tema}" | Awareness / Introduzir narrativa | Reels de gancho |
   | Semana 2 | "{tema}" | Educacao / Aprofundar | Carrosséis didaticos |
   | Semana 3 | "{tema}" | Prova social / Validar | Cases + depoimentos |
   | Semana 4 | "{tema}" | Conversao / Colher | CTAs diretos + oferta |
   | Semana 5* | "{tema}" | Recapitular / Teaser proximo mes | Recap + antecipacao |

   *Se o mes tiver 5 semanas

3. **Integrar datas especiais:**

   | Data | Evento | Relevante pro Nicho? | Tipo de Conteudo | Formato |
   |------|--------|---------------------|-----------------|---------|
   | {data} | {evento} | Sim/Nao/Adaptar | {tipo} | {formato} |
   | ... | ... | ... | ... | ... |

### Step 3: Montar Grid de Formatos por Dia (@rafael-kiso — 15 min)

1. **Definir o mix semanal de formatos:**

   | Dia | Formato | Pilar | Tipo de Conteudo | Stories? |
   |-----|---------|-------|-----------------|---------|
   | Segunda | Reel | Educacional | Dica rapida / Tendencia | 5-8 stories |
   | Terca | Carrossel | Prova Social | Case / Depoimento / Antes-depois | 3-5 stories |
   | Quarta | Reel | Entretenimento | Trend / Meme do nicho / Relatable | 5-8 stories |
   | Quinta | Carrossel | Educacional | Tutorial / How-to / Lista | 5-8 stories |
   | Sexta | Reel | Inspiracional | Storytelling / Bastidores / Motivacao | 3-5 stories |
   | Sabado | Feed/Reel | Comunidade/Vendas | Enquete / UGC / Oferta | 3-5 stories |
   | Domingo | — | — | Descanso (ou stories leves) | 1-3 stories |

   **Regras de distribuicao:**
   - Minimo 3 Reels/semana (algoritmo prioriza video)
   - Minimo 2 Carrosséis/semana (alto save rate = alcance futuro)
   - Maximo 1 post de vendas diretas a cada 5 posts (regra 80/20)
   - Stories TODOS os dias (manter presenca no topo do feed)
   - Nunca 2 dias seguidos do mesmo pilar

2. **Ajustar por tipo de perfil:**

   **Personal brand:**
   - Mais conteudo de bastidores e storytelling
   - Rosto do criador em 80%+ dos Reels
   - Stories mais pessoais (dia a dia, opinioes, perguntas)

   **Agency/Empresa:**
   - Mais cases e resultados de clientes
   - Conteudo institucional 1x/semana
   - Stories com equipe, bastidores, cultura

### Step 4: Preencher Calendario Dia a Dia (@rafael-kiso + @paulo-cuenca — 20 min)

1. **Para CADA dia com postagem, criar brief:**

   ```yaml
   dia:
     data: "DD/MM/AAAA"
     dia_semana: "{dia}"
     formato: "Reel|Carrossel|Feed|Live"
     pilar: "{pilar de conteudo}"
     tema_semanal: "{tema da semana}"
     titulo_ideia: "{titulo ou ideia central do post}"
     hook: "{gancho dos primeiros 3 segundos (Reel) ou primeira linha (Carrossel)}"
     angulo: "{perspectiva ou abordagem}"
     cta: "{chamada para acao}"
     tipo_cta: "engajamento|salvamento|compartilhamento|link|venda"
     referencia: "{post de referencia se houver}"
     hashtags: ["{tag1}", "{tag2}", "{tag3}"]
     horario_sugerido: "{HH:MM}"
     notas: "{observacoes adicionais}"
   ```

2. **Carregar template:** `squads/squad-conteudo/templates/calendario-editorial-tmpl.md`

3. **Preencher tabela mensal completa:**

   | Data | Dia | Formato | Pilar | Ideia/Titulo | Hook | CTA | Horario |
   |------|-----|---------|-------|-------------|------|-----|---------|
   | 01/{mes} | {dia} | {formato} | {pilar} | {titulo} | {hook} | {cta} | {hora} |
   | 02/{mes} | {dia} | {formato} | {pilar} | {titulo} | {hook} | {cta} | {hora} |
   | ... | ... | ... | ... | ... | ... | ... | ... |
   | {ultimo}/{mes} | {dia} | {formato} | {pilar} | {titulo} | {hook} | {cta} | {hora} |

### Step 5: Planejar Stories do Mes (@paulo-cuenca — 10 min)

1. **Rotina diaria de Stories:**

   | Momento | Tipo de Story | Objetivo | Frequencia |
   |---------|-------------|----------|-----------|
   | Manha (8-10h) | Rotina / Bom dia | Aparecer no topo do feed | Diario |
   | Meio-dia (12-13h) | Conteudo / Enquete | Engajamento e interacao | 3-4x semana |
   | Tarde (15-17h) | Bastidores / Trabalho | Mostrar processo / humanizar | 3-4x semana |
   | Noite (19-21h) | Reflexao / CTA | Aprofundar + direcionar | 4-5x semana |

2. **Stories especiais do mes:**

   | Semana | Sequencia Especial | Tipo | Qtd Stories |
   |--------|-------------------|------|------------|
   | Semana 1 | {tema da sequencia} | {educativa|venda|storytelling} | {5-15} |
   | Semana 2 | {tema} | {tipo} | {qtd} |
   | Semana 3 | {tema} | {tipo} | {qtd} |
   | Semana 4 | {tema} | {tipo} | {qtd} |

3. **Ferramentas de engajamento nos Stories:**

   | Ferramenta | Frequencia Minima | Objetivo |
   |-----------|-------------------|----------|
   | Enquete (2 opcoes) | 3x/semana | Engajamento rapido + dados |
   | Caixinha de perguntas | 1x/semana | Conteudo sob demanda + conexao |
   | Quiz | 1x/semana | Educar + gamificar |
   | Slider de emoji | 2x/semana | Reacao emocional |
   | Contagem regressiva | Conforme lancamentos | Gerar expectativa |
   | Link/Sticker | 2-3x/semana | Direcionar trafego |

### Step 6: Integrar com Meta Ads (se aplicavel) (@rafael-kiso — 5 min)

1. **Se campanhas de Meta Ads planejadas:**

   | Periodo | Campanha Ads | Conteudo Organico Alinhado | Sinergia |
   |---------|-------------|--------------------------|---------|
   | {datas} | {nome da campanha} | {conteudo que reforça a mensagem} | {como se complementam} |
   | ... | ... | ... | ... |

   **Regras de integracao organico + pago:**
   - Conteudo organico deve ANTECEDER a campanha paga (aquecer audiencia)
   - Posts organicos reforçam a mensagem da campanha (sem parecer propaganda)
   - Stories durante campanha devem ter CTA alinhado
   - Conteudo de prova social no organico valida promessa do anuncio

2. **Se NAO ha campanhas de Ads:**
   - Definir momentos do mes para CTAs de conversao organica
   - Planejar sequencias de Stories de venda (1-2x no mes)

### Step 7: Definir Metas e KPIs do Mes (@rafael-kiso — 5 min)

1. **Metas do calendario:**

   | KPI | Meta do Mes | Baseline (mes anterior) | Como Medir |
   |-----|-----------|------------------------|-----------|
   | Posts publicados | {meta} | {baseline} | Contagem no feed |
   | Engagement Rate medio | {%} | {%} | (Likes+Comments)/Followers |
   | Alcance total | {meta} | {baseline} | Instagram Insights |
   | Novos seguidores | {meta} | {baseline} | Diferença inicio-fim |
   | Saves totais | {meta} | {baseline} | Instagram Insights |
   | DMs recebidas | {meta} | {baseline} | Contagem |
   | Cliques no link | {meta} | {baseline} | Instagram/Linktree |

2. **Checkpoints semanais:**

   | Semana | O que Avaliar | Ajuste se Necessario |
   |--------|-------------|---------------------|
   | Semana 1 | ER dos 5 primeiros posts | Mudar formato/horario se ER < meta |
   | Semana 2 | Crescimento de seguidores | Intensificar Reels se crescimento lento |
   | Semana 3 | Saves e shares | Ajustar conteudo se saves baixos |
   | Semana 4 | Conversoes (DMs, cliques) | Reforcar CTAs se conversao baixa |

### Step 8: Revisao Final e Entrega (@rafael-kiso + @paulo-cuenca — 5 min)

1. **Checklist de validacao do calendario:**
   - [ ] Todos os dias do mes preenchidos (incluindo dias sem postagem marcados como "OFF")
   - [ ] Mix de formatos respeita: min 3 Reels + 2 Carrosséis por semana
   - [ ] Todos os pilares representados proporcionalmente
   - [ ] Maximo 1 post de venda a cada 5 posts (regra 80/20)
   - [ ] Nunca 2 dias seguidos do mesmo pilar
   - [ ] Datas especiais integradas
   - [ ] Campanhas de Ads alinhadas (se aplicavel)
   - [ ] Stories planejados com ferramentas de engajamento
   - [ ] Hooks escritos para cada post
   - [ ] CTAs definidos para cada post
   - [ ] Metas e KPIs definidos
   - [ ] Calendario legivel e acionavel (pessoa consegue executar sozinha)

2. **Carregar checklist:** `squads/squad-conteudo/checklists/calendario-checklist.md`

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Calendario editorial | `docs/conteudo/calendario-{mes}-{ano}-{handle}.md` | Calendario completo do mes |
| Briefs diarios | Dentro do calendario | Brief por dia com formato, pilar, hook, CTA |
| Plano de stories | Dentro do calendario | Rotina diaria + sequencias especiais |
| Metas do mes | Dentro do calendario | KPIs e checkpoints semanais |
| Integracao Ads | Dentro do calendario | Alinhamento organico + pago |

## Validation

- [ ] Todos os dias do mes cobertos (posts + dias OFF marcados)
- [ ] Tema mensal definido com narrativa clara
- [ ] Temas semanais definidos (4-5 semanas)
- [ ] Mix de formatos correto (3+ Reels, 2+ Carrosséis, max 1 venda a cada 5)
- [ ] Todos os pilares representados proporcionalmente
- [ ] Brief completo por dia (formato, pilar, ideia, hook, CTA, horario)
- [ ] Datas especiais integradas com conteudo relevante
- [ ] Plano de stories com rotina diaria e ferramentas de engajamento
- [ ] Campanhas de Ads alinhadas (se aplicavel)
- [ ] Metas e KPIs definidos com checkpoints semanais
- [ ] Review do mes anterior incorporado (se dados disponiveis)
- [ ] Calendario segue regra de nunca 2 pilares iguais consecutivos
- [ ] Checklist de qualidade do calendario preenchido
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Criar Calendario Editorial Task v1.0*
