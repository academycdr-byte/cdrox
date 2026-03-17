# Task: Audit de Conteudo Instagram

**Task ID:** audit-conteudo
**Version:** 2.0
**Executor:** @rafael-kiso (primary — diagnostico estrategico e analise de conteudo) com @hyeser-souza (support — metricas de crescimento e algoritmo)
**Purpose:** Realizar auditoria completa do conteudo publicado nos perfis @ivanfurtado.cdr e/ou @cdrgroup.assessoria nos ultimos 30 posts, categorizando por tipo/pilar/formato, analisando performance de cada post, identificando padroes de sucesso e fracasso, e gerando recomendacoes acionaveis — com auditorias separadas por perfil e insights cross-profile quando ambos sao analisados
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile` | enum | Yes | ivanfurtado.cdr, cdrgroup.assessoria, ambos |
| `posts_count` | number | No | Numero de posts a auditar (default: 30, max: 90) |
| `posts_data` | object | No | Dados dos posts (se disponivel via scraper ou insights da conta) |
| `include_stories` | boolean | No | Incluir analise de Stories (default: false — requer dados manuais) |
| `include_reels_metrics` | boolean | No | Incluir metricas especificas de Reels: retencao, replays (default: true) |
| `competitor_handles` | list | No | 3-5 concorrentes para benchmark contextual |
| `business_goals` | list | No | Objetivos de negocio atuais (vendas, leads, autoridade, comunidade) |
| `previous_audit` | string | No | Path de auditoria anterior para comparacao de evolucao |
| `niche` | string | No | Nicho de atuacao (default: ecommerce/marketing digital) |

## Preconditions

- [ ] Pelo menos 1 perfil definido (personal, agency ou ambos)
- [ ] Perfil tem posts suficientes para analise (minimo 15, ideal 30+)
- [ ] Se scraper disponivel, dados coletados com: tipo de post, data, likes, comentarios, shares, saves, alcance
- [ ] Se dados manuais, preparar planilha com metricas basicas (likes, comentarios como minimo)
- [ ] Se competitor_handles fornecidos, validar que sao publicos e do mesmo nicho
- [ ] Se previous_audit fornecido, validar que o arquivo existe e segue formato padrao
- [ ] Se profile = "ambos", estar ciente que a auditoria gera 2 relatorios individuais + 1 secao cross-profile

## Steps

### Step 1: Coleta e Estruturacao dos Dados (@rafael-kiso — 15 min)

1. **Coletar dados dos posts:**

   **Se scraper disponivel:**
   ```bash
   node squads/cdr-design/scripts/scrape-instagram.mjs --profile {handle} --limit {posts_count} --download
   ```
   Dados salvos em: `data/instagram-research/{handle}-feed.json`

   **Se dados manuais, montar tabela completa:**

   | # | Data | Hora | Formato | Tema/Assunto | Pilar | Hook (1a linha) | Likes | Comments | Shares | Saves | Alcance | Impressoes |
   |---|------|------|---------|-------------|-------|-----------------|-------|----------|--------|-------|---------|------------|
   | 1 | | | Reel/Carrossel/Feed/Stories | | | | | | | | | |
   | ... | | | | | | | | | | | | |
   | 30 | | | | | | | | | | | | |

2. **Calcular metricas derivadas para cada post:**

   ```yaml
   metricas_por_post:
     post_N:
       engagement_rate: "{(likes + comments + saves + shares) / alcance * 100}%"
       save_rate: "{saves / alcance * 100}%"
       share_rate: "{shares / alcance * 100}%"
       comment_rate: "{comments / alcance * 100}%"
       virality_index: "{shares / (likes + comments) * 100}%"
       value_index: "{saves / (likes + comments) * 100}%"
       interaction_depth: "{(comments + saves + shares) / likes * 100}%"
   ```

   **Explicacao das metricas derivadas:**
   - **Save Rate:** Indica conteudo de alto valor (pessoa quer rever)
   - **Share Rate:** Indica conteudo validado socialmente (pessoa empresta nome)
   - **Virality Index:** Proporcao de compartilhamentos vs engajamento total — alto = viral
   - **Value Index:** Proporcao de saves vs engajamento total — alto = conteudo de referencia
   - **Interaction Depth:** Quao profundo e o engajamento (comments+saves+shares > likes = profundo)

3. **Calcular metricas agregadas do perfil:**

   ```yaml
   metricas_agregadas:
     total_posts_analisados: {numero}
     periodo: "{data mais antiga} a {data mais recente}"
     media_likes: {numero}
     media_comments: {numero}
     media_saves: {numero}
     media_shares: {numero}
     media_alcance: {numero}
     engagement_rate_medio: "{%}"
     save_rate_medio: "{%}"
     share_rate_medio: "{%}"
     value_index_medio: "{%}"
     virality_index_medio: "{%}"
     interaction_depth_medio: "{%}"
     melhor_dia_semana: "{dia}"
     melhor_horario: "{hora}"
     posting_frequency: "{posts por semana}"
     tendencia_geral: "crescente|estavel|decrescente" # comparar primeira e segunda metade do periodo
   ```

4. **Se profile = "ambos", coletar dados de AMBOS os perfis separadamente:**

   Repetir steps 1-3 para cada perfil. Os dados ficam em:
   - `data/instagram-research/ivanfurtado.cdr-feed.json`
   - `data/instagram-research/cdrgroup.assessoria-feed.json`

### Step 2: Categorizacao por Formato (@rafael-kiso — 10 min)

1. **Distribuicao por formato:**

   | Formato | Quantidade | % do Mix | ER Medio | Save Rate | Share Rate | Alcance Medio | Benchmark Ideal |
   |---------|-----------|----------|---------|-----------|------------|--------------|-----------------|
   | **Reels** | {n} | {%} | {%} | {%} | {%} | {n} | 50-60% |
   | **Carrosséis** | {n} | {%} | {%} | {%} | {%} | {n} | 25-30% |
   | **Feed (imagem unica)** | {n} | {%} | {%} | {%} | {%} | {n} | 10-15% |
   | **Stories** | {n/dia} | — | — | — | — | — | 5-10/dia |
   | **Lives** | {n/mes} | — | — | — | — | — | 1-2/mes |

2. **Analise de performance por formato:**

   ```yaml
   performance_por_formato:
     melhor_formato_er: "{formato}" # maior engagement rate medio
     melhor_formato_alcance: "{formato}" # maior alcance medio
     melhor_formato_saves: "{formato}" # maior save rate
     melhor_formato_shares: "{formato}" # maior share rate
     formato_mais_consistente: "{formato}" # menor variancia de performance
     formato_menos_eficiente: "{formato}" # pior relacao esforco vs resultado
     formato_subutilizado: "{formato}" # potencial nao explorado
   ```

3. **Gaps de formato:**

   | Gap | Status | Severidade | Recomendacao |
   |-----|--------|-----------|-------------|
   | Reels < 40% do mix | OK/GAP | HIGH | Aumentar para 50-60% — Reels tem 3-5x mais alcance |
   | Carrosseis < 15% | OK/GAP | MEDIUM | Aumentar para 25-30% — melhor save rate |
   | 0 Lives no periodo | OK/GAP | LOW | Testar 1-2 lives/mes — conexao profunda |
   | Stories < 3/dia | OK/GAP | MEDIUM | Aumentar para 5-8/dia — presenca no topo do feed |
   | Feed estatico > 30% | OK/GAP | HIGH | Reduzir, converter em carrossel ou reel |

4. **Metricas especificas de Reels (se include_reels_metrics = true):**

   | Metrica Reel | Media | Benchmark | Status |
   |-------------|-------|-----------|--------|
   | Retencao 3s | {%} | > 70% | OK/BAIXA |
   | Retencao ate o final | {%} | > 40% | OK/BAIXA |
   | Replays | {n} | — | |
   | Views/Followers ratio | {x} | > 1x = bom, > 3x = viral | |
   | Audio original vs trending | {%} cada | — | |

### Step 3: Categorizacao por Pilar de Conteudo (@rafael-kiso — 15 min)

1. **Classificar CADA post em pilar:**

   | Pilar | Descricao | Quantidade | % do Mix | ER Medio | Save Rate | Benchmark |
   |-------|----------|-----------|----------|---------|-----------|-----------|
   | **Educacional** | Dicas, tutoriais, how-to, analises | {n} | {%} | {%} | {%} | 30-35% |
   | **Inspiracional** | Motivacao, storytelling, jornada | {n} | {%} | {%} | {%} | 10-15% |
   | **Entretenimento** | Trends, humor, memes do nicho, relatable | {n} | {%} | {%} | {%} | 15-20% |
   | **Vendas/Promocional** | Oferta, produto, servico, CTA direto | {n} | {%} | {%} | {%} | 10-15% |
   | **Prova Social** | Cases, depoimentos, resultados, antes/depois | {n} | {%} | {%} | {%} | 15-20% |
   | **Comunidade** | Perguntas, enquetes, interacao, UGC | {n} | {%} | {%} | {%} | 5-10% |
   | **Autoridade** | Opiniao forte, framework proprio, visao de mercado | {n} | {%} | {%} | {%} | 10-15% |

   **Benchmarks diferenciados por tipo de perfil:**

   | Pilar | @ivanfurtado.cdr (Personal) | @cdrgroup.assessoria (Agency) |
   |-------|----------------------------|-------------------------------|
   | Educacional | 30-40% | 25-35% |
   | Inspiracional | 15-20% | 5-10% |
   | Entretenimento | 15-20% | 10-15% |
   | Vendas | 10-15% | 15-25% |
   | Prova Social | 10-15% | 20-25% |
   | Comunidade | 5-10% | 5-10% |
   | Autoridade | 10-15% | 10-15% |

2. **Analise de desbalanco:**

   ```yaml
   desbalanco:
     pilares_em_excesso: # > benchmark + 10%
       - pilar: "{pilar}"
         atual: "{%}"
         ideal: "{%}"
         impacto: "{o que acontece com excesso — ex: cansa a audiencia, parece televendas}"
     pilares_em_falta: # < benchmark - 10%
       - pilar: "{pilar}"
         atual: "{%}"
         ideal: "{%}"
         impacto: "{o que acontece com falta — ex: sem prova social, autoridade fica vazia}"
     pilar_mais_performatico: "{pilar}" # maior ER medio
     pilar_menos_performatico: "{pilar}" # menor ER medio
     correlacao_pilar_formato:
       melhor: "{pilar} + {formato} = ER {%} (melhor combinacao)"
       pior: "{pilar} + {formato} = ER {%} (pior combinacao)"
       surpresa: "{combinacao inesperada que funcionou}"
   ```

3. **Tabela cruzada — Pilar x Formato (heatmap de performance):**

   | Pilar \ Formato | Reel | Carrossel | Feed | Stories |
   |----------------|------|----------|------|---------|
   | Educacional | ER:{%} | ER:{%} | ER:{%} | — |
   | Inspiracional | ER:{%} | ER:{%} | ER:{%} | — |
   | Entretenimento | ER:{%} | ER:{%} | ER:{%} | — |
   | Vendas | ER:{%} | ER:{%} | ER:{%} | — |
   | Prova Social | ER:{%} | ER:{%} | ER:{%} | — |
   | Comunidade | ER:{%} | ER:{%} | ER:{%} | — |
   | Autoridade | ER:{%} | ER:{%} | ER:{%} | — |

   **Insight:** As celulas com maior ER sao as combinacoes que devem ser priorizadas.

### Step 4: Analise de Performance Detalhada (@hyeser-souza — 20 min)

1. **Top 10 Posts (maior performance):**

   | Rank | Data | Formato | Pilar | Tema | Likes | Comments | Saves | Shares | ER% | Hook Usado |
   |------|------|---------|-------|------|-------|----------|-------|--------|-----|-----------|
   | #1 | | | | | | | | | | |
   | #2 | | | | | | | | | | |
   | ... | | | | | | | | | | |
   | #10 | | | | | | | | | | |

   **Analise dos padroes dos Top 10:**

   ```yaml
   padroes_top_10:
     formatos_dominantes: ["{formato 1} ({n}x)", "{formato 2} ({n}x)"]
     pilares_dominantes: ["{pilar 1} ({n}x)", "{pilar 2} ({n}x)"]
     profundidade_dominante: "{surface|medium|deep}"
     temas_recorrentes:
       - "{tema 1 — ex: erros comuns}"
       - "{tema 2 — ex: resultados concretos}"
       - "{tema 3 — ex: bastidores}"
     hooks_que_funcionaram:
       - tipo: "H{n}"
         exemplo: "{texto do hook}"
         posts_usando: {n}
       - tipo: "H{n}"
         exemplo: "{texto}"
         posts_usando: {n}
     horarios_dos_top:
       dia: "{dia mais frequente}"
       hora: "{hora mais frequente}"
     emocoes_dominantes:
       - "{emocao 1 — ex: curiosidade}"
       - "{emocao 2 — ex: identificacao}"
     tamanho_caption: "{curta|media|longa — qual domina no top 10}"
     ctas_eficazes:
       - tipo: "{engajamento|salvar|compartilhar|link|venda|dm}"
         exemplo: "{texto do CTA}"
     insight_principal: "{1 frase: o que os top 10 tem em comum}"
   ```

2. **Bottom 10 Posts (menor performance):**

   | Rank | Data | Formato | Pilar | Tema | Likes | Comments | Saves | Shares | ER% | Hook Usado |
   |------|------|---------|-------|------|-------|----------|-------|--------|-----|-----------|
   | #30 | | | | | | | | | | |
   | #29 | | | | | | | | | | |
   | ... | | | | | | | | | | |
   | #21 | | | | | | | | | | |

   **Analise dos anti-padroes dos Bottom 10:**

   ```yaml
   anti_padroes_bottom_10:
     formatos_problematicos: ["{formato} ({n}x)"]
     pilares_fracos: ["{pilar} ({n}x)"]
     problemas_recorrentes:
       - "{problema 1 — ex: hook fraco, nao prende nos primeiros 3s}"
       - "{problema 2 — ex: conteudo generico, sem opiniao ou dado concreto}"
       - "{problema 3 — ex: CTA ausente ou generico demais}"
       - "{problema 4 — ex: formato errado pro tipo de conteudo}"
     erros_de_formato:
       - "{erro — ex: texto longo em imagem estatica (deveria ser carrossel)}"
     erros_de_timing:
       - "{erro — ex: postado domingo 23h (audiencia dormindo)}"
     horarios_dos_bottom:
       dia: "{dia mais frequente}"
       hora: "{hora mais frequente}"
     insight_principal: "{1 frase: o que os bottom 10 tem em comum}"
   ```

3. **Analise de tendencia temporal:**

   | Semana | Posts | ER Medio | Alcance Medio | Saves | Tendencia |
   |--------|------|---------|--------------|-------|----------|
   | S1 (mais antiga) | {n} | {%} | {n} | {n} | — |
   | S2 | {n} | {%} | {n} | {n} | {subindo/descendo/estavel} |
   | S3 | {n} | {%} | {n} | {n} | |
   | S4 (mais recente) | {n} | {%} | {n} | {n} | |

   ```yaml
   tendencia_geral:
     engajamento: "crescente|estavel|decrescente"
     alcance: "crescente|estavel|decrescente"
     saves: "crescente|estavel|decrescente"
     frequencia: "crescente|estavel|decrescente"
     diagnostico: |
       {2-3 frases: como o perfil esta evoluindo e por que}
     alerta: "{se decrescente: o que pode estar causando a queda}"
   ```

4. **Analise de hooks utilizados:**

   | Formula Hook | Vezes Usada | ER Medio | Save Rate | Melhor Exemplo | Funciona? |
   |-------------|-----------|---------|-----------|----------------|-----------|
   | H1: Numero + Resultado | {n} | {%} | {%} | "{exemplo}" | SIM/NAO/AS VEZES |
   | H2: Pergunta provocativa | {n} | {%} | {%} | "{exemplo}" | |
   | H3: Declaracao controversa | {n} | {%} | {%} | "{exemplo}" | |
   | H4: Historia pessoal | {n} | {%} | {%} | "{exemplo}" | |
   | H5: Resultado + Tempo | {n} | {%} | {%} | "{exemplo}" | |
   | H6: Medo/Problema | {n} | {%} | {%} | "{exemplo}" | |
   | H7: Isso vs Aquilo | {n} | {%} | {%} | "{exemplo}" | |
   | H8: Segredo/Revelacao | {n} | {%} | {%} | "{exemplo}" | |
   | H9: Lista rapida | {n} | {%} | {%} | "{exemplo}" | |
   | H10: Prova social | {n} | {%} | {%} | "{exemplo}" | |
   | H11: Comando direto | {n} | {%} | {%} | "{exemplo}" | |
   | H12: Antes/Depois | {n} | {%} | {%} | "{exemplo}" | |
   | Sem hook claro | {n} | {%} | {%} | "{exemplo}" | NAO |
   | Outro (nao catalogado) | {n} | {%} | {%} | "{exemplo}" | |

   **Ranking de hooks por eficacia:**

   | Rank | Hook | ER Medio | Recomendacao |
   |------|------|---------|-------------|
   | #1 | H{n} | {%} | Usar mais — {n}x por semana |
   | #2 | H{n} | {%} | Manter frequencia atual |
   | ... | ... | ... | ... |
   | Ultimo | H{n}/{Sem hook} | {%} | Evitar ou reformular |

### Step 5: Analise de Horarios e Frequencia (@hyeser-souza — 10 min)

1. **Heatmap de performance por dia e horario:**

   | Horario | Seg | Ter | Qua | Qui | Sex | Sab | Dom |
   |---------|-----|-----|-----|-----|-----|-----|-----|
   | 06-09h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |
   | 09-12h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |
   | 12-15h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |
   | 15-18h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |
   | 18-21h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |
   | 21-00h | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} | {ER} |

   **Legenda:** ER acima da media = BOM (verde), abaixo = RUIM (vermelho), sem dados = VAZIO (cinza)

2. **Analise de frequencia:**

   ```yaml
   frequencia:
     posts_por_semana_media: {numero}
     semana_com_mais_posts: "{semana} ({n} posts)"
     semana_com_menos_posts: "{semana} ({n} posts)"
     maior_gap_sem_postar: "{n} dias ({datas})"
     consistencia_score: "{1-10}"

     impacto_frequencia:
       semanas_frequentes_er: "{ER quando posta 5+/semana}"
       semanas_pouco_frequentes_er: "{ER quando posta 2-3/semana}"
       correlacao: "positiva|negativa|neutra"
       nota: "{conclusao — ex: postar mais NAO melhora ER individual, mas melhora alcance total acumulado}"

     impacto_gaps:
       er_antes_gap: "{ER medio nos 5 posts antes do gap}"
       er_depois_gap: "{ER medio nos 5 posts depois do gap}"
       impacto_gap: "positivo|negativo|neutro"
       nota: "{ex: gaps > 3 dias causam queda de 15% no alcance do post seguinte}"
   ```

3. **Recomendacao de horario/frequencia:**

   ```yaml
   recomendacao:
     melhor_slot_1: "{dia} as {hora} — ER medio: {%}"
     melhor_slot_2: "{dia} as {hora} — ER medio: {%}"
     melhor_slot_3: "{dia} as {hora} — ER medio: {%}"
     pior_slot: "{dia} as {hora} — ER medio: {%}"
     frequencia_ideal: "{n} posts/semana"
     distribuicao_ideal:
       seg: "{formato + pilar}"
       ter: "{formato + pilar}"
       qua: "{formato + pilar}"
       qui: "{formato + pilar}"
       sex: "{formato + pilar}"
       sab: "{formato + pilar ou descanso}"
       dom: "{formato + pilar ou descanso}"
   ```

### Step 6: Analise Cross-Profile (se profile = "ambos") (@rafael-kiso — 15 min)

**REGRA: Este step so executa quando profile = "ambos". Gera secao extra no relatorio.**

1. **Comparacao lado a lado:**

   | Metrica | @ivanfurtado.cdr | @cdrgroup.assessoria | Delta | Quem Performa Melhor |
   |---------|-----------------|---------------------|-------|---------------------|
   | Engagement Rate | {%} | {%} | {diff} | {perfil} |
   | Save Rate | {%} | {%} | {diff} | {perfil} |
   | Share Rate | {%} | {%} | {diff} | {perfil} |
   | Value Index | {%} | {%} | {diff} | {perfil} |
   | Virality Index | {%} | {%} | {diff} | {perfil} |
   | Alcance medio | {n} | {n} | {diff} | {perfil} |
   | Posts/semana | {n} | {n} | {diff} | — |
   | % Reels | {%} | {%} | {diff} | — |
   | Pilar dominante | {pilar} | {pilar} | — | — |
   | Pilar mais fraco | {pilar} | {pilar} | — | — |
   | Hook mais eficaz | H{n} | H{n} | — | — |
   | Melhor horario | {hora} | {hora} | — | — |
   | Consistencia (1-10) | {score} | {score} | — | {perfil} |

2. **Insights cross-profile:**

   ```yaml
   cross_profile_insights:
     conteudo_que_funciona_nos_dois:
       - tema: "{tema/formato que performa bem em ambos}"
         er_personal: "{%}"
         er_agency: "{%}"
         nota: "{por que funciona nos dois}"

     conteudo_exclusivo_personal:
       - tema: "{tema que so funciona no personal — ex: bastidores pessoais}"
         motivo: "{por que nao funciona na agency}"

     conteudo_exclusivo_agency:
       - tema: "{tema que so funciona na agency — ex: cases detalhados de clientes}"
         motivo: "{por que nao funciona no personal}"

     oportunidades_de_cross_posting:
       - de: "@ivanfurtado.cdr"
         para: "@cdrgroup.assessoria"
         conteudo: "{o que adaptar}"
         adaptacao: "{como adaptar — tom, linguagem, CTA}"
         viabilidade: "alta|media|baixa"
       - de: "@cdrgroup.assessoria"
         para: "@ivanfurtado.cdr"
         conteudo: "{o que adaptar}"
         adaptacao: "{como adaptar}"
         viabilidade: "alta|media|baixa"

     sinergia:
       funciona: "{como os perfis se complementam — ex: personal gera awareness, agency converte}"
       conflito: "{onde os perfis competem ou se canibalizam — ex: mesmo publico, mesmo horario}"
       recomendacao: "{como otimizar a sinergia — ex: personal posta antes, agency depois com CTA diferente}"

     calendario_integrado:
       seg: "Personal: {conteudo} | Agency: {conteudo}"
       ter: "Personal: {conteudo} | Agency: {conteudo}"
       qua: "Personal: {conteudo} | Agency: {conteudo ou OFF}"
       qui: "Personal: {conteudo ou OFF} | Agency: {conteudo}"
       sex: "Personal: {conteudo} | Agency: {conteudo}"
       sab: "Personal: {conteudo} | Agency: OFF"
       dom: "Personal: {conteudo ou OFF} | Agency: OFF"
   ```

3. **Regras de cross-profile:**

   | Regra | Descricao | Exemplo |
   |-------|----------|---------|
   | **Nunca copiar igual** | Mesmo conteudo DEVE ter hook, tom e CTA diferentes | Personal: "Eu descobri que..." / Agency: "Nosso time comprovou que..." |
   | **Espacar no tempo** | Se adaptar conteudo, publicar com 3-5 dias de diferenca | Personal segunda, Agency quinta (mesmo tema) |
   | **Respeitar identidade** | Personal = opiniao pessoal, Agency = dados e metodo | Nunca agency com "eu acho", nunca personal com "nossa metodologia" |
   | **Compartilhar, nao duplicar** | Personal pode mencionar agency e vice-versa (sinergia, nao copia) | "Esse resultado e do time da @cdrgroup.assessoria" |
   | **Horarios diferentes** | Nao postar nos dois perfis no mesmo horario | Personal 10h, Agency 14h |

### Step 7: Identificar Padroes e Gerar Recomendacoes (@rafael-kiso + @hyeser-souza — 15 min)

1. **Padroes de Sucesso (o que FUNCIONA):**

   | # | Padrao | Evidencia | Score de Confianca | Aplicavel a |
   |---|--------|----------|-------------------|------------|
   | 1 | "{padrao — ex: carrosseis educacionais tem 2x mais saves}" | {n} posts confirmam | Alto/Medio | Personal/Agency/Ambos |
   | 2 | "{padrao}" | {n} posts | | |
   | 3 | "{padrao}" | {n} posts | | |
   | 4 | "{padrao}" | {n} posts | | |
   | 5 | "{padrao}" | {n} posts | | |

2. **Anti-Padroes (o que NAO funciona):**

   | # | Anti-Padrao | Evidencia | Score de Confianca | Aplicavel a |
   |---|-----------|----------|-------------------|------------|
   | 1 | "{anti-padrao — ex: feed estatico com texto longo = menor ER do perfil}" | {n} posts confirmam | Alto/Medio | Personal/Agency/Ambos |
   | 2 | "{anti-padrao}" | {n} posts | | |
   | 3 | "{anti-padrao}" | {n} posts | | |
   | 4 | "{anti-padrao}" | {n} posts | | |
   | 5 | "{anti-padrao}" | {n} posts | | |

3. **Gaps de conteudo (o que FALTA):**

   | # | Gap | Impacto | Facilidade | Prioridade | Perfil |
   |---|-----|---------|-----------|-----------|--------|
   | 1 | "{gap — ex: zero conteudo de prova social nos ultimos 30 dias}" | Alto | Facil | P1 | Agency |
   | 2 | "{gap}" | | | | |
   | 3 | "{gap}" | | | | |
   | 4 | "{gap}" | | | | |
   | 5 | "{gap}" | | | | |

4. **Recomendacoes priorizadas (Top 10):**

   | # | Recomendacao | Tipo | Impacto | Esforco | Prazo | Perfil |
   |---|------------|------|---------|---------|-------|--------|
   | R1 | "{recomendacao concreta}" | Quick Win | Alto | Baixo | Imediato | Ambos |
   | R2 | "{recomendacao}" | Quick Win | Alto | Baixo | 1 semana | Personal |
   | R3 | "{recomendacao}" | Tatico | Alto | Medio | 2 semanas | Agency |
   | R4 | "{recomendacao}" | Tatico | Medio | Medio | 2 semanas | Ambos |
   | R5 | "{recomendacao}" | Estrategico | Alto | Alto | 30 dias | Personal |
   | R6 | "{recomendacao}" | Estrategico | Alto | Alto | 30 dias | Agency |
   | R7 | "{recomendacao}" | Tatico | Medio | Baixo | 1 semana | Ambos |
   | R8 | "{recomendacao}" | Estrategico | Alto | Medio | 30 dias | Personal |
   | R9 | "{recomendacao}" | Quick Win | Medio | Baixo | Imediato | Agency |
   | R10 | "{recomendacao}" | Estrategico | Medio | Alto | 60 dias | Ambos |

   **Tipos de recomendacao:**
   - **Quick Win:** Alto impacto + baixo esforco = fazer AGORA
   - **Tatico:** Medio impacto ou medio esforco = fazer esta semana/mes
   - **Estrategico:** Alto impacto + alto esforco = planejar e executar em 30-60 dias

5. **O que PARAR de fazer:**

   | # | Parar | Motivo (dado) | Alternativa |
   |---|-------|-------------|-------------|
   | 1 | "{acao que nao funciona}" | {ER medio X% abaixo da media do perfil} | {o que fazer no lugar} |
   | 2 | "{acao}" | {dado} | {alternativa} |
   | 3 | "{acao}" | {dado} | {alternativa} |

6. **O que CONTINUAR fazendo:**

   | # | Continuar | Motivo (dado) | Como Otimizar |
   |---|----------|-------------|--------------|
   | 1 | "{acao que funciona}" | {ER medio X% acima da media} | {como fazer mais/melhor} |
   | 2 | "{acao}" | {dado} | {otimizacao} |
   | 3 | "{acao}" | {dado} | {otimizacao} |

### Step 8: Comparacao com Auditoria Anterior (se previous_audit fornecido) (@rafael-kiso — 10 min)

**REGRA: Este step so executa quando previous_audit e fornecido.**

1. **Evolucao de metricas:**

   | Metrica | Audit Anterior | Audit Atual | Delta | Tendencia |
   |---------|---------------|-------------|-------|----------|
   | Engagement Rate | {%} | {%} | {+/-}% | Melhorou/Piorou/Estavel |
   | Save Rate | {%} | {%} | {+/-}% | |
   | Share Rate | {%} | {%} | {+/-}% | |
   | Alcance medio | {n} | {n} | {+/-}% | |
   | Posts/semana | {n} | {n} | {+/-} | |
   | Mix de formatos | "{antes}" | "{agora}" | — | |
   | Score geral | {/10} | {/10} | {+/-} | |

2. **Recomendacoes anteriores — status:**

   | Recomendacao do Audit Anterior | Implementada? | Resultado Observado |
   |-------------------------------|--------------|---------------------|
   | "{recomendacao 1}" | Sim/Nao/Parcial | "{impacto medido}" |
   | "{recomendacao 2}" | | |
   | "{recomendacao 3}" | | |
   | ... | | |

3. **Conclusao evolutiva:**

   ```yaml
   evolucao:
     o_que_melhorou:
       - "{item 1 — com dado}"
       - "{item 2 — com dado}"
     o_que_piorou:
       - "{item 1 — com dado}"
       - "{item 2 — com dado}"
     o_que_ficou_igual:
       - "{item 1}"
     recomendacoes_que_funcionaram: ["{R1}", "{R3}"]
     recomendacoes_ignoradas: ["{R2}", "{R5}"]
     nota_geral: "{melhora significativa|melhora leve|estagnado|regressao}"
     recomendacao_evolutiva: |
       {2-3 frases sobre o que manter fazendo, o que mudar, e o que precisa de atencao urgente}
   ```

### Step 9: Gerar Relatorio Final (@rafael-kiso + @hyeser-souza — 10 min)

1. **Compilar relatorio:**

   ```markdown
   ## Audit de Conteudo — @{handle}
   **Data:** {data}
   **Periodo Analisado:** {data inicio} a {data fim}
   **Posts Analisados:** {numero}
   **Analistas:** Rafael Kiso (Estrategia) + Hyeser Souza (Growth)
   **Tipo:** {personal|agency|ambos}

   ---

   ### Resumo Executivo
   {1 paragrafo: estado geral do conteudo, top 3 findings, top 3 recomendacoes imediatas}

   ### Score Geral do Conteudo
   | Dimensao | Score (1-10) |
   |----------|-------------|
   | Mix de formatos | /10 |
   | Equilibrio de pilares | /10 |
   | Qualidade dos hooks | /10 |
   | Performance de engajamento | /10 |
   | Consistencia (frequencia + horarios) | /10 |
   | Profundidade do conteudo (value + save rate) | /10 |
   | **MEDIA** | **/10** |

   ### Performance por Formato
   {tabela de formatos com metricas + gaps}

   ### Performance por Pilar
   {tabela de pilares com metricas + desbalanco}
   {Heatmap Pilar x Formato}

   ### Top 10 Posts
   {tabela com posts de melhor performance + analise de padroes}

   ### Bottom 10 Posts
   {tabela com posts de pior performance + analise de anti-padroes}

   ### Analise de Hooks
   {tabela de hooks usados com ER por tipo + ranking}

   ### Horarios e Frequencia
   {heatmap + recomendacao de horario ideal + analise de gaps}

   ### Tendencia Temporal
   {evolucao semana a semana + diagnostico}

   ### Cross-Profile (se ambos)
   {comparacao lado a lado + insights de sinergia + regras}

   ### Padroes de Sucesso (5+)
   {tabela com evidencia e score de confianca}

   ### Anti-Padroes (5+)
   {tabela com evidencia}

   ### Gaps de Conteudo (5+)
   {tabela priorizada}

   ### Top 10 Recomendacoes
   {tabela priorizada: quick wins -> taticos -> estrategicos}

   ### O que Parar / O que Continuar
   {listas com dados}

   ### Evolucao (se audit anterior disponivel)
   {comparacao + status das recomendacoes anteriores}

   ### Proximos Passos
   1. {acao imediata — quick win #1}
   2. {acao semana 1 — quick wins #2 e #3}
   3. {acao semanas 2-4 — taticos priorizados}
   4. {acao mes 2 — estrategicos}
   5. {proxima auditoria em {n} dias}
   ```

2. **Regras de apresentacao:**
   - Findings ordenados por impacto (maior primeiro)
   - CADA recomendacao deve ser concreta e implementavel (nao "melhore seu conteudo")
   - Numeros e dados em todas as conclusoes (zero "achismo")
   - Se ambos os perfis, relatorios separados + secao cross-profile
   - Linguagem direta — Ivan quer dados e acoes, nao teoria
   - Score geral /10 por dimensao para tracking de evolucao entre auditorias
   - Quick wins em destaque no inicio (Ivan quer resultado rapido)
   - Anti-padroes tao importantes quanto padroes (saber o que PARAR de fazer = ganho rapido)
   - Se audit anterior existe, mostrar evolucao de forma clara (melhorou/piorou/estagnado)
   - Sempre indicar data da proxima auditoria recomendada

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Relatorio de audit completo | `docs/conteudo/audit-{handle}-{date}.md` | Audit com metricas, padroes e recomendacoes |
| Dados de performance | `data/instagram-research/{handle}-feed.json` | Dados coletados (se scraper usado) |
| Score card | Dentro do relatorio | Score /10 por dimensao |
| Top/Bottom posts | Dentro do relatorio | Top 10 e Bottom 10 com analise de padroes |
| Heatmap pilar x formato | Dentro do relatorio | Melhores combinacoes de conteudo |
| Analise de hooks | Dentro do relatorio | Ranking de hooks por eficacia |
| Padroes e anti-padroes | Dentro do relatorio | O que funciona e o que nao funciona, com evidencia |
| Recomendacoes priorizadas | Dentro do relatorio | Top 10 acoes com tipo, impacto, prazo e perfil |
| Cross-profile insights | Dentro do relatorio (se ambos) | Comparacao, sinergia e calendario integrado |
| Comparacao evolutiva | Dentro do relatorio (se audit anterior) | Delta vs audit anterior + status recomendacoes |

## Validation

- [ ] Dados coletados e estruturados para todos os posts do periodo (min 15, ideal 30)
- [ ] Metricas derivadas calculadas para cada post (ER, save rate, share rate, virality, value, depth)
- [ ] Metricas agregadas do perfil calculadas (medias, tendencia, frequencia)
- [ ] Posts categorizados por formato com distribuicao, benchmark e gaps
- [ ] Metricas de Reels calculadas se include_reels_metrics = true
- [ ] Posts categorizados por pilar de conteudo com distribuicao e benchmark por tipo de perfil
- [ ] Desbalanco de pilares analisado com impacto de excesso e falta
- [ ] Tabela cruzada Pilar x Formato gerada (heatmap de performance)
- [ ] Top 10 posts identificados com analise detalhada de padroes (formatos, pilares, hooks, horarios, emocoes, CTAs)
- [ ] Bottom 10 posts identificados com analise de anti-padroes e erros
- [ ] Tendencia temporal analisada semana a semana (perfil melhorando ou piorando?)
- [ ] Analise de hooks realizada com ER e save rate por tipo de formula (H1-H12) + ranking
- [ ] Heatmap de horarios gerado com recomendacao dos 3 melhores slots
- [ ] Frequencia analisada com impacto na performance e impacto de gaps
- [ ] Se profile = "ambos", analise cross-profile completa com insights de sinergia
- [ ] Regras de cross-profile documentadas (nao copiar, espacar, respeitar identidade, horarios diferentes)
- [ ] Calendario integrado sugerido quando ambos os perfis
- [ ] 5+ padroes de sucesso identificados com evidencia e score de confianca
- [ ] 5+ anti-padroes identificados com evidencia
- [ ] 5+ gaps de conteudo identificados com prioridade e perfil
- [ ] 10 recomendacoes priorizadas (quick wins, taticos, estrategicos) com prazo e perfil
- [ ] Lista de "O que PARAR" e "O que CONTINUAR" com dados concretos
- [ ] Se previous_audit fornecido, comparacao evolutiva realizada com status das recomendacoes anteriores
- [ ] Score geral /10 por dimensao calculado para tracking entre auditorias
- [ ] Relatorio legivel e acionavel — dados + conclusoes + acoes concretas
- [ ] Sem "achismo" — toda conclusao baseada em dado ou padrao observado com evidencia
- [ ] Data da proxima auditoria recomendada definida
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Audit de Conteudo Task v2.0*
