# Task: Criar Sequencia de Stories de Venda

**Task ID:** stories-venda
**Version:** 1.0
**Executor:** @icaro-de-carvalho (primary — estrutura persuasiva e storytelling de venda) + @leandro-ladeira (secondary — copy dos CTAs)
**Purpose:** Criar sequencia completa de Stories (10-15 stories) com arco persuasivo que leva o viewer da abertura ao desejo e fecha com CTA de venda, usando ferramentas de engajamento do Instagram (enquetes, perguntas, sliders) para manter retencao e qualificar leads durante a sequencia
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `product_service` | string | Yes | O que esta vendendo (produto, servico, curso, mentoria, etc.) |
| `target_audience` | string | Yes | Publico-alvo especifico (quem precisa disso) |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `price` | string | No | Preco ou faixa de preco (impacta nivel de objecoes a tratar) |
| `main_benefit` | string | No | Principal beneficio/transformacao que o produto entrega |
| `objections` | list | No | Principais objecoes do publico (preco, tempo, confianca, etc.) |
| `proof` | list | No | Provas sociais disponiveis (depoimentos, resultados, numeros) |
| `urgency_element` | string | No | Elemento de urgencia (vagas limitadas, prazo, desconto temporario) |
| `cta_destination` | enum | No | link (bio), dm, whatsapp, site, formulario (default: dm) |
| `previous_context` | string | No | Conteudo anterior que preparou a audiencia (lancamento, serie, etc.) |

## Preconditions

- [ ] Produto/servico claramente definido (o que e, pra quem e, qual resultado entrega)
- [ ] Tipo de perfil definido (personal vs agency muda a abordagem)
- [ ] Publico-alvo especificado (nao pode ser "todo mundo")
- [ ] Se ha provas sociais, ter depoimentos/resultados prontos para usar
- [ ] Se ha urgencia, ser urgencia REAL (nao inventada)

## Steps

### Step 1: Mapear Estrategia de Venda (@icaro-de-carvalho — 10 min)

1. **Definir a estrategia da sequencia:**

   ```yaml
   estrategia:
     produto: "{o que esta vendendo}"
     publico: "{pra quem}"
     transformacao: "{de X para Y — o que muda na vida da pessoa}"
     preco: "{valor ou faixa}"
     principal_objecao: "{o que mais impede a compra}"
     prova_mais_forte: "{melhor depoimento/resultado}"
     urgencia: "{elemento real de urgencia}"
     destino_cta: "{link|dm|whatsapp|site}"
     tom: "{urgente|educativo|storytelling|direto}"
     quantidade_stories: {10-15}
   ```

2. **Framework de sequencia persuasiva (Arco de Venda):**

   ```
   FASE 1: ABERTURA (Stories 1-3)
   → Conectar emocionalmente. Identificar a dor. Gerar "sou eu".

   FASE 2: DESENVOLVIMENTO (Stories 4-7)
   → Apresentar a solucao. Mostrar prova. Construir desejo.

   FASE 3: OBJECOES (Stories 8-10)
   → Antecipar e destruir objecoes. Reduzir risco percebido.

   FASE 4: FECHAMENTO (Stories 11-15)
   → CTA direto. Urgencia. Caminho claro para comprar.
   ```

3. **Mapa emocional da sequencia:**

   | Story | Emocao Alvo | Transicao |
   |-------|-----------|-----------|
   | 1-3 | Identificacao → Dor | "Isso e voce" → "Isso doi" |
   | 4-5 | Curiosidade → Esperanca | "Existe solucao" → "Funciona" |
   | 6-7 | Desejo → Confianca | "Quero isso" → "Posso confiar" |
   | 8-10 | Seguranca → Urgencia | "Nao tenho risco" → "Preciso agir" |
   | 11-15 | Decisao → Acao | "Decidi" → "Vou fazer agora" |

### Step 2: Escrever Fase 1 — Abertura (Stories 1-3) (@icaro-de-carvalho — 10 min)

**Objetivo:** Parar o tap. Fazer a pessoa pensar "isso e pra mim". Criar conexao emocional.

#### Story 1 — O Gancho

```yaml
story_1:
  tipo: "texto|imagem|video"
  objetivo: "Parar o swipe e prender atencao"
  copy: |
    {Texto principal — curto, impactante}
    {Maximo 3 linhas}
    {Pode ser pergunta, declaracao, situacao}
  visual: "{descricao do que aparece — fundo, imagem, video}"
  engagement_tool: "none" # Story 1 nao precisa de ferramenta
  design_notes: "{fonte grande, fundo X, posicao do texto}"
  exemplo_copy: |
    "Voce ja sentiu que faz tudo certo
    mas os resultados nao vem?"
```

**Formulas de abertura para Story 1:**

| Formula | Exemplo | Quando Usar |
|---------|---------|-------------|
| Pergunta de dor | "Cansado de X sem conseguir Y?" | Produto que resolve problema |
| Situacao relatable | "Voce: acorda, trabalha 12h, e o resultado..." | Identificacao |
| Declaracao controversa | "A maioria das pessoas faz X errado" | Autoridade |
| Confissao | "Vou te contar algo que ninguem fala sobre X" | Storytelling |
| Resultado chocante | "Meu cliente saiu de R$5K pra R$50K em 90 dias" | Prova social |

#### Story 2 — A Dor (Aprofundar)

```yaml
story_2:
  tipo: "texto|video (talking head curto)"
  objetivo: "Aprofundar a dor. Fazer a pessoa sentir o problema"
  copy: |
    {Descrever a dor em detalhes}
    {Consequencias de NAO resolver}
    {Empatia — 'eu ja passei por isso' se personal}
  visual: "{descricao}"
  engagement_tool: "enquete"
  enquete:
    pergunta: "{pergunta que valida a dor}"
    opcao_1: "{ex: 'Ja passei por isso'}"
    opcao_2: "{ex: 'To passando agora'}"
  design_notes: "{notas}"
```

#### Story 3 — A Identificacao

```yaml
story_3:
  tipo: "texto|video"
  objetivo: "Confirmar que a pessoa esta no lugar certo"
  copy: |
    {Se voce [situacao], esse story e pra voce}
    {Lista de sintomas/sinais — a pessoa se reconhece}
  visual: "{descricao}"
  engagement_tool: "slider_emoji"
  slider:
    pergunta: "De 0 a 10, quanto isso te descreve?"
    emoji: "{emoji relevante}"
  design_notes: "{notas}"
```

### Step 3: Escrever Fase 2 — Desenvolvimento (Stories 4-7) (@icaro-de-carvalho — 10 min)

**Objetivo:** Apresentar a solucao. Construir desejo. Mostrar provas.

#### Story 4 — A Transicao

```yaml
story_4:
  tipo: "texto|video"
  objetivo: "Transicao da dor para a esperanca"
  copy: |
    {E se eu te dissesse que existe um caminho?}
    {Introduzir a possibilidade de mudanca}
    {Sem revelar o produto ainda — manter curiosidade}
  visual: "{descricao}"
  engagement_tool: "none"
  design_notes: "{notas}"
```

#### Story 5 — A Solucao (Revelar)

```yaml
story_5:
  tipo: "texto|imagem|video"
  objetivo: "Apresentar o produto/servico como a solucao"
  copy: |
    {Apresentar o produto de forma clara}
    {O que e + o que faz + pra quem e}
    {Foco no BENEFICIO, nao na feature}
  visual: "{mockup do produto, foto do servico, screenshot}"
  engagement_tool: "none"
  design_notes: "{mostrar o produto visualmente}"
```

#### Story 6 — A Prova 1

```yaml
story_6:
  tipo: "imagem|video (depoimento)"
  objetivo: "Prova social — depoimento/resultado"
  copy: |
    {Depoimento de cliente/aluno}
    {Resultado especifico com numeros}
    {Nome e foto se possivel}
  visual: "{screenshot de depoimento, antes/depois, print}"
  engagement_tool: "none"
  design_notes: "{autenticidade — print real, nao arte polida}"
```

#### Story 7 — A Prova 2 + Beneficios

```yaml
story_7:
  tipo: "texto|video"
  objetivo: "Mais provas + listar beneficios-chave"
  copy: |
    {Segundo depoimento ou resultado}
    {OU lista de beneficios (3-5 bullets)}
    {Cada beneficio = transformacao, nao feature}
  visual: "{descricao}"
  engagement_tool: "caixinha_perguntas"
  caixinha:
    texto: "Qual sua maior duvida sobre {produto}?"
  design_notes: "{notas}"
```

### Step 4: Escrever Fase 3 — Objecoes (Stories 8-10) (@icaro-de-carvalho — 10 min)

**Objetivo:** Antecipar e destruir objecoes. Reduzir risco. Construir confianca.

#### Story 8 — Objecao de Preco

```yaml
story_8:
  tipo: "texto|video"
  objetivo: "Tratar objecao de preco / investimento"
  copy: |
    {Reframear preco como investimento}
    {Comparar com custo de NAO resolver}
    {Ou dividir: 'menos de R$X por dia'}
    {Ou ROI: 'meus clientes recuperam em Y dias'}
  visual: "{descricao}"
  engagement_tool: "enquete"
  enquete:
    pergunta: "{pergunta que reframe a objecao}"
    opcao_1: "{opcao positiva}"
    opcao_2: "{opcao que questiona}"
  design_notes: "{notas}"
```

#### Story 9 — Objecao de Confianca/Risco

```yaml
story_9:
  tipo: "texto|video"
  objetivo: "Reduzir risco percebido"
  copy: |
    {Garantia (se houver)}
    {Politica de devolucao/reembolso}
    {Suporte/acompanhamento incluido}
    {Tempo de mercado / credenciais}
  visual: "{descricao}"
  engagement_tool: "none"
  design_notes: "{notas}"
```

#### Story 10 — Objecao de Tempo/Momento

```yaml
story_10:
  tipo: "texto|video"
  objetivo: "Tratar 'nao e o momento certo'"
  copy: |
    {O momento perfeito nao existe}
    {Custo de esperar: cada dia sem resolver = X perdido}
    {Transicao para urgencia}
  visual: "{descricao}"
  engagement_tool: "quiz"
  quiz:
    pergunta: "Qual dessas frases voce ja disse?"
    opcoes:
      - "Vou comecar segunda"
      - "Mes que vem eu vejo"
      - "Quando tiver mais dinheiro"
      - "Todas as acima" # resposta "certa" com tom humoristico
  design_notes: "{notas}"
```

### Step 5: Escrever Fase 4 — Fechamento (Stories 11-15) (@icaro-de-carvalho + @leandro-ladeira — 10 min)

**Objetivo:** CTA direto. Urgencia real. Facilitar a acao. Fechar a venda.

#### Story 11 — Resumo da Oferta

```yaml
story_11:
  tipo: "texto|imagem"
  objetivo: "Resumir tudo: o que e, o que inclui, quanto custa"
  copy: |
    {Nome do produto}
    {3-5 bullets do que esta incluido}
    {Preco (com desconto se houver)}
    {Condicoes de pagamento}
  visual: "{card clean com informacoes organizadas}"
  engagement_tool: "none"
  design_notes: "{design limpo, legivel, preco em destaque}"
```

#### Story 12 — Urgencia (se aplicavel)

```yaml
story_12:
  tipo: "texto|video"
  objetivo: "Criar urgencia REAL"
  copy: |
    {Elemento de urgencia}
    {Vagas: 'Restam X vagas' / Prazo: 'Ate dia X' / Desconto: 'Preco sobe dia X'}
    {IMPORTANTE: urgencia REAL, nao inventada}
  visual: "{descricao}"
  engagement_tool: "contagem_regressiva" # se prazo
  contagem:
    evento: "{nome do evento}"
    data_fim: "{data/hora limite}"
  design_notes: "{notas}"
```

#### Story 13 — CTA Principal

```yaml
story_13:
  tipo: "texto|video (talking head — olho no olho)"
  objetivo: "CTA direto — dizer exatamente o que fazer"
  copy: |
    {CTA claro e direto}
    {Ex: 'Clica no link da bio agora'}
    {Ex: 'Manda QUERO no meu DM'}
    {Ex: 'Chama no WhatsApp — link aqui embaixo'}
  visual: "{seta apontando pro link/botao}"
  engagement_tool: "link" # ou sticker de DM
  link:
    url: "{url do produto/checkout}"
    texto_botao: "{texto do sticker de link}"
  design_notes: "{seta visual, destaque no CTA}"
```

#### Story 14 — Reforco (para quem hesitou)

```yaml
story_14:
  tipo: "texto|video"
  objetivo: "Ultimo empurrao — pra quem quase clicou mas nao clicou"
  copy: |
    {Reforcar a transformacao}
    {Daqui a 30 dias voce vai estar em um desses lugares:}
    {1. No mesmo lugar de hoje}
    {2. Ja tendo resultado com {produto}}
    {A escolha e sua.}
  visual: "{descricao}"
  engagement_tool: "link" # repetir link
  link:
    url: "{url}"
    texto_botao: "{texto}"
  design_notes: "{notas}"
```

#### Story 15 — Encerramento

```yaml
story_15:
  tipo: "texto|video (curto)"
  objetivo: "Agradecer + deixar porta aberta"
  copy: |
    {Agradecer por assistir}
    {Se ainda tem duvida, pode me chamar}
    {Estou aqui pra te ajudar}
    {Ultimo CTA suave}
  visual: "{descricao}"
  engagement_tool: "caixinha_perguntas" # captar duvidas remanescentes
  caixinha:
    texto: "Ficou com alguma duvida? Pergunta aqui"
  design_notes: "{tom acolhedor, nao agressivo}"
```

### Step 6: Revisao de Fluxo e Coerencia (@icaro-de-carvalho — 5 min)

1. **Verificar transicoes entre stories:**

   | De → Para | Transicao Natural? | Emocao Progressiva? |
   |-----------|-------------------|-------------------|
   | Story 1 → 2 | Y/N | {emocao 1 → emocao 2} |
   | Story 2 → 3 | Y/N | {emocao 2 → emocao 3} |
   | Story 3 → 4 | Y/N | {emocao 3 → emocao 4} |
   | ... | ... | ... |

2. **Carregar checklist:** `squads/squad-conteudo/checklists/stories-checklist.md`

3. **Validacao do fluxo:**

   | Criterio | Check | Status |
   |----------|-------|--------|
   | Story 1 para o swipe? | Y/N | |
   | Arco emocional progressivo (dor → solucao → confianca → acao)? | Y/N | |
   | Pelo menos 3 ferramentas de engajamento usadas? | Y/N | |
   | Objecoes principais tratadas? | Y/N | |
   | CTA claro e aparece pelo menos 2 vezes (story 13 + 14)? | Y/N | |
   | Prova social incluida? | Y/N | |
   | Urgencia e REAL (nao fake)? | Y/N | |
   | Funciona para quem entra no meio (story 7+)? | Y/N | |
   | Tom adequado ao perfil (personal vs agency)? | Y/N | |
   | Cada story tem max 3 linhas de texto? | Y/N | |

4. **Entregar sequencia final formatada:**

   ```markdown
   ## Sequencia de Stories de Venda — {produto}
   **Perfil:** {personal|agency}
   **Produto:** {produto}
   **Publico:** {publico}
   **Total de Stories:** {numero}
   **Criador:** Icaro de Carvalho (Content Lab Squad)

   ---

   {SEQUENCIA COMPLETA — story por story com todos os campos}

   ---

   ## Resumo do Fluxo
   Abertura (1-3) → Desenvolvimento (4-7) → Objecoes (8-10) → Fechamento (11-15)

   ## Ferramentas de Engajamento Usadas
   - Story {N}: {ferramenta}
   - Story {N}: {ferramenta}
   ...

   ## Notas para o Criador
   - {nota 1}
   - {nota 2}
   ```

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Sequencia completa | Entregue diretamente | 10-15 stories com copy, visual e engagement tools |
| Mapa emocional | Dentro da entrega | Progressao emocional story a story |
| Ferramentas de engajamento | Dentro da entrega | Enquetes, quizzes, sliders por story |
| Notas para o criador | Dentro da entrega | Orientacoes de producao e postagem |

## Validation

- [ ] Sequencia tem entre 10 e 15 stories
- [ ] 4 fases presentes: Abertura, Desenvolvimento, Objecoes, Fechamento
- [ ] Story 1 para o swipe com gancho forte
- [ ] Progressao emocional coerente (dor → esperanca → desejo → confianca → acao)
- [ ] Produto/servico apresentado com foco em BENEFICIOS (nao features)
- [ ] Pelo menos 2 provas sociais incluidas (depoimentos, resultados, numeros)
- [ ] Pelo menos 3 objecoes tratadas (preco, confianca, momento)
- [ ] Minimo 3 ferramentas de engajamento usadas (enquete, quiz, slider, caixinha)
- [ ] CTA claro e especifico aparece pelo menos 2 vezes
- [ ] Link/sticker de acao incluido nos stories de CTA
- [ ] Urgencia real (se usada) — nao e falsa escassez
- [ ] Cada story tem max 3 linhas de texto (legibilidade mobile)
- [ ] Sequencia funciona parcialmente (quem entra no meio ainda entende)
- [ ] Tom adequado ao tipo de perfil (personal vs agency)
- [ ] Checklist de stories preenchido
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Stories de Venda Task v1.0*
