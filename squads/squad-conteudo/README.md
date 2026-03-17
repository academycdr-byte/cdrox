# Squad Conteúdo

**Criação de Conteúdo Estratégico para Instagram**

Version: 1.0.0 | Type: Specialist | Entry Agent: squad-conteudo-chief

---

## 1. Overview

Squad Conteúdo é um squad de 9 agentes especialistas em criação de conteúdo estratégico para Instagram. Cada agente é modelado a partir de um especialista real com frameworks documentados, produzindo outputs baseados em metodologias estabelecidas — não conselhos genéricos de "poste com consistência".

### Filosofia

Squad Conteúdo opera em três princípios:

1. **Expert-Driven Output** -- Cada agente encarna um especialista reconhecido (Rafael Kiso para estratégia, Leandro Ladeira para copy, Paulo Cuenca para roteiros, etc.). O output reflete a profundidade, vocabulário e frameworks do especialista real.

2. **Contexto Dual** -- Opera simultaneamente com dois contextos (perfil pessoal @ivanfurtado.cdr + perfil de agência @cdrgroup.assessoria), ajustando tom, formato e abordagem automaticamente. Pessoa atrai, empresa converte.

3. **Conteúdo como Sistema** -- Conteúdo não é inspiração, é processo. Calendário editorial, banco de roteiros, templates reutilizáveis, checklists de qualidade. Produtividade sem depender de criatividade momentânea.

### O que torna o Squad Conteúdo único

- **9 agentes especialistas** cobrindo todo o ciclo de produção de conteúdo para Instagram
- **10 tasks executáveis** cobrindo diagnóstico, planejamento, copywriting, roteiros, Stories, autoridade, escala e crescimento
- **4 workflows multi-fase** com checkpoints e quality gates
- **4 checklists de validação** (caption, roteiro, Stories, calendário)
- **5 templates** para outputs padronizados e profissionais
- **11 perfis de referência analisados** (5 pessoais + 6 de agência) com padrões extraídos
- **Contexto dual nativo** (pessoal + agência) com ajuste automático de tom
- **Independência total** -- sem banco de dados, sem APIs obrigatórias, funciona para qualquer perfil Instagram

### Compatibilidade

- Funciona para qualquer perfil Instagram (pessoal, empresa, e-commerce, serviço)
- Otimizado para o nicho de assessorias de performance e e-commerce
- Integra com CDR Design Squad para criação visual (opcional)
- Integra com Meta Ads Squad para coordenação orgânico + pago (opcional)
- Integra com Apify MCP para scraping de perfis de referência (opcional)
- Totalmente compatível com AIOS/AIOX framework

---

## 2. Quick Start

### Ativar o Squad

```
@squad-conteudo-chief
```

O orchestrator vai rotear seu pedido para o(s) agente(s) mais adequado(s) com base na task.

### Comandos Principais

| Comando | Descrição | Workflow |
|---------|-----------|----------|
| `*diagnostico` | Diagnóstico completo do perfil Instagram | -- |
| `*calendario` | Criar calendário editorial mensal | planejamento-mensal |
| `*caption` | Escrever caption para post | criacao-conteudo |
| `*roteiro` | Criar roteiro de Reels | criacao-conteudo |
| `*serie` | Planejar série de conteúdo recorrente | serie-conteudo |
| `*stories-venda` | Criar sequência de Stories para venda | -- |
| `*crescimento` | Plano de crescimento orgânico | growth-plan |
| `*escalar` | Estratégia de escala de produção | -- |
| `*autoridade` | Plano de construção de autoridade | -- |
| `*audit-conteudo` | Auditoria de conteúdo existente | -- |

### Ativação Direta de Agente

Você pode ativar qualquer agente diretamente para trabalho focado:

```
@rafael-kiso        # Estratégia e diagnóstico de conteúdo
@leandro-ladeira    # Copywriting direto, CTAs matadores
@brendan-kane        # Hooks virais, formatos de retenção
@paulo-cuenca        # Roteiros de Reels, storytelling visual
@alex-hormozi        # Conteúdo de autoridade, ofertas irresistíveis
@gary-vaynerchuk     # Escala de produção, repurposing, volume
@icaro-de-carvalho   # Stories de venda, narrativa persuasiva
@hyeser-souza        # Growth orgânico, algoritmo Instagram
```

### Exemplo de Sessão

```
User: @squad-conteudo-chief Preciso de um calendário de conteúdo para março
      para o @ivanfurtado.cdr focado em atrair donos de e-commerce

Chief: Roteando para @rafael-kiso (estratégia) + @paulo-cuenca (formatos).
       Contexto: perfil pessoal, tom informal/provocativo.

[rafael-kiso define pilares, frequência e distribuição de temas]
[paulo-cuenca define formatos e roteiros para os Reels da semana]
[squad-conteudo-chief consolida no template calendario-editorial-tmpl]
```

---

## 3. Agents

### Roster Completo

| Tier | Agente | Especialista Real | Expertise | Frameworks-Chave |
|------|--------|-------------------|-----------|-------------------|
| Orchestrator | **squad-conteudo-chief** | -- | Roteamento, contexto dual, quality gates | Tier routing, context detection |
| Tier 0 | **rafael-kiso** | Rafael Kiso | Estratégia de conteúdo, funil, diagnóstico | Funil de Conteúdo, Matriz de Conteúdo, mLabs methodology |
| Tier 1 | **leandro-ladeira** | Leandro Ladeira | Copywriting direto, CTAs, persuasão | Copy Raiz, Gatilhos Mentais, AIDA adaptado |
| Tier 1 | **brendan-kane** | Brendan Kane | Hooks virais, retenção, formatos | Hook Point, One Million Followers, Pattern Interrupt |
| Tier 1 | **paulo-cuenca** | Paulo Cuenca | Roteiros de Reels, storytelling visual | Storytelling Visual, Roteiro 3-Ato, Edição Rítmica |
| Tier 2 | **alex-hormozi** | Alex Hormozi | Conteúdo de autoridade, ofertas | $100M Offers, Value Equation, Give Away the Secrets |
| Tier 2 | **gary-vaynerchuk** | Gary Vaynerchuk | Escala de produção, repurposing | Jab Jab Jab Right Hook, Pillar Content, Reverse Pyramid |
| Tier 2 | **icaro-de-carvalho** | Ícaro de Carvalho | Stories de venda, narrativa persuasiva | IPVA, Novo Mercado, Narrativa Estratégica |
| Tier 3 | **hyeser-souza** | Hyeser Souza | Growth orgânico, algoritmo Instagram | Orgânico Estratégico, Algoritmo Hack, Community Growth |

### Sistema de Tiers

```
                    +-------------------------+
                    |  squad-conteudo-chief    |
                    |     (Orchestrator)       |
                    +-----------+-------------+
                                |
               +----------------+
               |
      +--------v--------+
      |     TIER 0      |
      |   Diagnóstico   |
      |  rafael-kiso    |
      |  (Estratégia)   |
      +--------+--------+
               |
      +--------v----------------------------+
      |              TIER 1                 |
      |             Masters                 |
      |  leandro-ladeira  (Copy)            |
      |  brendan-kane     (Hooks/Viral)     |
      |  paulo-cuenca     (Roteiros/Story)  |
      +--------+----------------------------+
               |
      +--------v----------------------------+
      |              TIER 2                 |
      |          Systematizers              |
      |  alex-hormozi       (Autoridade)    |
      |  gary-vaynerchuk    (Escala)        |
      |  icaro-de-carvalho  (Stories/Venda) |
      +--------+----------------------------+
               |
      +--------v--------+
      |     TIER 3      |
      |   Specialist    |
      |  hyeser-souza   |
      |  (Growth)       |
      +-----------------+
```

- **Orchestrator** -- Roteia requests, gerencia contexto dual, nunca executa trabalho de domínio
- **Tier 0 (Diagnóstico)** -- Ponto de entrada para análise. Diagnosticar antes de prescrever.
- **Tier 1 (Masters)** -- Agentes de execução primária com expertise multi-domínio (copy, hooks, roteiros)
- **Tier 2 (Systematizers)** -- Especialistas em sistematização (autoridade, escala, venda via Stories)
- **Tier 3 (Specialist)** -- Especialista profundo em crescimento orgânico

---

## 4. Tasks (10)

### Diagnóstico & Estratégia (3 tasks)

| Task | Agente | Descrição |
|------|--------|-----------|
| `diagnostico-perfil` | rafael-kiso | Diagnóstico completo do perfil Instagram: análise de bio, feed, Stories, Reels, frequência, engajamento, pilares de conteúdo, pontos fortes, pontos fracos e recomendações priorizadas. |
| `criar-calendario` | rafael-kiso, paulo-cuenca | Cria calendário editorial mensal completo: definição de pilares, distribuição por formato, temas semanais, horários de postagem, e roteiros resumidos para cada post. |
| `audit-conteudo` | rafael-kiso | Auditoria dos últimos 30 posts: análise de performance por formato, identificação de padrões de sucesso, gaps de conteúdo, e recomendações de ajuste. |

### Copy & Texto (3 tasks)

| Task | Agente | Descrição |
|------|--------|-----------|
| `escrever-caption` | leandro-ladeira | Escreve caption completa para qualquer formato: hook, desenvolvimento, CTA. Ajusta tom para perfil pessoal ou agência. Inclui variações de CTA. |
| `roteiro-reels` | brendan-kane, paulo-cuenca | Cria roteiro completo de Reels: hook visual e verbal, script com indicações de corte, text overlays, duração estimada, CTA ou loop final. |
| `criar-serie` | paulo-cuenca, brendan-kane, gary-vaynerchuk | Planeja série de conteúdo recorrente: nome, conceito, template visual, frequência, roteiros dos primeiros 4 episódios, e guia de continuidade. |

### Stories & Venda (1 task)

| Task | Agente | Descrição |
|------|--------|-----------|
| `stories-venda` | icaro-de-carvalho, leandro-ladeira | Cria sequência de Stories para venda direta usando framework IPVA: Identificação da dor, Prova social, Visão do resultado, Ação (CTA). Inclui indicações de stickers e interações. |

### Crescimento & Escala (3 tasks)

| Task | Agente | Descrição |
|------|--------|-----------|
| `plano-crescimento` | hyeser-souza, rafael-kiso | Estratégia de crescimento orgânico: análise do algoritmo, otimização de bio, estratégia de hashtags/keywords, horários ideais, collab strategy, e plano de 90 dias. |
| `escalar-conteudo` | gary-vaynerchuk | Estratégia de escala de produção: pirâmide reversa (1 conteúdo longo → N peças curtas), batch production, repurposing cross-platform, e calendário de produção. |
| `plano-autoridade` | alex-hormozi | Plano de construção de autoridade: posicionamento, metodologia proprietária, conteúdo de alto valor (give away the secrets), e estratégia de prova social progressiva. |

---

## 5. Workflows (4)

### 5.1 Planejamento Mensal

**Comando:** `*calendario` ou `*planejamento-mensal`
**Duração:** 30-45 minutos
**Agentes:** squad-conteudo-chief, rafael-kiso, paulo-cuenca, leandro-ladeira

Planejamento completo de conteúdo para 30 dias, incluindo temas, formatos, roteiros resumidos e calendário visual.

| Fase | Nome | Agente | Duração | Output |
|------|------|--------|---------|--------|
| 1 | Diagnóstico Rápido | rafael-kiso | 5-10 min | Análise do momento, metas do mês |
| 2 | Definição de Pilares | rafael-kiso | 5-10 min | 4 pilares, distribuição %, temas |
| 3 | Calendário Semanal | paulo-cuenca | 10-15 min | Grid de posts por dia/formato |
| 4 | Roteiros-Chave | leandro-ladeira, paulo-cuenca | 10-15 min | Roteiros dos 8 posts principais |
| 5 | Consolidação | squad-conteudo-chief | 5 min | Calendário final formatado |

### 5.2 Criação de Conteúdo

**Comando:** `*caption` ou `*roteiro`
**Duração:** 10-20 minutos
**Agentes:** squad-conteudo-chief, leandro-ladeira, brendan-kane, paulo-cuenca

Criação completa de um post (caption + roteiro se Reels).

| Fase | Nome | Agente | Duração | Output |
|------|------|--------|---------|--------|
| 1 | Briefing | squad-conteudo-chief | 2-3 min | Tema, formato, perfil, objetivo |
| 2 | Hook Design | brendan-kane | 3-5 min | 3 opções de hook (visual + verbal) |
| 3 | Copy/Roteiro | leandro-ladeira ou paulo-cuenca | 5-10 min | Caption completa ou roteiro de Reels |
| 4 | Quality Check | squad-conteudo-chief | 2-3 min | Validação via self-review checklist |

### 5.3 Série de Conteúdo

**Comando:** `*serie`
**Duração:** 25-40 minutos
**Agentes:** squad-conteudo-chief, paulo-cuenca, brendan-kane, leandro-ladeira, gary-vaynerchuk

Planejamento e criação dos primeiros episódios de uma série recorrente.

| Fase | Nome | Agente | Duração | Output |
|------|------|--------|---------|--------|
| 1 | Conceito | paulo-cuenca | 5-10 min | Nome, conceito, formato, frequência |
| 2 | Hooks da Série | brendan-kane | 5-10 min | Hooks para os primeiros 4 episódios |
| 3 | Roteiros | leandro-ladeira, paulo-cuenca | 10-15 min | Roteiros completos dos 4 episódios |
| 4 | Plano de Escala | gary-vaynerchuk | 5-10 min | Repurposing plan para cada episódio |

### 5.4 Growth Plan

**Comando:** `*crescimento`
**Duração:** 30-45 minutos
**Agentes:** squad-conteudo-chief, hyeser-souza, rafael-kiso

Estratégia completa de crescimento orgânico para 90 dias.

| Fase | Nome | Agente | Duração | Output |
|------|------|--------|---------|--------|
| 1 | Diagnóstico | rafael-kiso | 10-15 min | Análise atual, gaps, oportunidades |
| 2 | Estratégia de Algoritmo | hyeser-souza | 10-15 min | Otimizações técnicas, horários, formatos |
| 3 | Plano de Ação | hyeser-souza, rafael-kiso | 10-15 min | Plano de 90 dias com metas semanais |
| 4 | Consolidação | squad-conteudo-chief | 5 min | Documento final com métricas de tracking |

---

## 6. Checklists (4)

| Checklist | Itens | Cobertura |
|-----------|-------|-----------|
| `qualidade-caption-checklist` | 8 itens | Hook nos primeiros 125 chars, frases curtas, tom adequado, sem clichês, português correto, CTA claro, emojis moderados, hashtags (0 ou de marca) |
| `roteiro-reels-checklist` | 6 itens | Hook verbal em 3s, hook visual indicado, duração adequada (15-90s), cortes/transições, CTA ou loop, text overlays |
| `stories-checklist` | 5 itens | Interação em 50%+ dos Stories, sequência lógica, máximo 15 Stories, framework IPVA se venda, qualidade visual |
| `calendario-checklist` | 5 itens | Pilares definidos, distribuição de formatos, frequência adequada, datas do nicho incluídas, sem repetição de tema em 7 dias |

---

## 7. Templates (5)

Templates fornecem formatos de output padronizados. Cada um usa sintaxe `{{placeholder}}` para conteúdo dinâmico.

| Template | Tipo de Output | Usado Por | Seções |
|----------|---------------|-----------|--------|
| `calendario-editorial-tmpl` | Calendário Mensal | rafael-kiso, paulo-cuenca | Metas do mês, pilares de conteúdo, grid semanal (dia/formato/tema/pilar), roteiros resumidos, datas especiais, métricas de tracking |
| `caption-tmpl` | Caption Completa | leandro-ladeira | Hook, desenvolvimento, CTA principal, CTAs alternativos, hashtags (se aplicável), notas de contexto |
| `roteiro-reel-tmpl` | Roteiro de Reels | brendan-kane, paulo-cuenca | Hook visual, hook verbal, script com timestamps, indicações de corte, text overlays, música sugerida, CTA/loop, duração estimada |
| `stories-sequence-tmpl` | Sequência de Stories | icaro-de-carvalho | Story-by-story breakdown (visual, texto, sticker/interação, objetivo), framework IPVA mapeado, duração total, notas de produção |
| `diagnostico-perfil-tmpl` | Diagnóstico de Perfil | rafael-kiso | Bio analysis, feed analysis (últimos 30 posts), Stories analysis, métricas de engajamento, pilares atuais vs recomendados, top 5 ações prioritárias, benchmarks do nicho |

---

## 8. Knowledge Base

A Knowledge Base do squad está em:

```
squads/squad-conteudo/data/squad-conteudo-kb.md
```

### Conteúdo

A KB contém padrões de referência, melhores práticas e conhecimento acumulado que os agentes consultam durante a execução de tasks:

- **Contexto dos perfis** -- Detalhes de @ivanfurtado.cdr e @cdrgroup.assessoria (tom, temas, formatos)
- **Padrões do nicho** -- Análise consolidada de 11 perfis de referência
- **Referências analisadas** -- Takeaways detalhados de cada perfil (Igor Mello, Alfredo Soares, Micha Menezes, Hanah Franklin, Pedro Dias, Turbo Partners, HIAS Group, Haus Performance, Maximeta, E-commerce Rocket)
- **Melhores práticas por formato** -- Reels, carrosséis, Stories, estáticos, bio
- **Anti-patterns** -- O que nunca fazer (estratégia, formato, copy, operação)
- **Frameworks de conteúdo** -- 4P (pilares), AIDA adaptado, HSC (Reels), IPVA (Stories), série
- **Integração com outros squads** -- CDR Design, Meta Ads, CDR Strategy
- **Self-review checklist** -- Quality gates para validação de output

### Como os Agentes Usam a KB

Agentes consultam automaticamente a KB ao executar tasks. A KB fornece:

1. **Regras de restrição** -- O que evitar (ex: nunca usar hashtags genéricas)
2. **Padrões de referência** -- Exemplos testados (ex: hooks que funcionam no nicho)
3. **Benchmarks de qualidade** -- Metas e thresholds (ex: taxa de engajamento alvo)
4. **Heurísticas de decisão** -- Quando usar qual formato, tom, abordagem

---

## 9. Use Cases

### Use Case 1: Planejamento Mensal de Conteúdo

**Quando:** Início do mês, precisa planejar todo o conteúdo para os próximos 30 dias.

**Comando:** `@squad-conteudo-chief *calendario`

**Passo a passo:**

1. **Briefing** -- O chief coleta: qual perfil (pessoal/agência/ambos), metas do mês, eventos importantes, promoções planejadas
2. **Diagnóstico** -- rafael-kiso analisa o momento atual do perfil e define prioridades
3. **Pilares** -- rafael-kiso define os 4 pilares do mês com % de distribuição
4. **Grid semanal** -- paulo-cuenca distribui formatos e temas por dia da semana
5. **Roteiros-chave** -- leandro-ladeira e paulo-cuenca criam roteiros dos posts mais importantes
6. **Consolidação** -- chief entrega o calendário formatado no template

**Output:** Calendário editorial completo com 20-30 posts planejados, incluindo tema, formato, pilar e roteiro resumido para cada um.

### Use Case 2: Criar Post Completo

**Quando:** Precisa criar um post específico (caption + roteiro se for Reels).

**Comando:** `@squad-conteudo-chief *caption` ou `*roteiro`

**Passo a passo:**

1. **Briefing** -- O chief identifica: tema, formato (Reels/carrossel/estático), perfil alvo, objetivo
2. **Hook** -- brendan-kane cria 3 opções de hook (visual + verbal)
3. **Copy** -- leandro-ladeira escreve a caption completa com hook escolhido, desenvolvimento e CTA
4. **Roteiro** -- (se Reels) paulo-cuenca cria roteiro com timestamps, cortes, text overlays
5. **Validação** -- chief passa pela self-review checklist

**Output:** Caption pronta para copiar/colar + roteiro de Reels com indicações de produção (se aplicável).

### Use Case 3: Série de Conteúdo Recorrente

**Quando:** Quer criar uma série recorrente (ex: "Sexta dos Dados", "Erro da Semana").

**Comando:** `@squad-conteudo-chief *serie`

**Passo a passo:**

1. **Conceito** -- paulo-cuenca define: nome da série, conceito, formato, frequência, duração (4-12 episódios)
2. **Hooks** -- brendan-kane cria hooks para os primeiros 4 episódios, garantindo variedade e curiosidade progressiva
3. **Roteiros** -- leandro-ladeira e paulo-cuenca criam roteiros completos dos 4 primeiros episódios
4. **Escala** -- gary-vaynerchuk define como reaproveitar cada episódio em outros formatos (Reels → carrossel → Stories → cortes)
5. **Template** -- chief define o template visual/editorial para manter consistência

**Output:** Plano da série com 4 episódios prontos + guia de continuidade + plano de repurposing.

### Use Case 4: Crescimento Orgânico

**Quando:** Precisa de estratégia para crescer organicamente (complementar ao tráfego pago).

**Comando:** `@squad-conteudo-chief *crescimento`

**Passo a passo:**

1. **Diagnóstico** -- rafael-kiso analisa o perfil atual (bio, feed, Stories, métricas)
2. **Algoritmo** -- hyeser-souza identifica otimizações técnicas (horários, formatos, keywords, collab)
3. **Plano 90 dias** -- hyeser-souza + rafael-kiso criam plano com metas semanais
4. **Métricas** -- definição de KPIs e checkpoints quinzenais

**Output:** Plano de crescimento orgânico de 90 dias com metas semanais, ações específicas e métricas de tracking.

### Use Case 5: Stories de Venda

**Quando:** Precisa criar sequência de Stories para vender um serviço ou gerar leads.

**Comando:** `@squad-conteudo-chief *stories-venda`

**Passo a passo:**

1. **Briefing** -- O chief coleta: o que está vendendo, para quem, qual a oferta, qual o CTA
2. **Narrativa** -- icaro-de-carvalho cria a sequência usando framework IPVA (Identificação, Prova, Visão, Ação)
3. **Copy** -- leandro-ladeira refina o texto de cada Story para máxima persuasão
4. **Interações** -- indicações de stickers, enquetes e CTAs em cada Story
5. **Validação** -- chief valida via stories-checklist

**Output:** Sequência de 6-12 Stories com texto, indicações visuais, stickers/interações e CTA final.

---

## 10. Reference Profiles

### Perfis Pessoais de Referência (para @ivanfurtado.cdr)

| Handle | Especialista | Padrão-Chave |
|--------|-------------|--------------|
| @igormelloeu | Igor Mello | Calls reais como conteúdo, identidade "Aos que fazem", proof stacking |
| @alfredosoares | Alfredo Soares | CPF > CNPJ, Ecosystem of Sales, pirâmide reversa |
| @michamenezes | Micha Menezes | Lo-fi content, 365 Roteiros, venda perpétua via conteúdo |
| @hanahfranklin | Hanah Franklin | Formato Criativo, Loop Viciante, Ghost Funnel |
| @pedrodiasdt | Pedro Dias | Nicho dentro do nicho, zero hashtags, talking head direto |

### Perfis de Agência de Referência (para @cdrgroup.assessoria)

| Handle | Empresa | Padrão-Chave |
|--------|---------|--------------|
| @turbo.partners | Turbo Partners | Ecossistema 5 divisões, identidade visual premium |
| @hias.group | HIAS Group | Anti-agência, founder-led, "Marketing do Agora" |
| @hausperformance | Haus Performance | Carrosséis longos, tom consultivo, storytelling global |
| @assessoriamaximeta | Maximeta | Metodologia MOTOR, "HUB não agência", "Comenta MAX" |
| @ecommercerocket | E-commerce Rocket | Dual profile maduro, premiações, design premium |

Padrões extraídos desses perfis estão documentados na KB (`data/squad-conteudo-kb.md`).

---

## 11. Architecture

### Lógica de Roteamento

Quando um request chega ao squad-conteudo-chief, o roteamento segue esta árvore:

```
Request chega
    |
    +-- É diagnóstico/análise?
    |       |
    |       +-- Diagnóstico de perfil? --> rafael-kiso (Tier 0)
    |       +-- Auditoria de conteúdo? --> rafael-kiso (Tier 0)
    |       +-- Análise de concorrente? --> rafael-kiso + hyeser-souza
    |
    +-- É criação de conteúdo?
    |       |
    |       +-- Caption/copy? --> leandro-ladeira (Tier 1)
    |       +-- Roteiro de Reels? --> brendan-kane + paulo-cuenca (Tier 1)
    |       +-- Série recorrente? --> Workflow: serie-conteudo
    |       +-- Stories de venda? --> icaro-de-carvalho + leandro-ladeira (Tier 2)
    |
    +-- É planejamento?
    |       |
    |       +-- Calendário mensal? --> Workflow: planejamento-mensal
    |       +-- Plano de autoridade? --> alex-hormozi (Tier 2)
    |       +-- Escala de produção? --> gary-vaynerchuk (Tier 2)
    |
    +-- É crescimento/growth?
            |
            +-- Growth orgânico? --> Workflow: growth-plan
            +-- Otimização de algoritmo? --> hyeser-souza (Tier 3)
```

### Detecção de Contexto

O chief detecta automaticamente o contexto (pessoal vs agência) por:

1. **Menção explícita:** "@ivanfurtado.cdr" ou "@cdrgroup.assessoria" no request
2. **Palavras-chave:** "eu", "minha opinião" = pessoal; "a gente", "nosso serviço" = agência
3. **Tema:** Bastidores pessoais = pessoal; cases institucionais = agência
4. **Pergunta:** Se ambíguo, o chief pergunta antes de prosseguir

### Estrutura de Arquivos

```
squads/squad-conteudo/
+-- config.yaml                       # Configuração e metadados do squad
+-- README.md                         # Este arquivo
+-- agents/                           # Definições de agentes (9 arquivos)
|   +-- squad-conteudo-chief.md       # Orchestrator
|   +-- rafael-kiso.md                # Estratégia de Conteúdo (Tier 0)
|   +-- leandro-ladeira.md            # Copywriting (Tier 1)
|   +-- brendan-kane.md               # Hooks & Viralização (Tier 1)
|   +-- paulo-cuenca.md               # Roteiros & Storytelling (Tier 1)
|   +-- alex-hormozi.md               # Autoridade & Ofertas (Tier 2)
|   +-- gary-vaynerchuk.md            # Escala & Volume (Tier 2)
|   +-- icaro-de-carvalho.md          # Stories & Persuasão (Tier 2)
|   +-- hyeser-souza.md               # Growth Orgânico (Tier 3)
+-- tasks/                            # Definições de tasks (10 arquivos)
|   +-- diagnostico-perfil.md
|   +-- criar-calendario.md
|   +-- audit-conteudo.md
|   +-- escrever-caption.md
|   +-- roteiro-reels.md
|   +-- criar-serie.md
|   +-- stories-venda.md
|   +-- plano-crescimento.md
|   +-- escalar-conteudo.md
|   +-- plano-autoridade.md
+-- workflows/                        # Workflows multi-fase (4 arquivos)
|   +-- planejamento-mensal.yaml
|   +-- criacao-conteudo.yaml
|   +-- serie-conteudo.yaml
|   +-- growth-plan.yaml
+-- checklists/                       # Checklists de validação (4 arquivos)
|   +-- qualidade-caption-checklist.md
|   +-- roteiro-reels-checklist.md
|   +-- stories-checklist.md
|   +-- calendario-checklist.md
+-- templates/                        # Templates de output (5 arquivos)
|   +-- calendario-editorial-tmpl.md
|   +-- caption-tmpl.md
|   +-- roteiro-reel-tmpl.md
|   +-- stories-sequence-tmpl.md
|   +-- diagnostico-perfil-tmpl.md
+-- data/                             # Knowledge Base
|   +-- squad-conteudo-kb.md
+-- docs/                             # Documentação adicional
```

---

## 12. Configuration

A configuração do squad está definida em `config.yaml`.

### Campos Principais

| Campo | Descrição |
|-------|-----------|
| `name` | Identificador do squad: `squad-conteudo` |
| `version` | Versão atual: `1.0.0` |
| `slash_prefix` | Prefixo para slash commands: `squadConteudo` |
| `entry_agent` | Agente que recebe requests: `squad-conteudo-chief` |
| `independence` | Squad auto-contido: `true` |
| `type` | Tipo do squad: `specialist` |

### Configuração do Tier System

```yaml
tier_system:
  orchestrator:
    agent: squad-conteudo-chief
  tier_0_diagnostic:
    agents: [rafael-kiso]
  tier_1_masters:
    agents: [leandro-ladeira, brendan-kane, paulo-cuenca]
  tier_2_systematizers:
    agents: [alex-hormozi, gary-vaynerchuk, icaro-de-carvalho]
  tier_3_specialists:
    agents: [hyeser-souza]
```

### Variáveis de Ambiente

Nenhuma variável de ambiente é necessária. O squad funciona sem dependências externas.

### Dependências

| Dependência | Obrigatória | Propósito |
|-------------|-------------|-----------|
| CDR Design Squad | Opcional | Criar posts visuais a partir do conteúdo gerado |
| Apify MCP | Opcional | Scraping de perfis de referência para análise |

---

## 13. Extending the Squad

### Adicionando um Novo Agente

1. Criar o arquivo do agente em `squads/squad-conteudo/agents/novo-agente.md`
2. Seguir o formato estabelecido: persona, expertise, frameworks, padrões de output, restrições
3. Adicionar o agente em `config.yaml` no tier adequado em `tier_system`
4. Adicionar na lista `agents` em `config.yaml`
5. Atualizar lógica de roteamento em `squad-conteudo-chief.md`
6. Criar pelo menos uma task para o novo agente em `squads/squad-conteudo/tasks/`

### Adicionando uma Nova Task

1. Criar o arquivo da task em `squads/squad-conteudo/tasks/nova-task.md`
2. Definir: descrição, agente responsável, inputs, steps, outputs e critérios de qualidade
3. Adicionar na lista `tasks` em `config.yaml`
4. Se a task produz um relatório, criar template em `squads/squad-conteudo/templates/`
5. Se a task tem critérios de validação, considerar adicionar checklist em `squads/squad-conteudo/checklists/`

### Adicionando um Novo Workflow

1. Criar o arquivo do workflow em `squads/squad-conteudo/workflows/novo-workflow.yaml`
2. Definir fases com: agentes, steps, checkpoints e outputs
3. Adicionar comandos trigger e keywords
4. Adicionar na lista `workflows` em `config.yaml`
5. Atualizar roteamento do squad-conteudo-chief para incluir o novo workflow

### Adicionando um Perfil de Referência

1. Analisar o perfil (bio, feed, Stories, padrões, métricas)
2. Adicionar em `reference_profiles` em `config.yaml`
3. Documentar padrões extraídos em `data/squad-conteudo-kb.md`
4. Atualizar arquivos de agentes relevantes se os padrões introduzirem novas técnicas

---

## 14. FAQ

### Geral

**P: Preciso de alguma ferramenta externa para usar o Squad Conteúdo?**
R: Não. O squad é completamente independente e funciona sem APIs ou banco de dados. A integração com CDR Design Squad (para visuais) e Apify MCP (para scraping) é opcional.

**P: Posso usar para perfis que não são de assessoria/e-commerce?**
R: Sim. Os frameworks e padrões são universais para Instagram. A KB tem foco no nicho de assessorias, mas os agentes adaptam para qualquer nicho quando solicitado.

**P: Qual a diferença entre usar o squad para o perfil pessoal vs empresa?**
R: O squad ajusta automaticamente o tom (informal/provocativo vs consultivo/técnico), formato preferido (Reels talking head vs carrosséis educativos), e abordagem (opinião pessoal vs educação institucional) com base no perfil alvo.

### Agentes

**P: Posso usar agentes diretamente sem passar pelo chief?**
R: Sim. Você pode ativar qualquer agente diretamente (ex: `@leandro-ladeira`) para trabalho focado. O chief é recomendado para workflows multi-agente e requests complexos.

**P: Por que agentes baseados em pessoas reais?**
R: Enraizar agentes em especialistas reais garante que o output reflita metodologias estabelecidas e testadas no mercado. Rafael Kiso trouxe o conceito de Funil de Conteúdo, Leandro Ladeira é referência em copy direta, Brendan Kane escreveu o livro sobre hooks virais.

**P: O que é a diferença entre Tier 1 e Tier 2?**
R: Tier 1 são masters de execução primária (criam o conteúdo: copy, hooks, roteiros). Tier 2 são systematizers (organizam e escalam: autoridade, volume, venda via Stories). Tier 3 é o especialista profundo em crescimento orgânico.

### Tasks

**P: Qual a diferença entre `escrever-caption` e `roteiro-reels`?**
R: `escrever-caption` produz texto para qualquer formato (carrossel, estático, legenda de Reels). `roteiro-reels` produz um roteiro completo de vídeo com timestamps, indicações de corte, text overlays e hook visual — vai além do texto.

**P: Posso pedir para criar conteúdo para ambos os perfis de uma vez?**
R: Sim. Peça ao chief e ele coordenará a criação com tom e abordagem diferentes para cada perfil, sobre o mesmo tema. O perfil pessoal opina, o da empresa educa.

---

*Squad Conteúdo v1.0.0 -- CDR Group / Synkra AIOS Compatible*
