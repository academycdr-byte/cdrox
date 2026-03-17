# Task: Planejar Serie de Conteudo

**Task ID:** criar-serie
**Version:** 1.0
**Executor:** @paulo-cuenca (primary — narrativa, arcos e posicionamento)
**Purpose:** Planejar serie de conteudo completa para Instagram com conceito, nome memoravel, arco narrativo entre episodios, formato definido, e briefs dos primeiros 3 episodios prontos para producao, criando expectativa recorrente na audiencia e fortalecendo o posicionamento do perfil
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `theme` | string | Yes | Tema central da serie (ex: "erros de marketing", "bastidores do meu negocio") |
| `episodes` | number | Yes | Numero total de episodios planejados (4-12) |
| `format` | enum | Yes | reel, carousel, mixed (alterna formatos), stories-series |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `frequency` | enum | Yes | diaria, semanal, quinzenal (frequencia dos episodios) |
| `niche` | string | No | Nicho de atuacao |
| `tone` | enum | No | educativo, humoristico, narrativo, investigativo, provocativo (default: educativo) |
| `target_audience` | string | No | Descricao do publico-alvo |
| `business_goal` | string | No | Objetivo de negocio (autoridade, vendas, captacao, comunidade) |
| `day_of_week` | string | No | Dia fixo da serie (ex: "Terca") — cria habito |
| `existing_series` | list | No | Series ativas no perfil (para evitar sobreposicao) |

## Preconditions

- [ ] Tema definido (o que a serie vai abordar)
- [ ] Numero de episodios definido (4-12 recomendado)
- [ ] Formato principal definido
- [ ] Tipo de perfil definido
- [ ] Frequencia definida (impacta o arco narrativo)
- [ ] Se existem series ativas, validar que nao ha sobreposicao de tema/dia

## Steps

### Step 1: Definir o Conceito da Serie (@paulo-cuenca — 10 min)

1. **Conceito central:**

   ```yaml
   conceito:
     tema_central: "{tema}"
     premissa: "{em 1 frase: qual a promessa da serie pro viewer}"
     angulo_unico: "{o que torna ESSA serie diferente de outras sobre o mesmo tema}"
     publico_alvo: "{pra quem e — especifico}"
     transformacao: "{o que a pessoa que assistir TODOS os episodios vai ganhar}"
     formato_principal: "{reel|carousel|mixed|stories-series}"
     duracao_episodio: "{tempo medio por episodio}"
     frequencia: "{diaria|semanal|quinzenal}"
     total_episodios: {numero}
   ```

2. **Validar o conceito contra criterios:**

   | Criterio | Check | Status |
   |----------|-------|--------|
   | Tema tem profundidade pra {N} episodios? | Y/N | |
   | Cada episodio funciona sozinho (standalone)? | Y/N | |
   | Mas juntos criam um arco maior? | Y/N | |
   | O publico-alvo se interessa por esse tema? | Y/N | |
   | O perfil tem autoridade/experiencia pra falar disso? | Y/N | |
   | Nao sobrepoem serie existente? | Y/N | |
   | E sustentavel na frequencia definida? | Y/N | |

3. **Tipo de serie:**

   | Tipo | Descricao | Melhor Para |
   |------|----------|-------------|
   | **Episodica** | Cada episodio e independente, tema unifica | Dicas, listas, mitos |
   | **Sequencial** | Episodios se constroem (assistir em ordem) | Tutoriais, jornadas, historias |
   | **Antologica** | Mesmo formato, historias/cases diferentes | Cases de clientes, entrevistas |
   | **Progressiva** | Complexidade cresce a cada episodio | Cursos, aprofundamentos |

### Step 2: Criar Nome e Identidade da Serie (@paulo-cuenca — 10 min)

1. **Brainstorm de nomes (gerar 5-8 opcoes):**

   ```yaml
   nomes_candidatos:
     - nome: "{Nome 1}"
       hashtag: "#{hashtag1}"
       tipo: "{descritivo|criativo|provocativo}"
       por_que: "{por que funciona}"
     - nome: "{Nome 2}"
       hashtag: "#{hashtag2}"
       tipo: "{tipo}"
       por_que: "{justificativa}"
     # ... 5-8 opcoes
   ```

2. **Criterios de selecao do nome:**

   | Criterio | Peso | Nome 1 | Nome 2 | Nome 3 |
   |----------|------|--------|--------|--------|
   | Memoravel (facil de lembrar) | Alto | /5 | /5 | /5 |
   | Diz o que e (auto-explicativo) | Medio | /5 | /5 | /5 |
   | Cabe em hashtag | Alto | /5 | /5 | /5 |
   | Diferente do que ja existe | Medio | /5 | /5 | /5 |
   | Funciona como titulo no Reel | Alto | /5 | /5 | /5 |
   | **Score Total** | | /25 | /25 | /25 |

   **Nome selecionado:** {nome}
   **Hashtag oficial:** #{hashtag}

3. **Identidade visual da serie:**

   ```yaml
   identidade_visual:
     nome_final: "{nome}"
     hashtag: "#{hashtag}"
     cor_tema: "{cor ou esquema que identifica a serie}" # opcional
     thumbnail_pattern: "{padrao visual dos thumbnails — ex: fundo vermelho + numero}"
     abertura: "{se tem abertura padrao nos primeiros 1-2s — ex: vinheta, texto}"
     encerramento: "{fechamento padrao — ex: 'proximo episodio tal dia'}"
     marcador_episodio: "Ep. {N} de {total}" # visivel no video/carrossel
   ```

### Step 3: Planejar o Arco Narrativo (@paulo-cuenca — 15 min)

1. **Arco macro da serie (todos os episodios):**

   ```yaml
   arco_narrativo:
     fase_1_introducao: # primeiros 20% dos episodios
       objetivo: "Apresentar o tema e prender a audiencia"
       episodios: [1, 2]
       tom: "Curioso, provocativo, 'voce nao sabia disso'"
     fase_2_desenvolvimento: # 60% do meio
       objetivo: "Aprofundar, entregar valor crescente"
       episodios: [3, 4, 5, 6, 7]
       tom: "Educacional, revelador, cada vez mais denso"
     fase_3_climax_fechamento: # ultimos 20%
       objetivo: "Entregar o insight mais poderoso + amarrar tudo"
       episodios: [8, 9, 10]
       tom: "Impactante, conclusivo, CTA forte"
   ```

2. **Mapa de episodios:**

   | Ep. | Titulo (provisorio) | Tema do Episodio | Fase | Conexao com Anterior | Gancho pro Proximo |
   |-----|-------------------|-----------------|------|---------------------|-------------------|
   | 1 | "{titulo}" | "{tema}" | Intro | — | "{gancho}" |
   | 2 | "{titulo}" | "{tema}" | Intro | "{como conecta}" | "{gancho}" |
   | 3 | "{titulo}" | "{tema}" | Dev | "{como conecta}" | "{gancho}" |
   | 4 | "{titulo}" | "{tema}" | Dev | "{como conecta}" | "{gancho}" |
   | ... | ... | ... | ... | ... | ... |
   | {N} | "{titulo}" | "{tema}" | Climax | "{como conecta}" | — (final) |

3. **Progressao de valor:**

   ```
   Ep 1: {nivel de profundidade — ex: "O problema"}
   Ep 2: {ex: "Por que voce nao percebe o problema"}
   Ep 3: {ex: "O que os melhores fazem diferente"}
   ...
   Ep N: {ex: "O framework completo pra resolver"}
   ```

   **Regra:** Cada episodio deve ser mais valioso que o anterior. Se o episodio 5 e menos interessante que o 3, a serie perde audiencia.

4. **Estrategia de cliffhanger entre episodios:**

   | Tipo de Gancho | Quando Usar | Exemplo |
   |---------------|-------------|---------|
   | **Pergunta aberta** | Final do episodio | "Mas o que acontece quando X? No proximo..." |
   | **Preview** | Ultimos 3 segundos | Mostrar 1s do proximo episodio |
   | **Revelacao parcial** | No meio do conteudo | "Tem mais 3 erros — mas os piores ficam pro ep. 4" |
   | **Teaser na caption** | Na caption | "Ep 4 sai [dia]. E o que vai mudar tudo." |
   | **Enquete nos Stories** | Apos postar | "Qual erro voce mais comete? O ep 4 resolve esse." |

### Step 4: Escrever Briefs dos 3 Primeiros Episodios (@paulo-cuenca — 20 min)

**Para CADA um dos 3 primeiros episodios, criar brief detalhado:**

#### Episodio 1: {titulo}

```yaml
episodio_1:
  numero: 1
  titulo: "{titulo}"
  tema: "{tema especifico deste episodio}"
  formato: "{reel|carousel|stories}"
  duracao: "{15s|30s|60s|90s}" # se reel
  slides: {numero} # se carousel

  estrategia:
    papel_na_serie: "Primeiro episodio — precisa prender e fazer querer mais"
    objetivo: "{o que esse episodio especificamente entrega}"
    emocao_alvo: "{curiosidade|surpresa|identificacao}"
    gancho_pro_ep2: "{como termina criando expectativa}"

  roteiro_resumido:
    hook: "{primeiros 3s ou primeira linha}"
    corpo: |
      {resumo do conteudo principal — 3-5 bullet points}
      - Ponto 1
      - Ponto 2
      - Ponto 3
    cta: "{chamada para acao}"
    cliffhanger: "{gancho para o proximo episodio}"

  producao:
    visual: "{descricao do visual}"
    texto_overlay: "{textos principais que aparecem}"
    audio: "{voz, musica, audio trend}"
    props: ["{itens necessarios}"]

  caption_brief:
    hook_caption: "{primeira linha da caption}"
    corpo: "{resumo do que a caption deve conter}"
    cta_caption: "{CTA da caption — pode ser diferente do CTA do video}"
    hashtag_serie: "#{hashtag_da_serie}"

  metricas_esperadas:
    objetivo_primario: "{saves|shares|follows|comments}"
    benchmark: "{meta numerica se possivel}"
```

#### Episodio 2: {titulo}
```yaml
# Mesmo formato do episodio 1
```

#### Episodio 3: {titulo}
```yaml
# Mesmo formato do episodio 1
```

### Step 5: Definir Estrategia de Lancamento (@paulo-cuenca — 5 min)

1. **Pre-lancamento (1 semana antes do Ep 1):**

   | Dia | Acao | Formato | Objetivo |
   |-----|------|---------|----------|
   | D-7 | Teaser "algo novo vem ai" | Story | Gerar curiosidade |
   | D-5 | Enquete sobre o tema | Story (enquete) | Engajar + validar interesse |
   | D-3 | Revelar nome da serie | Story/Post | Criar expectativa |
   | D-1 | Contagem regressiva | Story (sticker) | Gerar antecipacao |
   | D-0 | LANCAMENTO Ep 1 | {formato} | Entregar + fidelizar |

2. **Calendario de publicacao:**

   | Episodio | Data | Dia da Semana | Horario | Stories Suporte |
   |----------|------|--------------|---------|----------------|
   | Ep 1 | {data} | {dia} | {hora} | {Y/N — o que postar nos stories} |
   | Ep 2 | {data} | {dia} | {hora} | {Y/N} |
   | Ep 3 | {data} | {dia} | {hora} | {Y/N} |
   | ... | ... | ... | ... | ... |

3. **Estrategia de sustentacao entre episodios:**

   | Acao | Frequencia | Objetivo |
   |------|-----------|----------|
   | Recap do episodio anterior nos Stories | Dia seguinte ao episodio | Relembrar quem nao viu |
   | Enquete sobre o tema do proximo | 2 dias antes | Engajar e gerar expectativa |
   | Bastidores da gravacao | Entre episodios | Humanizar e gerar conexao |
   | Compartilhar comentarios/DMs | Apos cada episodio | Prova social + comunidade |

### Step 6: Definir Metricas de Sucesso (@paulo-cuenca — 5 min)

1. **KPIs da serie:**

   | KPI | Meta | Como Medir |
   |-----|------|-----------|
   | Retencao entre episodios | > 60% da audiencia do ep 1 no ep 3 | Comparar views ep1 vs ep3 |
   | Engagement medio por episodio | > {ER target}% | (Likes+Comments)/Followers |
   | Saves totais da serie | > {meta} | Somar saves de todos os episodios |
   | Novos seguidores atribuidos | > {meta} | Medir crescimento durante a serie |
   | Mencoes/compartilhamentos | > {meta} | Stories mencionando + shares |
   | Uso da hashtag da serie | > {meta} | Buscar #{hashtag} |

2. **Criterios de continuacao vs encerramento:**

   | Sinal | Acao |
   |-------|------|
   | ER crescendo episodio a episodio | Considerar estender a serie |
   | ER caindo > 30% do ep 1 ao ep 3 | Reavaliar formato/tom/tema |
   | Muitos pedidos de "faz mais" | Planejar temporada 2 |
   | Sem engajamento diferenciado | Encerrar apos {episodes} planejados |

### Step 7: Compilar a "Biblia da Serie" (@paulo-cuenca — 5 min)

1. **Entregar documento final — "Serie Bible":**

   ```markdown
   ## Serie: {nome da serie}
   **Criador:** Paulo Cuenca (Content Lab Squad)
   **Perfil:** {personal|agency}
   **Formato:** {formato}
   **Episodios:** {total}
   **Frequencia:** {frequencia}
   **Dia fixo:** {dia}
   **Hashtag:** #{hashtag}

   ---

   ### Conceito
   {premissa + angulo unico + transformacao}

   ### Arco Narrativo
   {mapa de episodios com titulos e conexoes}

   ### Identidade Visual
   {padrao de thumbnail, abertura, encerramento}

   ### Briefs dos Episodios 1-3
   {briefs completos}

   ### Estrategia de Lancamento
   {calendario + acoes de sustentacao}

   ### Metricas de Sucesso
   {KPIs + criterios de continuacao}
   ```

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Serie Bible | `docs/conteudo/serie-{nome}-{handle}.md` | Documento completo da serie |
| Mapa de episodios | Dentro da Serie Bible | Todos os episodios com titulos e arco |
| Briefs ep 1-3 | Dentro da Serie Bible | Briefs detalhados dos 3 primeiros episodios |
| Calendario de lancamento | Dentro da Serie Bible | Datas, pre-lancamento, sustentacao |
| Identidade visual | Dentro da Serie Bible | Padrao visual da serie |

## Validation

- [ ] Conceito da serie validado contra criterios (profundidade, standalone, arco, autoridade)
- [ ] Nome memoravel selecionado com hashtag funcional
- [ ] Identidade visual definida (thumbnail, abertura, encerramento, marcador de episodio)
- [ ] Arco narrativo planejado com 3 fases (intro, desenvolvimento, climax)
- [ ] Mapa de episodios completo com titulos, temas e conexoes entre episodios
- [ ] Progressao de valor crescente (cada episodio mais valioso que o anterior)
- [ ] Estrategia de cliffhanger definida para conexao entre episodios
- [ ] Briefs dos 3 primeiros episodios completos (hook, corpo, CTA, producao, caption)
- [ ] Estrategia de pre-lancamento definida (D-7 a D-0)
- [ ] Calendario de publicacao completo com datas e horarios
- [ ] Estrategia de sustentacao entre episodios definida
- [ ] KPIs de sucesso definidos com metas numericas
- [ ] Criterios de continuacao vs encerramento claros
- [ ] Serie Bible compilada e legivel
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Criar Serie de Conteudo Task v1.0*
