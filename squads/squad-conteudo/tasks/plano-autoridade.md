# Task: Plano de Autoridade — Construcao de Autoridade no Instagram

**Task ID:** plano-autoridade
**Version:** 2.0
**Executor:** @icaro-de-carvalho (primary — copy de autoridade e narrativa persuasiva) com @paulo-cuenca (support — storytelling e construcao de narrativa)
**Purpose:** Criar plano estrategico de construcao de autoridade para perfil Instagram (personal ou agency), definindo pilares de expertise, mapeando autoridade dos concorrentes, criando series de conteudo recorrentes, planejando cadencia de consistencia e definindo metricas de percepcao — tudo adaptado para as diferencas entre marca pessoal (@ivanfurtado.cdr) e marca de agencia (@cdrgroup.assessoria)
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile` | enum | Yes | ivanfurtado.cdr, cdrgroup.assessoria, ambos |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `niche` | string | Yes | Nicho de atuacao (ex: ecommerce, marketing digital, performance) |
| `current_authority_level` | enum | No | iniciante (poucos reconhecem), emergente (nicho reconhece), estabelecido (mercado reconhece), referencia (citado por outros) |
| `target_authority_level` | enum | No | Nivel desejado em 90 dias (default: proximo nivel) |
| `competitor_handles` | list | No | 3-5 concorrentes diretos para mapear autoridade |
| `existing_credentials` | list | No | Resultados, numeros, cases ja existentes para usar como prova |
| `content_capacity` | enum | No | baixa (3-4 posts/sem), media (5-7), alta (1-2/dia) |
| `primary_offer` | string | No | Principal produto/servico que a autoridade deve direcionar |
| `time_horizon` | enum | No | 30d, 60d, 90d (default: 90d — autoridade se constroi com tempo) |
| `posts_data` | object | No | Dados dos ultimos posts para baseline de percepcao |

## Preconditions

- [ ] Perfil definido (personal, agency ou ambos)
- [ ] Nicho claramente identificado — autoridade e nicho-especifica, nao generica
- [ ] Se "ambos", entender que autoridade se constroi de forma diferente em cada perfil
- [ ] Se competitor_handles fornecidos, validar que sao do mesmo nicho e ja tem autoridade consolidada
- [ ] Se existing_credentials fornecidos, validar que sao comprováveis (nao inventados)
- [ ] Capacidade de producao de conteudo definida (nao adianta planejar 2 posts/dia se produz 3/semana)
- [ ] Clareza sobre QUAL autoridade construir (autoridade em que assunto especifico)

## Steps

### Step 1: Diagnostico de Autoridade Atual (@icaro-de-carvalho — 15 min)

1. **Avaliar nivel atual de autoridade:**

   ```yaml
   diagnostico_autoridade:
     perfil: "@{handle}"
     tipo: "{personal|agency}"
     nicho: "{nicho}"
     nivel_atual: "{iniciante|emergente|estabelecido|referencia}"
   ```

2. **Matriz de sinais de autoridade (avaliar 1-5 cada):**

   | Sinal | Score (1-5) | Evidencia | Status |
   |-------|-----------|-----------|--------|
   | **Reconhecimento no nicho** | /5 | Outros perfis mencionam/repostam? | |
   | **Prova social numerica** | /5 | Resultados concretos documentados? | |
   | **Consistencia de posicionamento** | /5 | Bio, conteudo e CTA alinhados? | |
   | **Profundidade do conteudo** | /5 | Conteudo vai alem do obvio? | |
   | **Engajamento qualificado** | /5 | Comentarios sao de pessoas do nicho? | |
   | **Credenciais visiveis** | /5 | Cases, numeros, depoimentos na bio/destaques? | |
   | **Presenca em midia** | /5 | Aparicoes em podcasts, lives, eventos? | |
   | **Consistencia temporal** | /5 | Publica sobre o tema ha quanto tempo? | |
   | **Comunidade ativa** | /5 | Seguidores interagem entre si? | |
   | **Oferta premium** | /5 | Tem produto/servico que valida a expertise? | |
   | **TOTAL** | **/50** | | |

   **Classificacao por score:**

   | Score | Nivel | Significado |
   |-------|-------|-------------|
   | 40-50 | Referencia | Autoridade consolidada — foco em manter e expandir |
   | 30-39 | Estabelecido | Reconhecido no nicho — foco em escalar prova social |
   | 20-29 | Emergente | Comecando a ser notado — foco em posicionamento claro |
   | 10-19 | Iniciante | Pouco reconhecimento — foco em fundacao (bio, pilares, consistencia) |
   | 0-9 | Pre-autoridade | Sem sinais de autoridade — comecar do zero |

3. **Mapeamento de gaps de autoridade:**

   ```yaml
   gaps_autoridade:
     gaps_criticos: # Score 1-2
       - sinal: "{sinal com score baixo}"
         impacto: "{como isso prejudica a percepcao de autoridade}"
         prioridade: "CRITICA"
     gaps_importantes: # Score 3
       - sinal: "{sinal com score medio}"
         impacto: "{como isso limita crescimento}"
         prioridade: "ALTA"
     pontos_fortes: # Score 4-5
       - sinal: "{sinal com score alto}"
         como_amplificar: "{como usar isso a favor}"
   ```

4. **Se profile = "ambos", diagnosticar cada perfil separadamente:**

   ```yaml
   comparacao_autoridade:
     personal:
       nivel: "{nivel @ivanfurtado.cdr}"
       score_total: "{/50}"
       top_3_sinais: ["{sinal 1}", "{sinal 2}", "{sinal 3}"]
       bottom_3_sinais: ["{sinal 1}", "{sinal 2}", "{sinal 3}"]
     agency:
       nivel: "{nivel @cdrgroup.assessoria}"
       score_total: "{/50}"
       top_3_sinais: ["{sinal 1}", "{sinal 2}", "{sinal 3}"]
       bottom_3_sinais: ["{sinal 1}", "{sinal 2}", "{sinal 3}"]
     sinergia: |
       {como os dois perfis podem se reforcar mutuamente em autoridade}
     conflito: |
       {onde os perfis competem ou se canibalizam}
   ```

### Step 2: Definir Pilares de Autoridade (@icaro-de-carvalho — 20 min)

1. **Framework dos 4 Pilares de Autoridade:**

   Todo perfil de autoridade se sustenta em 4 pilares. Se falta um, a autoridade e fragil.

   | Pilar | Descricao | Objetivo | Exemplo |
   |-------|----------|----------|---------|
   | **P1: Expertise Demonstrada** | Mostrar que SABE o que faz | Credibilidade tecnica | Dicas avancadas, analises, "como eu faco" |
   | **P2: Resultados Comprováveis** | Mostrar que ENTREGA resultado | Prova social | Cases, numeros, antes/depois, depoimentos |
   | **P3: Opiniao Propria** | Mostrar que PENSA diferente | Diferenciacao | Hot takes, frameworks proprios, visao de mercado |
   | **P4: Vulnerabilidade Estrategica** | Mostrar que e HUMANO | Conexao emocional | Erros, bastidores, jornada real, desafios |

2. **Definir sub-topicos por pilar:**

   ```yaml
   pilares:
     p1_expertise:
       titulo: "{nome do pilar — ex: Metodologia CDR}"
       sub_topicos:
         - "{topico 1 — ex: Estrutura de campanha Meta Ads}"
         - "{topico 2 — ex: CRO para e-commerce}"
         - "{topico 3 — ex: Analise de metricas que importam}"
         - "{topico 4 — ex: Gestao de budget de trafego}"
         - "{topico 5 — ex: Escala de e-commerce com performance}"
       frequencia: "{2-3x por semana}"
       formatos_ideais: [carrossel, reel-tutorial, thread-stories]

     p2_resultados:
       titulo: "{nome do pilar — ex: Resultados Reais}"
       sub_topicos:
         - "{topico 1 — ex: Cases de clientes (antes/depois)}"
         - "{topico 2 — ex: Numeros de ROAS e faturamento}"
         - "{topico 3 — ex: Depoimentos de clientes}"
         - "{topico 4 — ex: Prints de resultados (com permissao)}"
         - "{topico 5 — ex: Marcos da empresa (100 clientes, etc)}"
       frequencia: "{1-2x por semana}"
       formatos_ideais: [reel-antes-depois, feed-case, stories-depoimento]

     p3_opiniao:
       titulo: "{nome do pilar — ex: Visao de Mercado}"
       sub_topicos:
         - "{topico 1 — ex: O que o mercado faz errado}"
         - "{topico 2 — ex: Previsoes e tendencias}"
         - "{topico 3 — ex: Controversias do nicho}"
         - "{topico 4 — ex: Frameworks e modelos mentais proprios}"
         - "{topico 5 — ex: Analise critica de ferramentas/estrategias}"
       frequencia: "{1-2x por semana}"
       formatos_ideais: [reel-hot-take, carrossel-framework, feed-opiniao]

     p4_vulnerabilidade:
       titulo: "{nome do pilar — ex: Jornada Real}"
       sub_topicos:
         - "{topico 1 — ex: Erros que custaram caro}"
         - "{topico 2 — ex: Bastidores do dia a dia}"
         - "{topico 3 — ex: Desafios atuais (sem filtro)}"
         - "{topico 4 — ex: Como lida com pressao/fracasso}"
         - "{topico 5 — ex: Aprendizados nao-obvios}"
       frequencia: "{1x por semana}"
       formatos_ideais: [reel-storytelling, stories-bastidores, feed-texto]
   ```

3. **Diferencas de pilares por tipo de perfil:**

   | Pilar | @ivanfurtado.cdr (Personal) | @cdrgroup.assessoria (Agency) |
   |-------|----------------------------|-------------------------------|
   | **P1: Expertise** | "Eu uso X e funciona porque..." (experiencia pessoal) | "Nossa metodologia prova que..." (processo validado) |
   | **P2: Resultados** | "Eu sai de X pra Y" (jornada pessoal) | "Cliente X faturou Y com nosso metodo" (cases) |
   | **P3: Opiniao** | "O mercado ta errado sobre..." (provocacao pessoal) | "Os dados mostram que..." (analise baseada em evidencia) |
   | **P4: Vulnerabilidade** | "Eu errei feio quando..." (erro pessoal, bastidores) | "O maior desafio da CDR foi..." (institucional, mas humano) |

   **REGRA:** Personal brand pode (e deve) ser mais provocativo e pessoal. Agency brand deve ser mais consultiva e orientada a dados. A vulnerabilidade de agency e mais sutil (desafios de processo, nao drama pessoal).

4. **Piramide de profundidade por pilar:**

   Cada pilar tem 3 niveis de profundidade — variar para nao repetir e manter interesse.

   | Nivel | Descricao | Formato Ideal | Frequencia |
   |-------|----------|---------------|-----------|
   | **Surface** | Dica rapida, insight em 1 frase | Reel 15s, Stories, Quote | 3-4x/semana |
   | **Medium** | Explicacao com contexto e exemplo | Carrossel 6-8 slides, Reel 30-60s | 2-3x/semana |
   | **Deep** | Analise completa, framework, case detalhado | Carrossel 10+ slides, Live, Serie | 1x/semana |

   **Regra:** Nunca so surface (parece raso). Nunca so deep (cansa). O mix ideal e 40% surface, 40% medium, 20% deep.

### Step 3: Mapear Autoridade dos Concorrentes (@paulo-cuenca — 15 min)

1. **Se competitor_handles fornecidos, analisar cada um:**

   | Concorrente | Nivel Autoridade | Pilar Mais Forte | Pilar Mais Fraco | Posicionamento |
   |------------|-----------------|-----------------|-----------------|----------------|
   | @{handle1} | Emergente/Estabelecido/Referencia | P{n} | P{n} | "{como se posiciona}" |
   | @{handle2} | | | | |
   | @{handle3} | | | | |
   | @{handle4} | | | | |
   | @{handle5} | | | | |

2. **Analise detalhada de posicionamento competitivo:**

   ```yaml
   mapa_competitivo:
     concorrente_1:
       handle: "@{handle}"
       nicho_especifico: "{em que exatamente e autoridade}"
       estrategia_de_autoridade: "{como constroi autoridade — ex: dados, storytelling, controversia}"
       formatos_dominantes: ["{formato 1}", "{formato 2}"]
       frequencia: "{posts por semana}"
       prova_social_visivel: "{o que mostra de resultado}"
       series_recorrentes: ["{serie 1 — nome e formato}", "{serie 2}"]
       pontos_fortes:
         - "{o que faz bem — ex: cases detalhados, storytelling forte}"
       pontos_fracos:
         - "{o que falta — ex: nao mostra bastidores, conteudo generico}"
       oportunidade_para_nos:
         - "{gap que podemos preencher}"
       tom_e_linguagem: "{como se comunica}"
       narrativa_de_autoridade: "{qual historia conta sobre si mesmo}"
   ```

3. **Identificar espacos vazios (Blue Ocean de Autoridade):**

   ```yaml
   blue_ocean:
     temas_que_ninguem_aborda:
       - "{tema 1 — ex: ninguem fala sobre ROAS real vs reportado}"
       - "{tema 2 — ex: bastidores de escala com equipe pequena}"
       - "{tema 3 — ex: a realidade financeira de agencias pequenas}"
     angulos_que_ninguem_usa:
       - "{angulo 1 — ex: controversia com dados (nao so opiniao)}"
       - "{angulo 2 — ex: vulnerabilidade em agency brand (raro)}"
       - "{angulo 3 — ex: analise ao vivo de contas reais}"
     formatos_sub_explorados:
       - "{formato 1 — ex: Reels de analise ao vivo de dashboards}"
       - "{formato 2 — ex: series recorrentes com nome proprio}"
       - "{formato 3 — ex: carrosséis de framework proprietario}"
     publicos_sub_atendidos:
       - "{publico 1 — ex: donos de ecom intermediarios (R$50-200K/mes)}"
       - "{publico 2 — ex: gestores de trafego que querem virar agencia}"
   ```

4. **Analise SWOT de autoridade:**

   ```yaml
   swot_autoridade:
     strengths: # Forcas internas
       - "{forca 1 — ex: resultados reais com clientes}"
       - "{forca 2 — ex: vivencia pratica no dia a dia}"
     weaknesses: # Fraquezas internas
       - "{fraqueza 1 — ex: pouca consistencia de publicacao}"
       - "{fraqueza 2 — ex: nao documenta cases}"
     opportunities: # Oportunidades externas
       - "{oportunidade 1 — ex: concorrentes nao usam Reels}"
       - "{oportunidade 2 — ex: nicho sem referencia clara no formato X}"
     threats: # Ameacas externas
       - "{ameaca 1 — ex: concorrente forte com mais audiencia}"
       - "{ameaca 2 — ex: saturacao do nicho com conteudo generico}"
   ```

5. **Se concorrentes NAO fornecidos:**
   - Sugerir 5 perfis do nicho que ja tem autoridade consolidada
   - Fazer analise superficial baseada em observacao publica
   - Indicar que mapeamento completo requer handles especificos

### Step 4: Criar Series de Conteudo de Autoridade (@icaro-de-carvalho + @paulo-cuenca — 25 min)

1. **O que e uma Serie de Conteudo:**

   Serie = conteudo recorrente com nome proprio, formato fixo e cadencia previsivel. Cria expectativa, reconhecimento e habito no seguidor. E o pilar da autoridade consistente.

   **Exemplos de series famosas:**
   - Alex Hormozi: "$100M Offers breakdown" (serie de livro)
   - Gary Vee: "DailyVee" (bastidores diarios)
   - Leandro Ladeira: "Copy da rua" (analise de copy no mundo real)
   - Icaro de Carvalho: "Cafe com o Icaro" (reflexoes matinais)

2. **Criar 4-6 series (1 por pilar + bonus):**

   ```yaml
   serie_N:
     nome: "{nome da serie — curto, memoravel, brandable}"
     pilar: "P{1-4}"
     objetivo: "{por que essa serie constroi autoridade}"
     formato: "{reel|carrossel|stories|feed}"
     frequencia: "{semanal|quinzenal|mensal}"
     dia_fixo: "{dia da semana — consistencia cria habito}"
     duracao_episodio: "{15s|30s|60s|5-8 slides|3-5 stories}"
     descricao: |
       {2-3 frases explicando o que a serie aborda}
     estrutura_fixa:
       abertura: "{como todo episodio comeca — ex: 'Numero da semana:'}"
       desenvolvimento: "{estrutura do meio}"
       fechamento: "{como todo episodio termina — ex: CTA fixo}"
     hashtag_da_serie: "#{nome_serie}"
     identidade_visual: "{como diferenciar visualmente — cor, layout, template}"
     tom: "{educativo|provocativo|storytelling|direto|reflexivo}"
     primeiros_5_episodios:
       - titulo: "{ep 1}"
         angulo: "{por que esse tema primeiro}"
         hook: "{hook do episodio}"
       - titulo: "{ep 2}"
         angulo: "{por que esse tema}"
         hook: "{hook}"
       - titulo: "{ep 3}"
         angulo: "{por que esse tema}"
         hook: "{hook}"
       - titulo: "{ep 4}"
         angulo: "{por que esse tema}"
         hook: "{hook}"
       - titulo: "{ep 5}"
         angulo: "{por que esse tema}"
         hook: "{hook}"
     potencial_longevidade: "{quantos episodios consegue produzir antes de esgotar assunto}"
   ```

3. **Series diferenciadas por perfil:**

   **@ivanfurtado.cdr (Personal Brand) — Series sugeridas:**

   | Serie | Pilar | Formato | Frequencia | Tom | Descricao |
   |-------|-------|---------|-----------|-----|-----------|
   | "{nome 1}" | P1 Expertise | Carrossel | Semanal | Educativo | Ex: "Na Pratica" — Ivan analisa campanhas reais e mostra o que faria diferente |
   | "{nome 2}" | P2 Resultados | Reel | Quinzenal | Direto | Ex: "Print da semana" — resultado real de cliente com analise crua |
   | "{nome 3}" | P3 Opiniao | Reel | Semanal | Provocativo | Ex: "Sem filtro" — opiniao crua e provocativa sobre o mercado |
   | "{nome 4}" | P4 Vulnerabilidade | Stories | Semanal | Storytelling | Ex: "Bastidores CDR" — dia a dia sem filtro, erros e acertos |
   | "{nome 5}" | Bonus | Reel | Mensal | Reflexivo | Ex: "Aprendizado do mes" — maior licao do mes em 60s |

   **@cdrgroup.assessoria (Agency Brand) — Series sugeridas:**

   | Serie | Pilar | Formato | Frequencia | Tom | Descricao |
   |-------|-------|---------|-----------|-----|-----------|
   | "{nome 1}" | P1 Expertise | Carrossel | Semanal | Consultivo | Ex: "Metodologia CDR" — como a CDR resolve X problema com processo |
   | "{nome 2}" | P2 Resultados | Reel/Feed | Quinzenal | Autoritativo | Ex: "Case da semana" — resultado de cliente com contexto e numeros |
   | "{nome 3}" | P3 Opiniao | Carrossel | Quinzenal | Analitico | Ex: "Radar de mercado" — tendencias e analises baseadas em dados |
   | "{nome 4}" | P4 Vulnerabilidade | Stories | Mensal | Humano | Ex: "Por dentro da CDR" — cultura, time e bastidores da agencia |
   | "{nome 5}" | Bonus | Carrossel | Mensal | Educativo | Ex: "Diagnostico gratis" — analisa um e-commerce publicamente |

4. **Regras de series:**

   | Regra | Descricao | Consequencia de Quebrar |
   |-------|----------|------------------------|
   | **Nome memoravel** | 2-3 palavras, facil de falar, funciona como hashtag | Serie nao gruda na cabeca |
   | **Formato fixo** | Sempre o mesmo formato (cria reconhecimento visual) | Seguidor nao reconhece como serie |
   | **Cadencia fixa** | Sempre no mesmo dia/horario (cria habito no seguidor) | Seguidor nao cria expectativa |
   | **Abertura padrao** | Primeiros 3 segundos identicos (marca da serie) | Perde identidade |
   | **Minimo 8 episodios planejáveis** | Nao criar serie se nao tem assunto pra pelo menos 8 episodios | Serie morre cedo, perde credibilidade |
   | **Pode pausar** | Se ficar sem assunto, pausar e voltar (nao matar a serie) | Matar serie = desperdicio de equity |
   | **Nao sobrepor series** | Max 2 series no mesmo dia (senao dilui impacto) | Audiencia nao absorve tudo |
   | **CTA fixo por serie** | Cada serie tem seu CTA padrao (consistencia) | Confunde a audiencia |

### Step 5: Planejar Cadencia de Consistencia (@icaro-de-carvalho — 15 min)

1. **Calendario semanal de autoridade:**

   **Distribuicao de pilares por semana (capacidade media: 5-7 posts):**

   | Dia | Pilar | Tipo de Conteudo | Serie (se aplicavel) | Perfil |
   |-----|-------|-----------------|---------------------|--------|
   | Seg | P1 Expertise | Conteudo educacional profundo | Serie 1 | Personal |
   | Ter | P2 Resultados | Case ou prova social | — | Agency |
   | Qua | P3 Opiniao | Hot take ou analise | Serie 3 | Personal |
   | Qui | P1 Expertise | Dica pratica aplicavel | Serie 1 (agency) | Agency |
   | Sex | P4 Vulnerabilidade | Bastidores ou storytelling | Serie 4 | Personal |
   | Sab | P2 Resultados | Depoimento ou antes/depois | Serie 2 | Agency |
   | Dom | P3 Opiniao | Reflexao ou visao de mercado | — | Personal |

   **Adaptacao por capacidade:**

   | Capacidade | Posts/Semana | Distribuicao de Pilares |
   |-----------|------------|------------------------|
   | Baixa (3-4) | 3-4 | P1 (2x), P2 (1x), P3 ou P4 (1x) |
   | Media (5-7) | 5-7 | P1 (2x), P2 (2x), P3 (2x), P4 (1x) |
   | Alta (8-10) | 8-10 | P1 (3x), P2 (2x), P3 (2x), P4 (1x), Mix (2x) |

2. **Distribuicao de profundidade por semana:**

   | Semana | Surface (40%) | Medium (40%) | Deep (20%) |
   |--------|-------------|-------------|-----------|
   | Exemplo | Seg (Reel 15s), Qua (Stories), Sex (Quote) | Ter (Carrossel 6 slides), Qui (Reel 30s) | Sab (Carrossel 10 slides ou Live) |

   **Regra:** Nunca 3 posts surface seguidos (parece raso). Nunca 2 deep seguidos (cansa).

3. **Regra dos 90 dias (autoridade minima):**

   ```yaml
   marcos_90_dias:
     dias_1_30:
       foco: "Fundacao — posicionamento claro + consistencia"
       acoes:
         - "Bio otimizada com posicionamento de autoridade"
         - "Destaques reorganizados (Sobre, Cases, Metodo, Contato)"
         - "Primeira serie lancada e 4+ episodios publicados"
         - "15-20 posts no pilar P1 (expertise demonstrada)"
         - "5-8 posts no pilar P2 (resultados comprováveis)"
         - "Framework ou metodo proprio nomeado (ex: 'Metodo CDR 4P')"
       metricas_alvo:
         engagement_rate: "{meta}%"
         saves_rate: "> 1%"
         comentarios_qualificados: "> 30% dos comentarios sao do publico-alvo"
         dms_de_oportunidade: "> 2/semana"

     dias_31_60:
       foco: "Consolidacao — reconhecimento + prova social amplificada"
       acoes:
         - "Segunda serie lancada"
         - "Collabs ou lives com perfis do nicho (min 2)"
         - "10+ posts no pilar P3 (opiniao propria)"
         - "Framework proprio mencionado em pelo menos 5 posts"
         - "5+ depoimentos/cases documentados"
         - "Conteudo de opiniao gera discussao nos comentarios"
       metricas_alvo:
         engagement_rate: "{meta + 0.5}%"
         mencoes_por_outros_perfis: "> 3"
         dm_de_oportunidades: "> 5/semana"
         seguidores_novos_qualificados: "{meta}"
         convites_collab: "> 1"

     dias_61_90:
       foco: "Amplificacao — escala de percepcao + conversao"
       acoes:
         - "Todas as series ativas e com 6+ episodios cada"
         - "Conteudo de P4 (vulnerabilidade) consolida conexao"
         - "Participacao em eventos/podcasts do nicho (min 1)"
         - "Lancamento de oferta premium vinculada a autoridade"
         - "Repost ou mencao por referencia do nicho"
         - "Conteudo do perfil citado em grupos/comunidades do nicho"
       metricas_alvo:
         engagement_rate: "{meta + 1}%"
         mencoes_organicas: "> 10 no periodo"
         leads_qualificados_do_instagram: "> {meta}"
         percepcao_autoridade: "Subiu de {nivel_atual} para {nivel_alvo}"
         receita_atribuida_ao_instagram: "> R${meta}"
   ```

4. **Regras de consistencia:**

   | Regra | Descricao | Consequencia de Quebrar |
   |-------|----------|------------------------|
   | **Nunca 3+ dias sem postar** | Max 2 dias sem publicacao (idealmente 0) | Algoritmo penaliza + seguidor esquece |
   | **Series no dia certo** | Se serie e terca, SEMPRE terca | Seguidor perde habito |
   | **Stories todo dia** | Min 3 stories/dia, ideal 5-8 | Sai do topo do feed |
   | **Responder TODOS os comentarios** | Dentro de 2h do post | Sinaliza desinteresse, algoritmo penaliza |
   | **DM em ate 24h** | Responder toda DM relevante | Perde lead quente |
   | **Pilar P2 toda semana** | Pelo menos 1 prova social por semana | Autoridade sem prova = discurso vazio |
   | **Nao desaparecer** | Se precisar pausar, avisar nos Stories | Seguidor acha que abandonou |

5. **Calendario diferenciado por perfil (quando profile = "ambos"):**

   **@ivanfurtado.cdr — Semana tipo:**

   | Dia | Conteudo | Pilar | Formato | Tom |
   |-----|---------|-------|---------|-----|
   | Seg | Serie expertise | P1 | Carrossel | Educativo + opinativo |
   | Ter | Conteudo livre | P3 | Reel | Provocativo |
   | Qua | Bastidores + Stories | P4 | Stories (5-8) | Informal |
   | Qui | Resultado pessoal | P2 | Reel | Direto |
   | Sex | Hot take da semana | P3 | Reel | Provocativo |
   | Sab | Serie storytelling | P4 | Reel/Feed | Narrativo |
   | Dom | Reflexao/Aprendizado | P1 | Carrossel | Reflexivo |

   **@cdrgroup.assessoria — Semana tipo:**

   | Dia | Conteudo | Pilar | Formato | Tom |
   |-----|---------|-------|---------|-----|
   | Seg | Serie metodologia | P1 | Carrossel | Consultivo |
   | Ter | Case da semana | P2 | Reel/Feed | Autoritativo |
   | Qua | Conteudo educacional | P1 | Carrossel | Didatico |
   | Qui | Radar de mercado | P3 | Carrossel | Analitico |
   | Sex | Depoimento/Resultado | P2 | Stories/Feed | Prova social |

### Step 6: Estrategia de Posicionamento Externo (@paulo-cuenca — 10 min)

**Autoridade nao se constroi so no proprio perfil.**

1. **Acoes de posicionamento fora do perfil:**

   | Acao | Frequencia | Impacto | Perfil Adequado | Como Executar |
   |------|-----------|---------|----------------|---------------|
   | Comentar em perfis maiores (valor) | Diario (5-10 comentarios) | Alto | Ambos | Comentario de especialista que gera seguidores |
   | Collab com autoridades do nicho | 1-2x/mes | Muito alto | Ambos | Live, post conjunto, podcast |
   | Responder perguntas publicas | 3x/semana | Medio | Personal | Responder nos comentarios de outros como especialista |
   | Criar conteudo citando dados/fontes | 2x/semana | Alto | Agency | "Segundo [fonte], X. E nossa analise mostra que..." |
   | Repostar sendo citado/mencionado | Conforme ocorre | Alto | Ambos | Cada vez que alguem menciona, compartilhar |
   | Participar de grupos do nicho | 3x/semana | Medio | Personal | Responder duvidas com profundidade |
   | Produzir conteudo colaborativo | 1x/mes | Alto | Agency | Estudo de mercado, pesquisa, relatorio |

2. **Plano de collabs estrategicas (90 dias):**

   | Mes | Tipo | Perfil Alvo (Sugestao) | Tema da Collab | Formato | Perfil |
   |-----|------|----------------------|---------------|---------|--------|
   | M1-S1 | Comentar ativamente | 5-10 perfis do nicho | — | Comentarios | Ambos |
   | M1-S2 | Live conjunta | {perfil complementar} | {tema} | Live 30-60min | Personal |
   | M1-S3 | Collab post | {perfil do nicho} | {tema} | Carrossel conjunto | Agency |
   | M1-S4 | Podcast/Entrevista | {podcast do nicho} | {tema} | Video/Audio | Personal |
   | M2 | Evento online | {evento do nicho} | {tema} | Painel/Palestra | Agency |
   | M3 | Conteudo em parceria | {marca complementar} | {tema} | Serie conjunta | Ambos |

3. **Regras de collab por perfil:**

   | Aspecto | @ivanfurtado.cdr | @cdrgroup.assessoria |
   |---------|-----------------|---------------------|
   | Tom | Conversa entre amigos, informal | Reuniao profissional, troca de expertise |
   | Parceiros ideais | Outros empreendedores, mentores, criadores | Outras agencias, ferramentas, plataformas |
   | Formato preferido | Live informal, podcast descontraido | Webinar, painel, case study conjunto |
   | CTA da collab | Seguir ambos os perfis | Baixar material, agendar diagnostico |

### Step 7: Definir Metricas de Percepcao de Autoridade (@icaro-de-carvalho — 10 min)

1. **Metricas quantitativas (tracking semanal):**

   | Metrica | Baseline (Dia 0) | Meta 30d | Meta 60d | Meta 90d |
   |---------|-----------------|----------|----------|----------|
   | Engagement Rate | {%} | {%} | {%} | {%} |
   | Save Rate | {%} | > 1.5% | > 2% | > 2.5% |
   | Share Rate | {%} | > 0.5% | > 1% | > 1.5% |
   | Comentarios qualificados (%) | {%} | > 30% | > 40% | > 50% |
   | DMs de oportunidade/semana | {n} | {meta} | {meta} | {meta} |
   | Mencoes por outros perfis/mes | {n} | {meta} | {meta} | {meta} |
   | Seguidores novos/semana | {n} | {meta} | {meta} | {meta} |
   | Leads do Instagram/mes | {n} | {meta} | {meta} | {meta} |

2. **Metricas qualitativas (avaliacao mensal):**

   | Sinal | Como Medir | Baseline | Alvo 90d |
   |-------|-----------|----------|----------|
   | **Perguntam sua opiniao** | DMs pedindo conselho/analise | {freq} | Semanal |
   | **Citado como referencia** | Outros perfis te mencionam como fonte | {freq} | Quinzenal |
   | **Convites para conteudo** | Podcast, live, collab | {freq} | Mensal |
   | **Comentarios de autoridade** | "Melhor perfil sobre X", "Aprendo muito" | {freq} | Diario |
   | **Clientes citam Instagram** | "Vi no seu Instagram e..." | {freq} | Semanal |
   | **Concorrentes observam** | Copiam formato/serie/posicionamento | {evidencia} | Visivel |
   | **Midia espontanea** | Mencionado em blogs, newsletters, grupos | {freq} | Mensal |

3. **Dashboard de Autoridade (review quinzenal):**

   ```yaml
   dashboard_autoridade:
     periodo: "{data inicio} a {data fim}"
     perfil: "@{handle}"

     scores:
       p1_expertise: "{1-5}"
       p2_resultados: "{1-5}"
       p3_opiniao: "{1-5}"
       p4_vulnerabilidade: "{1-5}"
       score_total: "{/20}"

     metricas:
       er_medio: "{%}"
       save_rate: "{%}"
       share_rate: "{%}"
       comentarios_qualificados: "{%}"
       dms_oportunidade: "{n}"
       mencoes_externas: "{n}"
       leads_gerados: "{n}"

     series_status:
       serie_1: "{n} episodios publicados — {on track|atrasada|pausada}"
       serie_2: "{n} episodios publicados — {status}"
       serie_3: "{n} episodios publicados — {status}"
       serie_4: "{n} episodios publicados — {status}"

     collabs_realizadas:
       - "{collab 1 — perfil + formato + resultado}"
       - "{collab 2}"

     marcos_atingidos:
       - "{marco 1 — ex: primeira collab com perfil de autoridade}"
       - "{marco 2 — ex: framework CDR mencionado por terceiro}"

     ajustes_necessarios:
       - "{ajuste 1 — ex: aumentar frequencia de P2, falta prova social}"
       - "{ajuste 2 — ex: serie 3 nao ta engajando, mudar angulo}"

     nivel_autoridade_atual: "{iniciante|emergente|estabelecido|referencia}"
     progresso_vs_meta: "{quanto falta para o proximo nivel}"
   ```

### Step 8: Entrega do Plano Completo (@icaro-de-carvalho + @paulo-cuenca — 10 min)

1. **Compilar entrega final:**

   ```markdown
   ## Plano de Autoridade — @{handle}
   **Data:** {data}
   **Estrategistas:** Icaro de Carvalho (Autoridade) + Paulo Cuenca (Narrativa)
   **Tipo:** {personal|agency|ambos}
   **Nicho:** {nicho}
   **Nivel Atual:** {nivel} ({score}/50)
   **Meta 90 Dias:** {nivel alvo}
   **Horizonte:** {time_horizon}

   ---

   ### Resumo Executivo
   {1 paragrafo: diagnostico, estrategia, e top 3 acoes mais importantes}

   ### Diagnostico de Autoridade
   {score atual /50 com breakdown dos 10 sinais}
   {gaps criticos identificados}
   {comparacao entre perfis se ambos}

   ### 4 Pilares de Autoridade
   {P1-P4 com sub-topicos, frequencia e formatos por pilar}
   {Diferencas entre personal e agency}
   {Piramide de profundidade}

   ### Mapa Competitivo
   {analise de concorrentes + SWOT + espacos blue ocean}

   ### Series de Conteudo
   {4-6 series com nome, formato, cadencia e primeiros 5 episodios}
   {Series diferenciadas por perfil}

   ### Calendario de Consistencia
   {distribuicao semanal de pilares}
   {adaptacao por capacidade de producao}
   {calendario diferenciado por perfil}

   ### Plano 90 Dias
   {Marcos, acoes e metricas para cada bloco de 30 dias}

   ### Estrategia de Posicionamento Externo
   {Acoes fora do perfil + plano de collabs}

   ### Metricas de Percepcao
   {Dashboard template com metricas quantitativas e qualitativas}
   {Baseline + metas progressivas}

   ### Proximos Passos Imediatos
   1. {acao 1 — ex: otimizar bio com posicionamento de autoridade}
   2. {acao 2 — ex: lancar Serie 1 na proxima segunda}
   3. {acao 3 — ex: documentar 5 cases existentes para P2}
   4. {acao 4 — ex: agendar collab com perfil de autoridade do nicho}
   5. {acao 5 — ex: criar template visual para serie recorrente}
   ```

2. **Regras de apresentacao:**
   - Plano deve ser ACIONAVEL — nao apenas conceitual
   - Cada recomendacao deve ter prazo e responsavel (Ivan ou equipe)
   - Series devem ter primeiros 5 episodios definidos com hooks (nao so o conceito)
   - Diferenciar claramente o que e para personal vs agency
   - Autoridade se constroi com TEMPO e CONSISTENCIA — nao prometer resultado magico em 7 dias
   - Linguagem direta, sem enrolacao, sem jargao desnecessario
   - Se ambos os perfis, apresentar lado a lado para comparacao
   - Nunca recomendar "ser autoridade" sem especificar EM QUE e COMO provar

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Plano de autoridade completo | `docs/conteudo/autoridade-{handle}-{date}.md` | Plano estrategico com pilares, series e calendario |
| Diagnostico de autoridade | Dentro do plano | Score /50 com breakdown dos 10 sinais |
| Mapa competitivo | Dentro do plano | Analise de concorrentes + SWOT + blue ocean |
| Series de conteudo | Dentro do plano | 4-6 series com nome, formato e primeiros episodios com hooks |
| Calendario semanal | Dentro do plano | Distribuicao de pilares por dia da semana, por perfil |
| Plano 90 dias | Dentro do plano | Marcos, acoes e metricas por bloco de 30 dias |
| Estrategia externa | Dentro do plano | Collabs + acoes fora do perfil |
| Dashboard de percepcao | Dentro do plano | Template de metricas quantitativas e qualitativas |

## Validation

- [ ] Diagnostico de autoridade atual realizado com score /50 (10 sinais, 1-5 cada)
- [ ] Nivel de autoridade classificado (iniciante/emergente/estabelecido/referencia)
- [ ] Se profile = "ambos", diagnostico separado por perfil com comparacao
- [ ] Gaps de autoridade mapeados com prioridade (criticos e importantes)
- [ ] 4 Pilares de Autoridade definidos com sub-topicos (P1-P4)
- [ ] Sub-topicos por pilar sao especificos ao nicho (nao genericos)
- [ ] Diferencas entre personal brand e agency brand documentadas por pilar
- [ ] Piramide de profundidade definida (Surface 40%, Medium 40%, Deep 20%)
- [ ] Mapeamento competitivo realizado (se concorrentes fornecidos)
- [ ] SWOT de autoridade completo
- [ ] Espacos blue ocean identificados (temas, angulos, formatos, publicos sub-explorados)
- [ ] 4-6 series de conteudo definidas com nome, formato, cadencia, tom e identidade
- [ ] Cada serie tem primeiros 5 episodios planejados com hooks (nao so conceito)
- [ ] Series diferenciadas por perfil (personal vs agency)
- [ ] Regras de series respeitadas (nome memoravel, formato fixo, cadencia fixa, min 8 episodios planejáveis)
- [ ] Calendario semanal de pilares definido e adequado a capacidade de producao
- [ ] Distribuicao de profundidade equilibrada (nunca 3 surface ou 2 deep seguidos)
- [ ] Se ambos, calendarios diferenciados por perfil
- [ ] Plano de 90 dias com marcos, acoes e metricas por bloco de 30 dias
- [ ] Estrategia de posicionamento externo definida (collabs, comentarios, participacoes)
- [ ] Collabs diferenciadas por perfil (personal = informal, agency = profissional)
- [ ] Metricas de percepcao definidas (quantitativas semanais + qualitativas mensais)
- [ ] Baseline documentado para todas as metricas
- [ ] Metas progressivas realistas (30d, 60d, 90d)
- [ ] Dashboard de autoridade template criado para review quinzenal
- [ ] Plano e acionavel (nao apenas conceitual) — cada recomendacao tem prazo
- [ ] Linguagem adequada ao perfil (personal = provocativa/informal, agency = consultiva/autoritativa)
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Plano de Autoridade Task v2.0*
