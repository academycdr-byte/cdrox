# Task: Escrever Caption para Instagram

**Task ID:** escrever-caption
**Version:** 1.0
**Executor:** @leandro-ladeira (primary — copywriting persuasivo e hooks)
**Purpose:** Escrever caption completa e otimizada para Instagram (Reel, Carrossel ou Feed) com hook que para o scroll, corpo que entrega valor, CTA estrategico e hashtags relevantes, adaptada ao perfil (personal ou agency) e ao objetivo do post
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `topic` | string | Yes | Tema/assunto do post |
| `format` | enum | Yes | reel, carousel, feed (afeta tamanho e estilo da caption) |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `cta_goal` | enum | Yes | engajamento (comentar), salvar, compartilhar, link (bio), venda, dm |
| `tone` | enum | No | educativo, inspiracional, provocativo, storytelling, direto (default: educativo) |
| `caption_length` | enum | No | curta (<100 palavras), media (100-200), longa (200-400) (default: media) |
| `target_audience` | string | No | Descricao do publico-alvo |
| `product_service` | string | No | Produto/servico mencionado (se CTA de venda) |
| `reference_post` | string | No | Post de referencia para estilo/tom |
| `niche` | string | No | Nicho de atuacao |
| `hashtag_strategy` | enum | No | none, minimal (3-5), standard (10-15), max (20-30) (default: minimal) |

## Preconditions

- [ ] Tema definido (o que o post vai abordar)
- [ ] Formato definido (afeta estrutura da caption)
- [ ] Tipo de perfil definido (afeta tom e linguagem)
- [ ] Objetivo do CTA definido (determina o fechamento)
- [ ] Se CTA de venda, produto/servico claramente descrito

## Steps

### Step 1: Definir Estrategia da Caption (@leandro-ladeira — 5 min)

1. **Mapear a intencao do post:**

   ```yaml
   estrategia:
     tema: "{tema}"
     formato: "{reel|carousel|feed}"
     perfil: "{personal|agency}"
     objetivo_primario: "{engajamento|salvar|compartilhar|link|venda|dm}"
     tom: "{educativo|inspiracional|provocativo|storytelling|direto}"
     emocao_alvo: "{curiosidade|medo|desejo|urgencia|identificacao|surpresa}"
     tamanho_ideal: "{curta|media|longa}"
     publico: "{descricao do publico}"
   ```

2. **Regras por formato:**

   | Formato | Regra da Caption | Motivo |
   |---------|-----------------|--------|
   | **Reel** | Curta-media (50-150 palavras). O video faz o trabalho pesado. Caption complementa. | Pessoa ja assistiu, caption reforça e direciona |
   | **Carrossel** | Media-longa (150-300 palavras). Funciona como extensao do conteudo. | Quem deslizou ate o final quer mais contexto |
   | **Feed (imagem)** | Longa (200-400 palavras). Caption E o conteudo. | Imagem atrai, caption entrega o valor |

3. **Regras por tipo de perfil:**

   | Aspecto | Personal Brand | Agency |
   |---------|---------------|--------|
   | Linguagem | Primeira pessoa (eu fiz, eu descobri) | Terceira pessoa ou nos (a CDR ajudou, nosso time) |
   | Tom | Pessoal, opinativo, vulneravel | Profissional, autoritative, orientado a resultado |
   | Storytelling | Experiencias pessoais, bastidores | Cases de clientes, dados do mercado |
   | CTA | "Me conta nos comentarios", "Salva pra depois" | "Solicite um diagnostico", "Fale com nosso time" |

### Step 2: Selecionar e Escrever o Hook (@leandro-ladeira — 10 min)

**REGRA CRITICA:** O hook e a parte mais importante da caption. Se a primeira linha nao para o scroll, ninguem le o resto. A primeira linha aparece no feed — tem que gerar clique em "...mais".

1. **Selecionar formula de hook baseada no objetivo:**

   | # | Formula | Exemplo | Melhor Para |
   |---|---------|---------|-------------|
   | H1 | Numero + Resultado | "3 coisas que eu fiz pra faturar R$100K" | Educacional, autoridade |
   | H2 | Pergunta provocativa | "Voce esta jogando dinheiro fora no Instagram?" | Engajamento, curiosidade |
   | H3 | Declaracao controversa | "Postar todo dia NAO vai te fazer crescer" | Alcance, compartilhamento |
   | H4 | Historia pessoal | "Eu estava prestes a desistir quando..." | Storytelling, conexao |
   | H5 | Resultado + Tempo | "Em 30 dias eu sai de 0 a 10K seguidores" | Prova social, saves |
   | H6 | Medo/Problema | "O erro que esta matando o seu engajamento" | Educacional, curiosidade |
   | H7 | Isso vs Aquilo | "Amadores fazem X. Profissionais fazem Y." | Educacional, saves |
   | H8 | Segredo/Revelacao | "O que ninguem te conta sobre {tema}" | Curiosidade, cliques |
   | H9 | Lista rapida | "5 ferramentas que uso todo dia (a #3 mudou tudo)" | Saves, educacional |
   | H10 | Prova social | "Como meu cliente saiu de R$10K pra R$50K/mes" | Autoridade, vendas |
   | H11 | Comando direto | "Para de fazer {X} agora." | Provocativo, alcance |
   | H12 | Antes/Depois | "Antes: 200 curtidas. Depois: 20.000 views." | Transformacao, prova |

2. **Escrever 3 opcoes de hook (A/B/C):**

   ```
   Opcao A: "{hook usando formula H_}"
   Opcao B: "{hook usando formula H_}"
   Opcao C: "{hook usando formula H_}"

   Selecionado: {Opcao escolhida}
   Motivo: "{por que essa opcao e a mais forte para esse objetivo}"
   ```

3. **Teste de qualidade do hook:**

   | Criterio | Check |
   |----------|-------|
   | Cabe em 1 linha no feed (< 125 caracteres)? | Y/N |
   | Gera curiosidade ou emocao? | Y/N |
   | A pessoa precisa clicar "...mais" pra saber o resto? | Y/N |
   | Funciona sem contexto (pessoa scrollando)? | Y/N |
   | Nao e clickbait vazio (entrega o prometido)? | Y/N |

### Step 3: Escrever o Corpo da Caption (@leandro-ladeira — 10 min)

1. **Selecionar estrutura baseada no formato e objetivo:**

   **Estrutura AIDA (vendas/conversao):**
   ```
   Hook: {Atencao — parar o scroll}
   Problema: {Interesse — identificar a dor}
   Solucao: {Desejo — mostrar a transformacao}
   Prova: {Desejo — validar com resultado/dado}
   CTA: {Acao — dizer exatamente o que fazer}
   ```

   **Estrutura PAS (educacional/problema-solucao):**
   ```
   Hook: {Problema — nomear a dor}
   Agitacao: {Agitar — por que isso e grave}
   Solucao: {Solucao — como resolver, passo a passo}
   CTA: {Proximo passo}
   ```

   **Estrutura BAB (transformacao/storytelling):**
   ```
   Hook: {Antes — situacao anterior}
   Ponte: {Transicao — o que mudou, como aconteceu}
   Depois: {Depois — resultado, nova realidade}
   CTA: {Como o leitor pode ter o mesmo resultado}
   ```

   **Estrutura Lista (educacional/saves):**
   ```
   Hook: {Numero + promessa}
   Item 1: {emoji} {dica/ponto}
   Item 2: {emoji} {dica/ponto}
   Item 3: {emoji} {dica/ponto}
   ...
   CTA: {Salva pra consultar depois}
   ```

   **Estrutura Story (storytelling/conexao):**
   ```
   Hook: {Abertura que prende}
   Contexto: {Cenario — quando, onde, como}
   Conflito: {O problema / desafio}
   Climax: {O momento de virada}
   Resolucao: {O que aconteceu / aprendizado}
   CTA: {Conexao com o leitor}
   ```

2. **Escrever o corpo seguindo a estrutura selecionada:**

   **Regras obrigatorias do corpo:**
   - Parágrafos curtos (1-3 linhas max)
   - Espaco entre paragrafos (linha em branco = respiro visual)
   - Linguagem conversacional (como se estivesse falando com um amigo)
   - Frases curtas e diretas (nao usar subordinadas longas)
   - Usar emojis com moderacao (1-2 por paragrafo, max)
   - Cada paragrafo deve ter um proposito (se nao acrescenta, cortar)
   - Zero jargoes que o publico nao entende
   - Personal brand: pode usar "eu", "meu", opinioes pessoais
   - Agency: usar "nos", "nosso time", dados e cases

3. **Formatacao visual da caption:**

   ```
   {HOOK — primeira linha poderosa}

   {Paragrafo 1 — contexto ou problema}

   {Paragrafo 2 — desenvolvimento ou solucao}

   {Paragrafo 3 — prova ou exemplo}

   {CTA — chamada para acao}

   {Hashtags — se aplicavel}
   ```

   **NUNCA:** Blocos de texto sem espaco. A caption deve ser escaneavel no celular.

### Step 4: Escrever o CTA (@leandro-ladeira — 5 min)

1. **Selecionar CTA baseado no objetivo:**

   | Objetivo | CTA | Exemplo |
   |----------|-----|---------|
   | **Engajamento** | Pergunta que incentiva comentario | "Qual desses voce ja aplica? Comenta aqui" |
   | **Salvar** | Comando + motivo | "Salva esse post pra consultar quando precisar" |
   | **Compartilhar** | Indicacao + beneficio | "Marca aquele amigo que precisa ver isso" |
   | **Link bio** | Direcionar + beneficio | "Link na bio pra baixar o guia completo" |
   | **Venda** | CTA direto + urgencia | "Chama no DM 'QUERO' pra garantir sua vaga" |
   | **DM** | Acao especifica | "Manda 'CONTEUDO' no DM que eu te envio" |

2. **Regras do CTA:**
   - UM CTA por caption (nunca "comenta, salva, compartilha e segue")
   - CTA deve ser a ULTIMA coisa que a pessoa le
   - CTA deve ser especifico ("comenta '7'" e melhor que "comenta aqui")
   - CTA de venda precisa de urgencia ou escassez genuina
   - Personal: CTA mais pessoal ("me conta", "manda pra mim")
   - Agency: CTA mais profissional ("fale com nosso time", "solicite")

3. **Escrever CTA final:**

   ```yaml
   cta:
     texto: "{texto do CTA}"
     tipo: "{engajamento|salvar|compartilhar|link|venda|dm}"
     acao_esperada: "{o que a pessoa deve fazer}"
   ```

### Step 5: Definir Hashtags (@leandro-ladeira — 5 min)

1. **Se hashtag_strategy != "none":**

   | Categoria | Quantidade | Tamanho | Exemplos |
   |-----------|-----------|---------|----------|
   | **Nicho** (especificas do tema) | 3-5 | < 500K posts | #{nicho}brasil, #{tema}dicas |
   | **Comunidade** (do publico) | 2-3 | 100K-1M posts | #empreendedorismo, #marketingdigital |
   | **Alcance** (amplas relevantes) | 2-3 | 1M-5M posts | #dicasdenegocio, #conteudo |
   | **Branded** (da marca) | 0-1 | Qualquer | #{marca}, #{serie} |

   **Regras de hashtags 2025-2026:**
   - Menos e mais (3-5 hashtags focadas > 30 hashtags genericas)
   - Hashtags devem ser RELEVANTES ao conteudo (nao ao nicho generico)
   - Evitar hashtags banidas ou spam (#follow4follow, #like4like)
   - Colocar hashtags NA CAPTION (nao no comentario — mudanca de algoritmo)
   - Hashtags sao secundarias — conteudo bom e compartilhavel > hashtags

2. **Escrever set de hashtags:**

   ```
   #{tag1} #{tag2} #{tag3} #{tag4} #{tag5}
   ```

### Step 6: Revisao Final & Qualidade (@leandro-ladeira — 5 min)

1. **Carregar checklist:** `squads/squad-conteudo/checklists/qualidade-caption-checklist.md`

2. **Aplicar checklist de qualidade:**

   | Criterio | Check | Status |
   |----------|-------|--------|
   | Hook para o scroll? | Y/N | |
   | Primeira linha gera curiosidade? | Y/N | |
   | Corpo entrega valor real? | Y/N | |
   | Tom combina com o perfil? | Y/N | |
   | CTA claro e unico? | Y/N | |
   | Sem erros de portugues/acentuacao? | Y/N | |
   | Paragrafos curtos e escaneavel? | Y/N | |
   | Nao e clickbait vazio? | Y/N | |
   | Hashtags relevantes (se usadas)? | Y/N | |
   | Tamanho adequado ao formato? | Y/N | |

3. **Entregar caption final formatada:**

   ```markdown
   ## Caption — {formato} sobre {tema}
   **Perfil:** {personal|agency}
   **Objetivo:** {cta_goal}
   **Hook formula:** H{n}

   ---

   {CAPTION COMPLETA AQUI — pronta para copiar e colar}

   ---

   **Hashtags:**
   {hashtags}

   **Notas para o criador:**
   - {nota 1 — contexto para quem vai postar}
   - {nota 2 — sugestao de imagem/video para acompanhar}
   ```

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Caption completa | Entregue diretamente | Caption pronta para copiar e colar |
| Opcoes de hook (A/B/C) | Dentro da entrega | 3 opcoes de primeira linha |
| Hashtags | Dentro da entrega | Set de hashtags relevantes |
| Notas de contexto | Dentro da entrega | Orientacoes para quem vai postar |

## Validation

- [ ] Hook escrito com formula identificada (H1-H12)
- [ ] 3 opcoes de hook geradas com justificativa da escolha
- [ ] Hook cabe em 1 linha no feed (< 125 caracteres)
- [ ] Corpo segue estrutura selecionada (AIDA/PAS/BAB/Lista/Story)
- [ ] Paragrafos curtos (1-3 linhas) com espaco entre eles
- [ ] Linguagem adequada ao tipo de perfil (personal vs agency)
- [ ] Tom da caption alinhado com o objetivo
- [ ] CTA unico, claro e especifico
- [ ] CTA coerente com o objetivo definido
- [ ] Hashtags relevantes ao conteudo (se estrategia != none)
- [ ] Sem erros de portugues, gramatica ou acentuacao
- [ ] Caption nao e clickbait vazio (entrega o prometido no hook)
- [ ] Tamanho adequado ao formato (reel=curta, carrossel=media, feed=longa)
- [ ] Checklist de qualidade preenchido
- [ ] Caption formatada e pronta para copiar/colar
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Escrever Caption Task v1.0*
