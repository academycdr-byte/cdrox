# Task: Criar Stories para Instagram

**Task ID:** criar-stories
**Version:** 1.0
**Executor:** @rafael-kiso (primary — estrategia e cadencia) + @leandro-ladeira (copy) + @brendan-kane (hooks visuais) + @icaro-de-carvalho (sequencias de venda)
**Purpose:** Gerar Stories completos e prontos para publicacao — com roteiro exato, tipo de midia (foto/video), copy, elementos de interacao (enquete/quiz/slider/pergunta), direcao visual e CTA — para ambos os perfis (@ivanfurtado.cdr e @cdrgroup.assessoria), usando elicitacao interativa para entender o contexto do dia
**Squad:** squad-conteudo

---

## Overview

Este e o workflow interativo do dia a dia de Stories. Funciona por perguntas: voce roda o comando, responde o contexto, e recebe Stories prontos pra postar.

**3 modos de uso:**
1. **Plano do dia** — "O que postar hoje?" (sugere baseado no dia da semana)
2. **Refinar ideia** — "Tenho uma ideia, me ajuda a transformar em Stories"
3. **Sequencia tematica** — "Quero fazer uma sequencia sobre X"

**Cadencia semanal embutida (CDR Strategy):**

| Dia | @ivanfurtado.cdr | @cdrgroup.assessoria |
|-----|-------------------|---------------------|
| **Segunda** | Bastidores — inicio da semana, rotina, motivacao | Bastidores CDR — rituais da equipe |
| **Terca** | Opiniao / hot take sobre o mercado | Dica rapida / micro-educacao |
| **Quarta** | Storytelling — experiencia pessoal, aprendizado | Case rapido / print de resultado |
| **Quinta** | Conteudo espontaneo / trend / responder DMs | Opiniao mercado + caixinha de pergunta |
| **Sexta** | Bastidores + CTA de fim de semana | Bastidores da semana + CTA (DM keyword) |
| **Sabado** | Lifestyle CEO / familia / lado humano | — (nao posta) |
| **Domingo** | Reflexao / preparacao da semana | — (nao posta) |

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `mode` | enum | Yes | plano-do-dia, refinar-ideia, sequencia-tematica |
| `profile` | enum | Yes | ivan, cdr, ambos |
| `context` | string | No | Contexto livre: o que aconteceu hoje, ideia que teve, evento, resultado |
| `day_of_week` | enum | Auto | Detectado automaticamente. Afeta sugestao de tema |
| `stories_count` | int | No | Quantidade desejada (default: 5 pra dia normal, 10-15 pra sequencia de venda) |
| `sell_mode` | boolean | No | Se true, aplica framework IPVA de venda (default: false) |
| `feed_post_today` | string | No | Se tem post no feed hoje, coordenar Stories com ele |
| `dm_keyword` | string | No | Keyword de DM pro CTA (DIAGNOSTICO, RESULTADO, CDR, CHECKLIST, MARGEM, DASHBOARD, ESCALAR) |

## Preconditions

- [ ] Perfil definido (ivan, cdr ou ambos)
- [ ] Modo definido (plano do dia, refinar ideia ou sequencia)
- [ ] Se modo refinar-ideia: contexto fornecido

---

## Steps

### Step 0: Elicitacao Inicial (@squad-conteudo-chief — 2 min)

**Perguntas obrigatorias (interativas):**

```yaml
elicitacao:
  pergunta_1:
    texto: "Pra qual perfil sao os Stories de hoje?"
    opcoes:
      - "@ivanfurtado.cdr (pessoal do Ivan)"
      - "@cdrgroup.assessoria (agencia CDR)"
      - "Ambos"
    bloqueante: true

  pergunta_2:
    texto: "Como quer usar o workflow hoje?"
    opcoes:
      - "Plano do dia — me sugere o que postar baseado no dia da semana"
      - "Tenho uma ideia — quero refinar e transformar em Stories"
      - "Sequencia tematica — quero criar uma sequencia sobre um tema especifico"
    bloqueante: true

  pergunta_3:
    texto: "Tem algum contexto especial hoje?"
    exemplos:
      - "Fechamos um cliente novo"
      - "ROAS de um cliente bateu recorde"
      - "Estou no escritorio gravando Reels"
      - "Dia de resultado mensal"
      - "Nao, dia normal"
    bloqueante: false

  pergunta_4:
    texto: "Tem post no feed hoje? (pra coordenar os Stories)"
    opcoes:
      - "Sim — [qual post]"
      - "Nao"
    bloqueante: false

  pergunta_5_se_refinar:
    texto: "Qual a sua ideia? Me conta com suas palavras — pode ser uma frase, um tema, um acontecimento"
    bloqueante: true
    apenas_se: "mode == refinar-ideia"

  pergunta_6_se_sequencia:
    texto: "Qual o tema da sequencia? E qual o objetivo — educar, vender, engajar?"
    bloqueante: true
    apenas_se: "mode == sequencia-tematica"
```

---

### Step 1: Estrategia do Dia (@rafael-kiso — 5 min)

**Baseado nas respostas, definir:**

```yaml
estrategia:
  perfil: "{ivan|cdr|ambos}"
  modo: "{plano-do-dia|refinar-ideia|sequencia-tematica}"
  dia_semana: "{segunda|terca|...|domingo}"
  tema_sugerido: "{baseado na cadencia semanal}"
  quantidade_stories: "{3-8 para dia normal, 10-15 para sequencia}"
  tom:
    ivan: "Informal, pessoal, espontaneo, sem roteiro rigido"
    cdr: "Consultivo, educativo, profissional mas humano"
  objetivo_primario: "{engajar|educar|vender|humanizar|provocar}"
  coordenacao_feed: "{se tem post no feed, complementar}"
  interacao_minima: "50% dos Stories devem ter elemento interativo"
```

**Regras de cadencia (aplicar automaticamente baseado no dia):**

```yaml
cadencia_semanal:
  segunda:
    ivan:
      tema: "Bastidores — inicio da semana"
      sugestoes:
        - "Rotina de segunda: o que ta na agenda"
        - "Meta da semana (pessoal ou CDR)"
        - "Reflexao sobre a semana passada"
      interacao: "Enquete (Voce tambem comeca a semana assim?)"
    cdr:
      tema: "Bastidores CDR — ritual de segunda"
      sugestoes:
        - "Equipe revisando contas dos clientes"
        - "Dashboard de segunda (metricas da semana)"
        - "Reuniao de alinhamento"
      interacao: "Enquete (Voce revisa suas campanhas toda segunda?)"

  terca:
    ivan:
      tema: "Opiniao forte / hot take"
      sugestoes:
        - "Algo que viu no mercado e discorda"
        - "Conselho contraintuitivo"
        - "Desafiar crenca comum do nicho"
      interacao: "Caixinha de pergunta ou enquete polemico"
    cdr:
      tema: "Dica rapida / micro-educacao"
      sugestoes:
        - "1 metrica que voce deveria olhar todo dia"
        - "Erro comum em contas de ads"
        - "Quiz sobre conceito tecnico"
      interacao: "Quiz (3 opcoes)"

  quarta:
    ivan:
      tema: "Storytelling — experiencia pessoal"
      sugestoes:
        - "Algo que aprendeu essa semana"
        - "Erro que cometeu e o que aprendeu"
        - "Historia de bastidores de um resultado"
      interacao: "Slider emoji (de 0 a 10, ja passou por isso?)"
    cdr:
      tema: "Case rapido / resultado de cliente"
      sugestoes:
        - "Print de dashboard com resultado"
        - "Antes/depois de uma conta"
        - "Depoimento de cliente (se tiver)"
      interacao: "Slider emoji (de 0 a 10, como ta o ROAS da sua loja?)"

  quinta:
    ivan:
      tema: "Conteudo espontaneo / responder DMs"
      sugestoes:
        - "Responder perguntas que recebeu por DM"
        - "Reagir a uma trend do mercado"
        - "Mostrar algo que ta fazendo no momento"
      interacao: "Caixinha de pergunta (manda sua duvida)"
    cdr:
      tema: "Opiniao de mercado + caixinha"
      sugestoes:
        - "Tendencia que esta vendo nas contas"
        - "O que mudou no Meta Ads essa semana"
        - "Previsao ou analise de mercado"
      interacao: "Caixinha (manda sua duvida sobre trafego pago)"

  sexta:
    ivan:
      tema: "Bastidores + CTA de fim de semana"
      sugestoes:
        - "Resumo da semana (o que fez, o que aprendeu)"
        - "Algo pessoal pra fim de semana"
        - "CTA leve (DM, link, ou so engajamento)"
      interacao: "Link/DM ou enquete (o que voce vai fazer no fim de semana?)"
    cdr:
      tema: "Bastidores da semana + CTA"
      sugestoes:
        - "X contas otimizadas essa semana"
        - "Y campanhas lancadas"
        - "CTA: DM DIAGNOSTICO pra analise gratuita"
      interacao: "Link/DM (DM DIAGNOSTICO)"

  sabado:
    ivan:
      tema: "Lifestyle CEO / familia"
      sugestoes:
        - "Momento com o filho"
        - "Passeio, lazer, algo humano"
        - "Reflexao pessoal sobre a jornada"
      interacao: "Opcional — pode ser so conteudo visual"
    cdr:
      tema: "— (nao posta no sabado)"

  domingo:
    ivan:
      tema: "Reflexao / preparacao da semana"
      sugestoes:
        - "O que vai focar na semana que vem"
        - "Reflexao sobre a jornada"
        - "Antecipacao de conteudo (teaser de post)"
      interacao: "Enquete (pronto pra semana?)"
    cdr:
      tema: "— (nao posta no domingo)"
```

---

### Step 2: Gerar Ideias de Stories (@rafael-kiso + @brendan-kane — 5 min)

**Gerar 3-5 opcoes de Stories baseadas no contexto:**

```yaml
ideias:
  opcao_1:
    titulo: "{titulo descritivo}"
    tipo: "{bastidores|dica|case|opiniao|venda|lifestyle|storytelling}"
    formato_midia: "{video-selfie|foto|video-tela|texto-fundo|repost}"
    stories_count: "{3-8}"
    resumo: "{1 frase do que e}"
    interacao: "{enquete|quiz|slider|pergunta|link|dm}"

  opcao_2: ...
  opcao_3: ...
```

**Apresentar as opcoes ao usuario e perguntar:**

```yaml
elicitacao:
  pergunta: "Qual dessas opcoes voce quer? (ou combina, ou sugere outra)"
  permite_combinar: true
  permite_sugerir_outra: true
```

---

### Step 3: Produzir Stories Completos (@leandro-ladeira + @brendan-kane — 10 min)

**Para CADA Story da sequencia, entregar:**

```yaml
story_template:
  story_numero: "{1, 2, 3...}"
  tipo_midia: "{video-selfie|foto|foto-com-texto|video-tela|texto-fundo-colorido|repost}"
  duracao: "{se video: 5-15 segundos}"

  # Se VIDEO:
  roteiro_video:
    o_que_falar: |
      "{texto exato que o Ivan/equipe deve falar — coloquial, natural}"
    tom: "{casual|energetico|serio|provocativo|empolgado}"
    cenario: "{selfie no escritorio|home office|externo|carro|andando}"
    dica_gravacao: "{olha pra camera|mostra a tela|grava andando}"

  # Se FOTO:
  foto:
    descricao: "{o que fotografar ou que tipo de imagem usar}"
    exemplo: "{print do dashboard|selfie no escritorio|foto do filho|screenshot de resultado}"

  # Se TEXTO EM FUNDO:
  texto_fundo:
    texto: "{texto exato que aparece no Story}"
    cor_fundo: "{#0A0A0A (escuro)|#A8D600 (verde CDR)|branco|cor quente}"
    tipografia: "Grande, legivel, sem fonte cursiva"

  # COPY SOBREPOSTA (texto na tela em qualquer formato):
  texto_na_tela: "{texto curto que aparece sobre a midia — max 2 linhas}"

  # INTERACAO:
  interacao:
    tipo: "{enquete|quiz|slider|pergunta|link|dm|nenhum}"
    conteudo:
      # Se enquete:
      pergunta: "{pergunta}"
      opcao_1: "{opcao 1}"
      opcao_2: "{opcao 2}"
      # Se quiz:
      pergunta: "{pergunta}"
      opcoes: ["{A}", "{B}", "{C}"]
      resposta_certa: "{letra}"
      # Se slider:
      pergunta: "{pergunta}"
      emoji: "{emoji do slider}"
      # Se pergunta:
      texto: "{texto da caixinha}"
      # Se link:
      url: "{url}"
      texto_sticker: "{texto do sticker de link}"
      # Se dm:
      texto_cta: "{manda DM com KEYWORD}"

  # CONTEXTO:
  transicao_anterior: "{como esse Story conecta com o anterior}"
  objetivo: "{o que esse Story especifico esta fazendo na sequencia}"
```

**Regras de producao:**

```yaml
regras:
  geral:
    - "Maximo 8 Stories por sequencia normal (apos o 5o, audiencia cai)"
    - "Maximo 15 Stories para sequencia de venda (framework IPVA)"
    - "Minimo 50% dos Stories devem ter elemento interativo"
    - "NUNCA postar Story passivo (sem interacao, sem texto, sem CTA)"
    - "Stories verticais (9:16), nunca cortados"
    - "Texto na tela: max 2 linhas, fonte grande, legivel no celular"

  ivan:
    - "Tom INFORMAL — fala como fala no dia a dia (cara, mano, tipo, sacou)"
    - "Pode ser lo-fi (camera do celular, sem edicao) — Stories nao precisam ser produzidos"
    - "SEMPRE olhar pra camera quando gravar video-selfie"
    - "Pode usar humor, ironia, provocacao"
    - "Nao precisa de script rigido — escrever bullets do que falar, nao texto decorado"

  cdr:
    - "Tom CONSULTIVO — fala como agencia especialista"
    - "Preferir prints reais, dados, dashboards"
    - "Visual com paleta CDR (fundo escuro #0A0A0A, verde #A8D600)"
    - "Pode usar templates de Stories com identidade CDR"
    - "CTA sempre com DM keyword quando possivel"
```

---

### Step 4: Sequencia de Venda — Framework IPVA (condicional)

**Ativar APENAS quando `sell_mode: true` ou usuario pedir sequencia de venda.**

**Executor:** @icaro-de-carvalho (primary) + @leandro-ladeira (CTAs)

```yaml
framework_ipva:
  descricao: "Sequencia persuasiva de 10-15 Stories para venda"

  fases:
    identificacao:
      stories: "1-3"
      objetivo: "Conectar emocionalmente. Apresentar a dor. Gerar 'sou eu'."
      exemplo_ivan: "Voce ja escalou orcamento e o ROAS despencou? Ja aconteceu comigo..."
      exemplo_cdr: "80% das contas que a CDR audita tem esse mesmo problema..."
      interacao: "Enquete (ja passou por isso? Sim/Nao)"

    prova:
      stories: "4-7"
      objetivo: "Mostrar que existe solucao. Provar com dados/cases."
      exemplo_ivan: "Olha o que fiz com esse cliente em 60 dias: [print dashboard]"
      exemplo_cdr: "Case real: conta que tava com ROAS 1.5, ajustamos em 2 semanas: [dados]"
      interacao: "Slider emoji (de 0 a 10, como ta sua operacao?)"

    visao:
      stories: "8-10"
      objetivo: "Pintar cenario ideal. Quebrar objecoes."
      exemplo_ivan: "Imagina ter um ROAS estavel de 5x enquanto escala budget sem medo..."
      exemplo_cdr: "Dashboard que voce abre toda segunda e sabe exatamente onde ta cada real..."
      interacao: "Quiz (quanto voce investe? A: <5k, B: 5-15k, C: >15k)"

    acao:
      stories: "11-15"
      objetivo: "CTA direto. Urgencia real. Caminho claro."
      exemplo_ivan: "Manda DM com DIAGNOSTICO que eu mesmo olho sua conta"
      exemplo_cdr: "DM DIAGNOSTICO = auditoria gratuita. Sem compromisso."
      interacao: "Link ou DM (sticker de acao)"
      urgencia: "So se for urgencia REAL (vagas, prazo). Nunca inventar."
```

---

### Step 5: Review e Entrega (@squad-conteudo-chief — 3 min)

**Checklist de qualidade antes de entregar:**

```yaml
checklist:
  estrutura:
    - "Quantidade de Stories dentro do limite (max 8 normal, 15 venda)?"
    - "Pelo menos 50% tem elemento interativo?"
    - "Transicoes entre Stories fazem sentido?"
    - "Tom de voz correto pro perfil (Ivan=informal, CDR=consultivo)?"

  conteudo:
    - "Cada Story tem objetivo claro?"
    - "Textos na tela sao curtos e legiveis?"
    - "CTA final e claro e acionavel?"
    - "Se tem video, roteiro ta natural (nao decorado)?"

  tecnico:
    - "Formato vertical (9:16) indicado?"
    - "Se foto, descricao clara do que fotografar?"
    - "Se video, cenario e tom definidos?"
    - "DM keyword correta (se aplicavel)?"

  coordenacao:
    - "Stories complementam post do feed (se houver)?"
    - "Nao duplica conteudo do feed?"
    - "Cross-promotion entre perfis (se ambos)?"
```

**Formato de entrega final:**

```
## Stories de [dia] — @[perfil]

### Story 1/[total]
**Tipo:** [video-selfie / foto / texto-fundo]
**O que fazer:** [instrucao clara e direta]
**Falar/Escrever:** "[texto exato]"
**Interacao:** [enquete: pergunta + opcoes / quiz / slider / nenhum]
**Dica:** [dica pratica de execucao]

### Story 2/[total]
...

---

**Resumo:** [total] Stories | [X] com interacao | CTA: [keyword] | Tempo estimado: [X min]
```

---

## Outputs

| Output | Formato | Descricao |
|--------|---------|-----------|
| Stories completos | Texto estruturado | Cada Story com tipo de midia, copy, interacao, direcao visual |
| Roteiro de video | Texto com bullets | O que falar em cada video-selfie (nao script decorado) |
| Direcao de foto | Descricao | O que fotografar ou que print usar |
| Sequencia de venda | IPVA framework | 10-15 Stories com arco persuasivo (quando sell_mode) |

---

## Validation Criteria

- [ ] Modo de uso definido (plano do dia, refinar ideia, sequencia)
- [ ] Perfil definido (ivan, cdr ou ambos)
- [ ] Quantidade de Stories entre 3 e 15
- [ ] Pelo menos 50% com elemento interativo
- [ ] Tom de voz correto pro perfil
- [ ] CTA claro no ultimo Story
- [ ] Se sequencia de venda, framework IPVA aplicado
- [ ] Se post no feed hoje, Stories complementam (nao duplicam)
- [ ] Roteiro de video em formato bullet (nao texto decorado)
- [ ] Entrega no formato padrao (Story X/Y com todos os campos)

---

## Exemplos de Uso

### Exemplo 1: Plano do dia (segunda, Ivan)
```
Usuario: /squadConteudo:tasks:criar-stories
Bot: Pra qual perfil?
Usuario: Ivan
Bot: Como quer usar hoje?
Usuario: Plano do dia
Bot: Contexto especial?
Usuario: Acabei de fechar um cliente novo, to empolgado
Bot: [Gera 5 Stories de bastidores + celebracao + CTA leve]
```

### Exemplo 2: Refinar ideia (CDR)
```
Usuario: /squadConteudo:tasks:criar-stories
Bot: Pra qual perfil?
Usuario: CDR
Bot: Como quer usar hoje?
Usuario: Tenho uma ideia
Bot: Qual a ideia?
Usuario: Quero mostrar o dashboard que a gente usa pra acompanhar os clientes
Bot: [Gera 5 Stories com prints, explicacao, quiz e CTA DM DASHBOARD]
```

### Exemplo 3: Sequencia de venda (Ivan)
```
Usuario: /squadConteudo:tasks:criar-stories
Bot: Pra qual perfil?
Usuario: Ivan
Bot: Como quer usar hoje?
Usuario: Sequencia tematica — quero vender diagnostico
Bot: [Ativa IPVA, gera 12 Stories com arco de venda completo]
```

---

*Squad Conteudo — Criar Stories Task v1.0*
*Agentes: rafael-kiso (estrategia) + leandro-ladeira (copy) + brendan-kane (hooks) + icaro-de-carvalho (venda)*
