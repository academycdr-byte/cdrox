# Task: Diagnostico de Perfil Instagram

**Task ID:** diagnostico-perfil
**Version:** 1.0
**Executor:** @rafael-kiso (primary — estrategia de conteudo e diagnostico)
**Purpose:** Realizar diagnostico completo de perfil Instagram avaliando 6 dimensoes (Bio & Posicionamento, Mix de Conteudo, Engajamento, Qualidade de Audiencia, Benchmark Competitivo, Gap Analysis), calcular score geral /10 por dimensao, e entregar relatorio com recomendacoes priorizadas
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile_handle` | string | Yes | @ do perfil a ser diagnosticado (sem o @) |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `niche` | string | Yes | Nicho de atuacao (ex: marketing digital, moda, fitness, ecommerce) |
| `posts_data` | object | No | Dados dos ultimos 30 posts (se disponivel via scraper ou manual) |
| `competitor_handles` | list | No | Lista de 3-5 concorrentes diretos para benchmark |
| `current_followers` | number | No | Numero atual de seguidores |
| `business_goal` | string | No | Objetivo principal (vendas, autoridade, captacao de leads, comunidade) |
| `content_frequency` | string | No | Frequencia atual de postagem (diaria, 3x semana, semanal, irregular) |

## Preconditions

- [ ] Handle do perfil valido e perfil publico (ou acesso ao perfil)
- [ ] Tipo de perfil definido (personal ou agency) — impacta criterios de avaliacao
- [ ] Nicho claramente identificado — necessario para benchmark e recomendacoes contextuais
- [ ] Se dados de posts fornecidos, validar que contem: tipo de post, data, likes, comentarios, compartilhamentos, saves
- [ ] Se concorrentes fornecidos, validar que sao do mesmo nicho e porte similar

## Steps

### Step 1: Coleta de Dados do Perfil (@rafael-kiso — 10-15 min)

1. **Coletar informacoes do perfil:**

   ```yaml
   perfil:
     handle: "@{handle}"
     nome: "{nome do perfil}"
     seguidores: {numero}
     seguindo: {numero}
     posts_total: {numero}
     categoria: "{categoria do perfil}"
     verificado: true|false
     link_bio: "{url}" # ou "nenhum"
     destaques: {quantidade}
     reels_tab: true|false
     loja_tab: true|false
   ```

2. **Se scraper disponivel (squads/cdr-design/scripts/scrape-instagram.mjs):**
   ```bash
   node squads/cdr-design/scripts/scrape-instagram.mjs --profile {handle} --limit 30 --download
   ```
   Dados salvos em: `data/instagram-research/{handle}-feed.json`

3. **Coletar dados dos ultimos 30 posts manualmente (se scraper indisponivel):**

   | # | Data | Tipo | Likes | Coments | Shares | Saves | Alcance | Tema |
   |---|------|------|-------|---------|--------|-------|---------|------|
   | 1 | | Reel/Carousel/Feed/Stories | | | | | | |
   | ... | | | | | | | | |
   | 30 | | | | | | | | |

4. **Calcular metricas base:**

   ```yaml
   metricas_base:
     engagement_rate: "{(likes + comments) / followers * 100}%"
     avg_likes: {media de likes}
     avg_comments: {media de comentarios}
     avg_saves: {media de saves} # se disponivel
     avg_shares: {media de compartilhamentos} # se disponivel
     posting_frequency: "{posts por semana}"
     best_posting_day: "{dia da semana}"
     best_posting_time: "{horario}"
     follower_following_ratio: "{seguidores / seguindo}"
   ```

### Step 2: Dimensao 1 — Bio & Posicionamento (@rafael-kiso — 10 min)

**Peso:** Fundamental — a bio e a primeira impressao e determina se o visitante segue ou sai.

1. **Avaliar cada elemento da bio:**

   | Elemento | Presente | Qualidade (1-5) | Observacao |
   |----------|----------|-----------------|------------|
   | **Nome otimizado** (inclui keyword do nicho?) | Y/N | /5 | Ex: "Ivan | Marketing Digital" |
   | **Headline clara** (o que faz / pra quem) | Y/N | /5 | Visitante entende em 3 segundos? |
   | **Proposta de valor** (por que seguir?) | Y/N | /5 | Beneficio claro pro seguidor |
   | **Prova social** (resultado, numero, credencial) | Y/N | /5 | Ex: "+500 alunos", "10 anos" |
   | **CTA claro** (acao desejada) | Y/N | /5 | Ex: "Link abaixo", "Agende" |
   | **Link estrategico** (Linktree, site, oferta) | Y/N | /5 | Link funciona? Direciona bem? |
   | **Foto de perfil** (profissional, rosto visivel) | Y/N | /5 | Personal: rosto. Agency: logo limpa |
   | **Destaques organizados** (stories fixos relevantes) | Y/N | /5 | Capas consistentes? Conteudo atualizado? |

2. **Teste dos 3 segundos:**
   ```yaml
   teste_3_segundos:
     visitante_entende_o_que_faz: true|false
     visitante_entende_pra_quem: true|false
     visitante_sabe_proxima_acao: true|false
     visitante_veria_motivo_pra_seguir: true|false
     veredicto: "PASS|FAIL"
     notas: "{observacoes}"
   ```
   **Criterio:** 3+/4 respostas positivas = PASS

3. **Benchmark de bio por tipo:**

   **Personal brand:**
   - Nome com keyword do nicho
   - Headline: "O que faz + resultado que entrega"
   - Prova social com numero especifico
   - CTA para produto/servico principal
   - Destaques: Sobre mim, Cases, Depoimentos, Contato

   **Agency/Empresa:**
   - Nome: marca + descriptor
   - Headline: servico principal + diferencial
   - Numeros de resultado ou clientes
   - CTA para orcamento/contato
   - Destaques: Servicos, Portfolio, Clientes, FAQ

4. **Score Dimensao 1:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Clareza do posicionamento | /10 |
   | Otimizacao da bio | /10 |
   | Qualidade visual (foto + destaques) | /10 |
   | CTA e conversao | /10 |
   | **Media Dimensao 1** | **/10** |

### Step 3: Dimensao 2 — Mix de Conteudo (@rafael-kiso — 15 min)

**Peso:** Alto — determina alcance, engajamento e crescimento organico.

1. **Classificar os ultimos 30 posts por formato:**

   | Formato | Quantidade | % do Mix | Benchmark Ideal | Gap |
   |---------|-----------|----------|-----------------|-----|
   | Reels | {n} | {%} | 50-60% | {+/-} |
   | Carrosséis | {n} | {%} | 25-30% | {+/-} |
   | Feed estatico (imagem unica) | {n} | {%} | 10-15% | {+/-} |
   | Stories (frequencia diaria) | {n/dia} | — | 5-10/dia | {+/-} |
   | Lives | {n/mes} | — | 1-2/mes | {+/-} |

   **Red flags:**
   - 0% Reels = perdendo alcance organico massivo
   - > 50% feed estatico = formato obsoleto para alcance
   - 0 stories/dia = invisivel no topo do feed

2. **Classificar por pilar de conteudo:**

   | Pilar | Quantidade | % do Mix | Descricao |
   |-------|-----------|----------|-----------|
   | **Educacional** | {n} | {%} | Ensina algo, dicas, tutoriais, how-to |
   | **Inspiracional** | {n} | {%} | Motivacao, storytelling, bastidores |
   | **Entretenimento** | {n} | {%} | Trends, humor, memes do nicho, relatable |
   | **Vendas/Promocional** | {n} | {%} | Oferta, produto, servico, CTA direto |
   | **Prova social** | {n} | {%} | Cases, depoimentos, resultados, antes/depois |
   | **Comunidade** | {n} | {%} | Perguntas, enquetes, interacao, UGC |

   **Benchmark de mix ideal por tipo:**

   | Pilar | Personal Brand | Agency |
   |-------|---------------|--------|
   | Educacional | 30-40% | 25-35% |
   | Inspiracional | 15-20% | 10-15% |
   | Entretenimento | 15-20% | 10-15% |
   | Vendas | 10-15% | 20-25% |
   | Prova social | 10-15% | 15-20% |
   | Comunidade | 5-10% | 5-10% |

3. **Avaliar consistencia:**

   ```yaml
   consistencia:
     frequencia_semanal: {posts por semana}
     frequencia_ideal: "5-7 por semana (personal) / 4-5 (agency)"
     gaps_sem_postar: "{maior gap em dias}"
     horarios_consistentes: true|false
     identidade_visual_consistente: true|false
     tom_de_voz_consistente: true|false
   ```

4. **Score Dimensao 2:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Diversidade de formatos | /10 |
   | Equilibrio de pilares | /10 |
   | Frequencia e consistencia | /10 |
   | Uso de Reels (formato prioritario) | /10 |
   | **Media Dimensao 2** | **/10** |

### Step 4: Dimensao 3 — Engajamento (@rafael-kiso — 10 min)

**Peso:** Critico — engajamento e o sinal #1 de saude do perfil.

1. **Calcular taxa de engajamento e comparar com benchmarks:**

   | Metrica | Valor Atual | Benchmark (nicho) | Status |
   |---------|-------------|-------------------|--------|
   | Engagement Rate geral | {%} | 1-3% (1K-10K), 0.5-1.5% (10K-100K) | OK/BAIXO/ALTO |
   | Like Rate | {%} | — | — |
   | Comment Rate | {%} | — | — |
   | Save Rate | {%} | > 1% = bom | — |
   | Share Rate | {%} | > 0.5% = bom | — |

   **Benchmarks por tamanho de audiencia:**

   | Seguidores | ER Medio | ER Bom | ER Excelente |
   |-----------|---------|--------|-------------|
   | 1K-5K | 4-6% | 6-8% | > 8% |
   | 5K-10K | 2-4% | 4-6% | > 6% |
   | 10K-50K | 1-2% | 2-3% | > 3% |
   | 50K-100K | 0.8-1.5% | 1.5-2.5% | > 2.5% |
   | 100K+ | 0.5-1% | 1-1.5% | > 1.5% |

2. **Analise de qualidade dos comentarios:**

   ```yaml
   qualidade_comentarios:
     media_comentarios_por_post: {numero}
     %_comentarios_genuinos: "{%}" # vs emojis soltos / bots
     %_perguntas_nos_comentarios: "{%}" # sinal de interesse real
     tempo_medio_resposta: "{horas}" # perfil responde comentarios?
     responde_comentarios: true|false
     top_3_temas_dos_comentarios:
       - "{tema 1}"
       - "{tema 2}"
       - "{tema 3}"
   ```

3. **Analise de engajamento por formato:**

   | Formato | ER Medio | Melhor Post | Pior Post |
   |---------|---------|-------------|-----------|
   | Reels | {%} | "{tema}" ({ER}%) | "{tema}" ({ER}%) |
   | Carrosséis | {%} | "{tema}" ({ER}%) | "{tema}" ({ER}%) |
   | Feed estatico | {%} | "{tema}" ({ER}%) | "{tema}" ({ER}%) |

4. **Top 5 e Bottom 5 posts (pelos ultimos 30):**

   **Top 5 (maior engajamento):**

   | # | Tipo | Tema | Likes | Comments | ER | Por que funcionou? |
   |---|------|------|-------|----------|----|--------------------|
   | 1 | | | | | | |
   | 2 | | | | | | |
   | 3 | | | | | | |
   | 4 | | | | | | |
   | 5 | | | | | | |

   **Bottom 5 (menor engajamento):**

   | # | Tipo | Tema | Likes | Comments | ER | Por que nao funcionou? |
   |---|------|------|-------|----------|----|-----------------------|
   | 1 | | | | | | |
   | 2 | | | | | | |
   | 3 | | | | | | |
   | 4 | | | | | | |
   | 5 | | | | | | |

5. **Score Dimensao 3:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Taxa de engajamento vs benchmark | /10 |
   | Qualidade dos comentarios | /10 |
   | Save + Share rate | /10 |
   | Interacao do perfil com audiencia | /10 |
   | **Media Dimensao 3** | **/10** |

### Step 5: Dimensao 4 — Qualidade de Audiencia (@rafael-kiso — 10 min)

**Peso:** Medio-alto — audiencia errada = engajamento vazio, sem conversao.

1. **Sinais de qualidade de audiencia:**

   | Sinal | Check | Status | Severidade |
   |-------|-------|--------|------------|
   | Ratio seguidores/seguindo > 2:1 | {ratio} | OK/ALERTA | MEDIUM |
   | Crescimento organico (nao comprado) | {analise} | OK/ALERTA | CRITICAL |
   | Comentarios sao do publico-alvo | Y/N | OK/ALERTA | HIGH |
   | Sem picos artificiais de seguidores | {analise} | OK/ALERTA | CRITICAL |
   | Seguidores interagem (nao fantasmas) | {analise} | OK/ALERTA | HIGH |
   | Linguagem dos comentarios = idioma do publico | Y/N | OK/ALERTA | MEDIUM |

2. **Red flags de audiencia fake/comprada:**

   ```yaml
   red_flags_audiencia:
     picos_suspeitos_de_seguidores: true|false
     comentarios_genericos_em_ingles: true|false # "nice post!", "great content!"
     ratio_likes_comentarios_anormal: true|false # muitos likes, zero comentarios
     perfis_sem_foto_nos_seguidores: "estimativa: {%}"
     engagement_rate_muito_baixo_para_tamanho: true|false
     seguidores_de_paises_irrelevantes: true|false
     veredicto_audiencia: "LIMPA|SUSPEITA|COMPROMETIDA"
   ```

3. **Analise de alinhamento audiencia x oferta:**

   | Criterio | Status | Observacao |
   |----------|--------|------------|
   | Audiencia e o publico-alvo do negocio? | Y/N | |
   | Comentarios mencionam problemas que o perfil resolve? | Y/N | |
   | Seguidores tem poder de compra? | Y/N | |
   | Localizacao dos seguidores alinhada com area de atuacao? | Y/N | |

4. **Score Dimensao 4:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Autenticidade da audiencia | /10 |
   | Alinhamento com publico-alvo | /10 |
   | Ratio seguidores/seguindo | /10 |
   | Qualidade das interacoes | /10 |
   | **Media Dimensao 4** | **/10** |

### Step 6: Dimensao 5 — Benchmark Competitivo (@rafael-kiso — 15 min)

**Peso:** Alto — posicionamento so faz sentido em relacao aos concorrentes.

1. **Se concorrentes fornecidos, analisar cada um:**

   | Metrica | Perfil Analisado | Concorrente 1 | Concorrente 2 | Concorrente 3 |
   |---------|-----------------|---------------|---------------|---------------|
   | Seguidores | | | | |
   | Engagement Rate | | | | |
   | Freq. de postagem | | | | |
   | % Reels | | | | |
   | Qualidade visual | /5 | /5 | /5 | /5 |
   | Clareza da bio | /5 | /5 | /5 | /5 |
   | Mix de conteudo | /5 | /5 | /5 | /5 |
   | Uso de Stories | /5 | /5 | /5 | /5 |
   | Posicionamento | "{resumo}" | "{resumo}" | "{resumo}" | "{resumo}" |

2. **Identificar diferenciais competitivos:**

   ```yaml
   diferenciais:
     o_que_perfil_faz_melhor:
       - "{diferencial 1}"
       - "{diferencial 2}"
     o_que_concorrentes_fazem_melhor:
       - "{gap 1}"
       - "{gap 2}"
     oportunidades_nao_exploradas:
       - "{oportunidade 1}"
       - "{oportunidade 2}"
     ameacas:
       - "{ameaca 1}"
   ```

3. **Se concorrentes NAO fornecidos:**
   - Identificar 3-5 perfis do mesmo nicho e porte similar
   - Usar como referencia para contexto das recomendacoes
   - Indicar que benchmark completo requer handles especificos

4. **Score Dimensao 5:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Posicionamento vs concorrentes | /10 |
   | Qualidade de conteudo vs concorrentes | /10 |
   | Diferenciais claros | /10 |
   | Oportunidades identificadas | /10 |
   | **Media Dimensao 5** | **/10** |

### Step 7: Dimensao 6 — Gap Analysis & Oportunidades (@rafael-kiso — 10 min)

**Peso:** Critico — e o que transforma diagnostico em plano de acao.

1. **Identificar gaps criticos:**

   | Gap | Severidade | Impacto Estimado | Facilidade de Correcao |
   |-----|-----------|------------------|----------------------|
   | {gap 1} | CRITICAL/HIGH/MEDIUM/LOW | Alto/Medio/Baixo | Facil/Medio/Dificil |
   | {gap 2} | | | |
   | {gap 3} | | | |
   | {gap 4} | | | |
   | {gap 5} | | | |

2. **Classificar gaps por categoria:**

   ```yaml
   gaps:
     estrategia:
       - "{gap de posicionamento, pilares, publico}"
     conteudo:
       - "{gap de formatos, temas, qualidade}"
     visual:
       - "{gap de identidade visual, qualidade de imagem/video}"
     engajamento:
       - "{gap de interacao, comunidade, resposta}"
     conversao:
       - "{gap de CTA, funil, link bio}"
     consistencia:
       - "{gap de frequencia, horarios, regularidade}"
   ```

3. **Oportunidades de crescimento (quick wins):**

   | Oportunidade | Impacto | Esforco | Prazo |
   |-------------|---------|---------|-------|
   | {oportunidade 1} | Alto | Baixo | Imediato |
   | {oportunidade 2} | Alto | Baixo | 1 semana |
   | {oportunidade 3} | Medio | Baixo | 2 semanas |
   | {oportunidade 4} | Alto | Medio | 30 dias |
   | {oportunidade 5} | Alto | Alto | 60 dias |

4. **Score Dimensao 6:**

   | Criterio | Score (1-10) |
   |----------|-------------|
   | Clareza dos gaps identificados | /10 |
   | Qualidade das oportunidades | /10 |
   | Viabilidade das recomendacoes | /10 |
   | Priorizacao (impacto vs esforco) | /10 |
   | **Media Dimensao 6** | **/10** |

### Step 8: Calcular Score Geral & Gerar Relatorio (@rafael-kiso — 10 min)

1. **Score consolidado por dimensao:**

   | # | Dimensao | Score | Peso | Score Ponderado |
   |---|----------|-------|------|-----------------|
   | D1 | Bio & Posicionamento | /10 | 1.5x | /15 |
   | D2 | Mix de Conteudo | /10 | 2.0x | /20 |
   | D3 | Engajamento | /10 | 2.0x | /20 |
   | D4 | Qualidade de Audiencia | /10 | 1.5x | /15 |
   | D5 | Benchmark Competitivo | /10 | 1.5x | /15 |
   | D6 | Gap Analysis | /10 | 1.5x | /15 |
   | **TOTAL** | | | | **/100** |

2. **Interpretacao do score:**

   | Score | Classificacao | Significado |
   |-------|--------------|-------------|
   | 85-100 | Excelente | Perfil otimizado, foco em escalar |
   | 70-84 | Bom | Base solida, ajustes pontuais |
   | 50-69 | Regular | Gaps significativos, precisa plano de acao |
   | 30-49 | Fraco | Problemas serios, reestruturacao necessaria |
   | 0-29 | Critico | Perfil precisa ser reconstruido |

3. **Carregar template:** `squads/squad-conteudo/templates/diagnostico-perfil-tmpl.md`

4. **Gerar relatorio com estrutura obrigatoria:**

   ```markdown
   ## Diagnostico de Perfil — @{handle}
   **Data:** {data}
   **Analista:** Rafael Kiso (Content Lab Squad)
   **Tipo:** {personal|agency}
   **Nicho:** {nicho}

   ### Score Geral: {score}/100 — {classificacao}

   ---

   ### Resumo Executivo
   {1 paragrafo com diagnostico geral e top 3 acoes prioritarias}

   ### Scores por Dimensao
   {tabela com 6 dimensoes e scores}

   ### Top 5 Gaps Criticos
   1. {gap} — Severidade: {nivel}, Dimensao: D{n}
   ...

   ### Top 5 Quick Wins
   1. {acao} — Impacto: {alto|medio}, Esforco: {baixo}
   ...

   ### Top 5 Acoes Estrategicas (30 dias)
   1. {acao} — Impacto esperado: {resultado}
   ...

   ### Benchmark Competitivo
   {tabela comparativa se concorrentes fornecidos}

   ### Proximos Passos Recomendados
   1. {acao imediata — semana 1}
   2. {acao curto prazo — semanas 2-4}
   3. {acao medio prazo — mes 2-3}
   ```

5. **Regras de apresentacao:**
   - Findings ordenados por impacto (maior primeiro)
   - Cada gap DEVE ter recomendacao concreta (nao generica)
   - Recomendacoes devem citar exemplos do nicho quando possivel
   - Relatorio deve ser legivel por nao-tecnico
   - Nunca "eu acho" — sempre dado + benchmark + recomendacao
   - Adaptar linguagem ao tipo de perfil (personal vs agency)

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Relatorio diagnostico | `docs/conteudo/diagnostico-{handle}-{date}.md` | Relatorio completo com scores e recomendacoes |
| Dados do perfil | `data/instagram-research/{handle}-feed.json` | Dados coletados dos posts (se scraper usado) |
| Score card | Dentro do relatorio | Score /100 com breakdown por dimensao |
| Gap analysis | Dentro do relatorio | Gaps priorizados por severidade |
| Plano de acao | Dentro do relatorio | Quick wins + acoes estrategicas |

## Validation

- [ ] Todas as 6 dimensoes avaliadas individualmente (D1 a D6)
- [ ] Score por dimensao calculado (/10) com breakdown por criterio
- [ ] Score geral ponderado calculado (/100) com classificacao
- [ ] Bio auditada com teste dos 3 segundos documentado
- [ ] Mix de conteudo mapeado (formatos + pilares) com comparacao ao benchmark
- [ ] Engagement rate calculado e comparado com benchmark do nicho e porte
- [ ] Top 5 e Bottom 5 posts identificados com analise de por que funcionaram/nao
- [ ] Qualidade de audiencia avaliada (red flags de fake followers)
- [ ] Benchmark competitivo realizado (se concorrentes fornecidos)
- [ ] Gap analysis completo com severidade e facilidade de correcao
- [ ] Top 5 quick wins definidos (alto impacto + baixo esforco)
- [ ] Top 5 acoes estrategicas (30 dias) definidas
- [ ] Recomendacoes concretas e implementaveis (nao genericas)
- [ ] Relatorio legivel por nao-tecnico
- [ ] Template de diagnostico preenchido corretamente
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Diagnostico de Perfil Task v1.0*
