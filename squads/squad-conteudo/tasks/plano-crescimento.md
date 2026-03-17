# Task: Plano de Crescimento Organico

**Task ID:** plano-crescimento
**Version:** 1.0
**Executor:** @hyeser-souza (primary — crescimento organico e algoritmo do Instagram)
**Purpose:** Criar plano de crescimento organico de 30 dias com diagnostico inicial, otimizacao para o algoritmo, estrategia de formatos, plano de engajamento ativo, estrategia de colaboracoes, e milestones semanais com metas numericas, adaptado ao porte e nicho do perfil
**Squad:** squad-conteudo

---

## Inputs

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `profile_handle` | string | Yes | @ do perfil |
| `profile_type` | enum | Yes | personal (marca pessoal) ou agency (agencia/empresa) |
| `current_followers` | number | Yes | Numero atual de seguidores |
| `engagement_rate` | number | Yes | Taxa de engajamento atual (%) |
| `target_growth` | number | Yes | Meta de crescimento (seguidores ou %) em 30 dias |
| `timeframe` | string | No | Periodo do plano (default: "30 dias") |
| `niche` | string | Yes | Nicho de atuacao |
| `posting_frequency` | string | No | Frequencia atual de postagem |
| `content_strengths` | list | No | Formatos/temas que ja funcionam bem |
| `content_weaknesses` | list | No | Formatos/temas que performam mal |
| `available_hours` | number | No | Horas por semana disponiveis para conteudo (default: 10) |
| `budget` | number | No | Orcamento para impulsionamento (R$) — 0 = 100% organico |
| `competitor_handles` | list | No | 3-5 concorrentes para benchmark |

## Preconditions

- [ ] Dados basicos do perfil disponíveis (seguidores, ER)
- [ ] Meta de crescimento definida (realista vs porte atual)
- [ ] Nicho definido (determina estrategias especificas)
- [ ] Tipo de perfil definido
- [ ] Disponibilidade de tempo estimada (impacta intensidade do plano)

## Steps

### Step 1: Diagnostico de Crescimento (@hyeser-souza — 15 min)

1. **Avaliar estado atual:**

   ```yaml
   diagnostico:
     seguidores: {numero}
     engagement_rate: "{%}"
     crescimento_ultimo_mes: "{+/- seguidores}"
     frequencia_atual: "{posts por semana}"
     formatos_atuais: ["{formato 1}", "{formato 2}"]
     reels_por_semana: {numero}
     stories_por_dia: {numero}
     horario_postagem: "{horario padrao}"
     usa_hashtags: true|false
     responde_comentarios: true|false
     faz_engajamento_ativo: true|false
     faz_collabs: true|false
   ```

2. **Classificar o perfil por fase de crescimento:**

   | Fase | Seguidores | Foco Principal | Estrategia Core |
   |------|-----------|---------------|----------------|
   | **Inicio** | 0-1K | Definir posicionamento + consistencia | Postar 5-7x/semana, Reels virais, hashtags nicho |
   | **Tracao** | 1K-5K | Volume de Reels + engajamento ativo | Reels diarios, collabs, DMs estrategicos |
   | **Crescimento** | 5K-20K | Otimizar o que funciona + community | Dobrar formatos top, series, Lives |
   | **Escala** | 20K-100K | Diversificar + parcerias maiores | Collabs com maiores, series premium, ads |
   | **Autoridade** | 100K+ | Manter + monetizar | Conteudo premium, produtos, parcerias pagas |

   **Fase do perfil:** {fase}
   **Meta realista para 30 dias:** {meta ajustada se necessario}

3. **Benchmark de crescimento por nicho:**

   | Nicho | Crescimento Medio/Mes | ER Medio | Formato Top |
   |-------|----------------------|---------|-------------|
   | Marketing Digital | 5-15% | 2-4% | Reels educativos |
   | Fitness | 8-20% | 3-6% | Reels transformacao |
   | Moda | 5-12% | 2-5% | Reels + Carrosséis |
   | Ecommerce | 3-8% | 1-3% | Reels produto |
   | Gastronomia | 10-25% | 4-8% | Reels receita |
   | Educacao | 5-15% | 2-4% | Carrosséis + Reels |

4. **Identificar alavancas de crescimento:**

   ```yaml
   alavancas:
     alto_impacto_facil:
       - "{alavanca 1 — ex: comecar a fazer Reels}"
       - "{alavanca 2 — ex: otimizar bio}"
     alto_impacto_esforco:
       - "{alavanca 3 — ex: fazer collabs semanais}"
       - "{alavanca 4 — ex: criar serie semanal}"
     medio_impacto:
       - "{alavanca 5 — ex: engajamento ativo 30min/dia}"
       - "{alavanca 6 — ex: hashtag strategy}"
     baixo_impacto:
       - "{alavanca 7 — ex: mudar foto de perfil}"
   ```

### Step 2: Otimizacao para o Algoritmo (@hyeser-souza — 10 min)

1. **Sinais de ranking do Instagram (2025-2026):**

   | Sinal | Peso | Status Atual | Acao |
   |-------|------|-------------|------|
   | **Tempo de visualizacao** (Reels) | Muito alto | {bom/ruim} | {acao} |
   | **Shares** (compartilhamentos via DM) | Muito alto | {bom/ruim} | {acao} |
   | **Saves** (salvamentos) | Alto | {bom/ruim} | {acao} |
   | **Comentarios** (engajamento) | Alto | {bom/ruim} | {acao} |
   | **Likes** | Medio | {bom/ruim} | {acao} |
   | **Frequencia de postagem** | Alto | {bom/ruim} | {acao} |
   | **Uso de todos os formatos** | Medio | {bom/ruim} | {acao} |
   | **Stories diarios** | Alto | {bom/ruim} | {acao} |
   | **Tempo de resposta a DMs** | Medio | {bom/ruim} | {acao} |
   | **Consistencia** | Alto | {bom/ruim} | {acao} |

2. **Checklist de otimizacao de perfil:**

   | Item | Status | Acao Necessaria |
   |------|--------|----------------|
   | Bio otimizada com keyword | OK/PENDENTE | {acao} |
   | Foto de perfil profissional | OK/PENDENTE | {acao} |
   | Destaques organizados | OK/PENDENTE | {acao} |
   | Link na bio funcional | OK/PENDENTE | {acao} |
   | Nome com keyword do nicho | OK/PENDENTE | {acao} |
   | Conta profissional ativada | OK/PENDENTE | {acao} |
   | Categoria correta | OK/PENDENTE | {acao} |

3. **Horarios otimos para postagem (por nicho):**

   | Dia | Horario 1 | Horario 2 | Horario Stories |
   |-----|----------|----------|----------------|
   | Segunda | {hora} | {hora} | {hora-hora} |
   | Terca | {hora} | {hora} | {hora-hora} |
   | Quarta | {hora} | {hora} | {hora-hora} |
   | Quinta | {hora} | {hora} | {hora-hora} |
   | Sexta | {hora} | {hora} | {hora-hora} |
   | Sabado | {hora} | — | {hora-hora} |
   | Domingo | {hora} | — | {hora-hora} |

   **Regra:** Postar quando a audiencia ESTA ONLINE. Se tem dados de Insights, usar dados reais. Se nao, usar benchmarks do nicho.

### Step 3: Estrategia de Formatos (@hyeser-souza — 10 min)

1. **Mix de formatos otimizado para crescimento:**

   | Formato | % do Mix | Objetivo de Crescimento | Producao/Semana |
   |---------|---------|------------------------|----------------|
   | Reels (< 30s) | 40-50% | Alcance viral, novos seguidores | {n} |
   | Reels (30-90s) | 15-20% | Retencao, autoridade | {n} |
   | Carrosséis | 20-25% | Saves, alcance de exploracao | {n} |
   | Feed estatico | 5-10% | Identidade visual, portfolio | {n} |
   | Stories | Diario | Retencao de seguidores, engajamento | {n/dia} |
   | Lives | 1-2x/mes | Comunidade, profundidade | {n/mes} |

2. **Tipos de Reels que mais crescem perfis:**

   | Tipo | Descricao | Potencial de Viralizar | Quando Usar |
   |------|----------|----------------------|-------------|
   | **Trend remix** | Trend popular + angulo do nicho | Muito alto | Trend esta no auge |
   | **Dica rapida** | 1 dica em 15-30s, direto ao ponto | Alto | Conteudo evergreen |
   | **Lista** | "3 coisas que..." "5 erros..." | Alto | Educacional |
   | **Antes/Depois** | Transformacao visual | Alto | Prova social |
   | **POV/Relatable** | Situacao que o publico vive | Muito alto | Comunidade |
   | **Story time** | Historia pessoal com aprendizado | Medio-alto | Conexao |
   | **Tutorial** | Passo a passo visual | Medio | Saves, autoridade |

3. **Plano de producao semanal:**

   ```yaml
   producao_semanal:
     reels: {n}
     carrosseis: {n}
     stories: "{n} por dia"
     lives: "{frequencia}"
     tempo_total_producao: "{horas}"
     dia_de_batch: "{dia da semana para gravar em lote}"
     ferramentas: ["{CapCut}", "{Canva}", "{InShot}"]
   ```

### Step 4: Estrategia de Engajamento Ativo (@hyeser-souza — 10 min)

**Engajamento ativo = ir atras da audiencia (nao esperar que venham ate voce)**

1. **Rotina diaria de engajamento (30-45 min/dia):**

   | Bloco | Duracao | Acao | Objetivo |
   |-------|---------|------|----------|
   | **Pre-postagem** | 10 min | Engajar em 10-15 perfis do nicho (comentar em posts recentes) | Sinalizar ao algoritmo que voce e ativo |
   | **Pos-postagem** | 15 min | Responder TODOS os comentarios do seu post | Boost de engajamento nos primeiros 30 min |
   | **Exploracao** | 10 min | Comentar em posts de hashtags do nicho + perfis maiores | Aparecer para novas audiencias |
   | **DMs** | 10 min | Responder DMs + iniciar conversas genuinas | Sinal forte pro algoritmo |

2. **Regras de comentarios em outros perfis:**

   | Regra | Correto | Errado |
   |-------|---------|--------|
   | Comentar com valor | "Concordo! Eu adiciono que..." | "Otimo post!" |
   | Ser especifico | "O ponto 3 sobre X mudou minha perspectiva" | "Legal!" |
   | Fazer perguntas | "Voce ja testou isso com Y?" | emoji solto |
   | Nunca fazer spam | Comentario genuino sobre o conteudo | "Sigam meu perfil!" |
   | Quantidade | 10-15 comentarios de valor/dia | 100 comentarios genericos |

3. **Estrategia de DMs:**

   ```yaml
   dms:
     novos_seguidores: "Mandar mensagem de boas-vindas genuina (nao automatizada)"
     apos_engajamento: "Se alguem comentou 3+ vezes, abrir conversa"
     collabs: "Abordar 2-3 perfis/semana para colaboracao"
     clientes_potenciais: "Nao vender no DM — nutrir relacionamento"
     template_boas_vindas: |
       Opa, {nome}! Vi que voce me seguiu.
       Obrigado demais! Qual tema voce mais quer ver por aqui?
   ```

### Step 5: Estrategia de Colaboracoes (@hyeser-souza — 10 min)

1. **Tipos de colaboracao para crescimento:**

   | Tipo | Descricao | Melhor Para | Resultado Esperado |
   |------|----------|-------------|-------------------|
   | **Collab Post** | Post conjunto que aparece nos 2 perfis | Perfis de porte similar | +5-15% alcance |
   | **Live conjunta** | Live com convidado do nicho | Audiencias complementares | +engajamento |
   | **Mencao cruzada** | Mencionar/recomendar nos Stories | Perfis amigos | +exposicao |
   | **Desafio conjunto** | Criar trend/desafio com parceiros | Comunidade | +viralidade |
   | **Takeover** | Assumir Stories do outro por 1 dia | Perfis maiores | +seguidores |

2. **Como escolher parceiros de collab:**

   | Criterio | Ideal | Evitar |
   |----------|-------|--------|
   | Porte | 0.5x a 3x o seu tamanho | 100x maior (nao aceita) ou muito menor |
   | Nicho | Complementar (nao concorrente direto) | Nicho totalmente diferente |
   | Engajamento | ER > 2% | Perfil com seguidores comprados |
   | Audiencia | Publico-alvo similar ao seu | Publico totalmente diferente |
   | Valores | Alinhados com sua marca | Controverso ou desalinhado |

3. **Meta de collabs no plano de 30 dias:**

   | Semana | Collabs Planejadas | Tipo | Perfil Alvo |
   |--------|-------------------|------|-------------|
   | Semana 1 | 1 mencao cruzada | Stories | {sugestao de perfil} |
   | Semana 2 | 1 collab post | Feed | {sugestao} |
   | Semana 3 | 1 live conjunta | Live | {sugestao} |
   | Semana 4 | 1 collab post | Feed | {sugestao} |

### Step 6: Plano de 30 Dias com Milestones (@hyeser-souza — 15 min)

1. **Semana 1 — Fundação (Otimizar + Estabelecer Ritmo)**

   | Dia | Acao Principal | Formato | Meta |
   |-----|---------------|---------|------|
   | Dia 1 | Otimizar bio, foto, destaques | — | Perfil otimizado |
   | Dia 2 | Postar Reel de reintroducao | Reel 30s | {views target} |
   | Dia 3 | Carrossel educativo do nicho | Carrossel | {saves target} |
   | Dia 4 | Reel trend do nicho | Reel 15s | {views target} |
   | Dia 5 | Carrossel de valor | Carrossel | {saves target} |
   | Dia 6 | Reel storytelling | Reel 60s | {views target} |
   | Dia 7 | Recap da semana (Stories) | Stories | Engajar |

   **Milestone Semana 1:** Perfil otimizado + ritmo de 5 posts/semana estabelecido + {meta seguidores}

2. **Semana 2 — Aceleracao (Volume + Engajamento Ativo)**

   | Dia | Acao Principal | Formato | Meta |
   |-----|---------------|---------|------|
   | Dia 8-14 | {calendario detalhado com acoes diarias} | Variado | {metas} |

   **Milestone Semana 2:** Engajamento ativo diario + 1 collab + {meta seguidores}

3. **Semana 3 — Expansao (Collabs + Conteudo Viral)**

   | Dia | Acao Principal | Formato | Meta |
   |-----|---------------|---------|------|
   | Dia 15-21 | {calendario detalhado} | Variado | {metas} |

   **Milestone Semana 3:** 1 Reel com performance acima da media + collab publicada + {meta seguidores}

4. **Semana 4 — Consolidacao (Converter Visitantes em Seguidores)**

   | Dia | Acao Principal | Formato | Meta |
   |-----|---------------|---------|------|
   | Dia 22-30 | {calendario detalhado} | Variado | {metas} |

   **Milestone Semana 4:** Meta de crescimento batida + ritmo sustentavel definido + proximos 30 dias planejados

5. **Resumo de milestones:**

   | Semana | Milestone | Meta de Seguidores | Meta de ER |
   |--------|----------|-------------------|-----------|
   | Semana 1 | Fundacao | +{n} | {%} |
   | Semana 2 | Aceleracao | +{n} | {%} |
   | Semana 3 | Expansao | +{n} | {%} |
   | Semana 4 | Consolidacao | +{n} | {%} |
   | **Total 30 dias** | | **+{total}** | **{%}** |

### Step 7: Entregar Plano Final (@hyeser-souza — 5 min)

1. **Estrutura do plano:**

   ```markdown
   ## Plano de Crescimento Organico — @{handle}
   **Periodo:** {data inicio} a {data fim}
   **Meta:** +{target_growth} seguidores
   **Estrategista:** Hyeser Souza (Content Lab Squad)
   **Fase do Perfil:** {fase}

   ---

   ### Diagnostico Atual
   {resumo do diagnostico}

   ### Estrategia Central
   {as 3-5 alavancas principais}

   ### Plano Semanal
   {semana 1 a 4 com acoes diarias}

   ### Rotina Diaria
   {horarios e acoes diarias fixas}

   ### Collabs Planejadas
   {agenda de colaboracoes}

   ### Metas e Milestones
   {tabela de metas semanais}

   ### Como Medir
   {onde ver cada metrica + frequencia de revisao}
   ```

## Outputs

| Output | Location | Description |
|--------|----------|-------------|
| Plano de crescimento | `docs/conteudo/plano-crescimento-{handle}-{date}.md` | Plano completo de 30 dias |
| Diagnostico | Dentro do plano | Analise do estado atual |
| Calendario de 30 dias | Dentro do plano | Acoes dia a dia |
| Rotina diaria | Dentro do plano | Rotina de engajamento |
| Agenda de collabs | Dentro do plano | Colaboracoes planejadas |

## Validation

- [ ] Diagnostico do perfil completo (seguidores, ER, frequencia, formatos)
- [ ] Fase de crescimento identificada com estrategia adequada
- [ ] Benchmark do nicho consultado
- [ ] Otimizacao de perfil (bio, foto, destaques) revisada
- [ ] Horarios otimos de postagem definidos
- [ ] Mix de formatos definido com quantidades semanais
- [ ] Rotina diaria de engajamento ativo planejada (30-45 min/dia)
- [ ] Regras de comentarios de valor definidas
- [ ] Estrategia de DMs definida
- [ ] 4 collabs planejadas (1 por semana) com tipo e perfil sugerido
- [ ] Plano semanal detalhado (Semana 1 a 4) com acoes diarias
- [ ] Milestones semanais com metas numericas
- [ ] Meta final realista para o porte e nicho
- [ ] Plano adaptado a horas disponiveis
- [ ] Handoff package preparado para retorno ao @squad-conteudo-chief

---

*Content Lab Squad — Plano de Crescimento Organico Task v1.0*
