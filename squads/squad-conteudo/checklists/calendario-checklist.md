# Calendario Editorial -- Checklist

> Checklist de validacao para calendarios editoriais mensais antes da aprovacao.
> Agentes executores: @rafael-kiso + @paulo-cuenca
> Uso: Validar calendario editorial antes de iniciar execucao mensal
> Referencia: Framework 4P (Problema/Prova/Processo/Pessoal) + Estrategia Dual + Padroes do nicho
> Versao: 1.0

---

## Instrucoes de Uso

1. Complete TODOS os itens da checklist para o calendario em questao
2. Para cada item, classifique como: OK | PROBLEMA | N/A
3. Anotar severidade de cada PROBLEMA: CRITICAL | HIGH | MEDIUM | LOW
4. Calcular score final conforme criterio de aprovacao
5. Calendario so pode ser aprovado com status APROVADO ou APROVADO COM RESSALVAS

### Criterio de Aprovacao

| Resultado | Condicao |
|-----------|----------|
| APROVADO | Score >= 8/10 + Zero CRITICAL |
| APROVADO COM RESSALVAS | Score >= 6/10 + Max 1 CRITICAL (documentado) |
| REPROVADO | Score < 6/10 ou > 1 CRITICAL |

---

## SECAO 1: Equilibrio de Pilares (4P)

### Distribuicao dos Pilares

- [ ] **[CRITICAL]** Pilar Problema representado com pelo menos 20% do conteudo do mes
- [ ] **[CRITICAL]** Pilar Prova representado com pelo menos 20% do conteudo do mes
- [ ] **[CRITICAL]** Pilar Processo representado com pelo menos 25% do conteudo do mes
- [ ] **[HIGH]** Pilar Pessoal representado com pelo menos 15% do conteudo do mes
- [ ] **[HIGH]** Nenhum pilar ultrapassa 40% do conteudo (desbalanceado)
- [ ] **[MEDIUM]** Pilares distribuidos ao longo das semanas (nao concentrados em uma semana so)

### Verificacao de Distribuicao

| Pilar | % Planejado | % Ideal | Status |
|-------|-------------|---------|--------|
| Problema (dor do publico) | {{pct_problema}}% | 25% | {{status_problema}} |
| Prova (cases, resultados) | {{pct_prova}}% | 25% | {{status_prova}} |
| Processo (educacao, metodo) | {{pct_processo}}% | 30% | {{status_processo}} |
| Pessoal (bastidores, humano) | {{pct_pessoal}}% | 20% | {{status_pessoal}} |

### Anti-Patterns de Pilares

- [ ] **[HIGH]** Nao ha semana inteira de Prova (proof stacking excessivo = percebido como vendedor)
- [ ] **[HIGH]** Nao ha semana inteira de Problema (negatividade excessiva = afasta audiencia)
- [ ] **[MEDIUM]** Pilar Pessoal aparece pelo menos 1x por semana (humanizar e continuo)
- [ ] **[MEDIUM]** Pilar Processo nao e so teoria -- tem aplicacao pratica em cada post educativo

---

## SECAO 2: Variedade de Formatos

### Mix de Formatos

- [ ] **[CRITICAL]** Pelo menos 3 formatos diferentes no calendario (Reels, Carrossel, Estatico)
- [ ] **[HIGH]** Formato dominante alinhado com o perfil (Reels 60-70% para pessoal, Carrossel 40-50% para agencia)
- [ ] **[HIGH]** Nenhum formato ultrapassa 70% do total (monotonia visual)
- [ ] **[MEDIUM]** Stories planejados diariamente (nao so feed)

### Verificacao por Perfil

#### @ivanfurtado.cdr (Pessoal)

| Formato | % Planejado | % Ideal | OK? |
|---------|-------------|---------|-----|
| Reels talking head | {{pct_reels_pessoal}}% | 60-70% | [ ] |
| Carrossel educativo | {{pct_carrossel_pessoal}}% | 20-25% | [ ] |
| Post estatico | {{pct_estatico_pessoal}}% | 5-10% | [ ] |
| Stories | {{freq_stories_pessoal}} | Diario (5-15/dia) | [ ] |

#### @cdrgroup.assessoria (Agencia)

| Formato | % Planejado | % Ideal | OK? |
|---------|-------------|---------|-----|
| Carrossel educativo longo | {{pct_carrossel_agencia}}% | 40-50% | [ ] |
| Reels case/demo | {{pct_reels_agencia}}% | 25-30% | [ ] |
| Post estatico dados | {{pct_estatico_agencia}}% | 15-20% | [ ] |
| Stories | {{freq_stories_agencia}} | Diario (3-8/dia) | [ ] |

### Inovacao

- [ ] **[MEDIUM]** Pelo menos 1 formato novo ou experimental no mes (collab post, carrossel interativo, Reel com formato criativo)
- [ ] **[LOW]** Formato experimental planejado em dia de menor risco (sabado ou terca)

---

## SECAO 3: Consistencia do Perfil

### Frequencia

- [ ] **[CRITICAL]** @ivanfurtado.cdr: minimo 4 posts/semana no feed
- [ ] **[CRITICAL]** @cdrgroup.assessoria: minimo 3 posts/semana no feed
- [ ] **[HIGH]** Nenhum gap de mais de 3 dias sem postar (em nenhum perfil)
- [ ] **[HIGH]** Stories planejados todos os dias uteis
- [ ] **[MEDIUM]** Frequencia consistente entre semanas (nao 7 posts na S1 e 2 na S4)

### Horarios

- [ ] **[HIGH]** Horarios de publicacao definidos e consistentes (nao aleatorios)
- [ ] **[MEDIUM]** Horarios baseados em dados de audiencia (picos de atividade)
- [ ] **[LOW]** Horarios diferenciados por perfil (pessoal e agencia podem ter picos diferentes)

### Series Recorrentes

- [ ] **[MEDIUM]** Series ativas mantidas no calendario (mesmos dias, mesma frequencia)
- [ ] **[MEDIUM]** Se nova serie planejada: tem pelo menos 4 episodios previstos
- [ ] **[LOW]** Nenhuma serie abandonada sem comunicacao (se encerrar, informar audiencia)

---

## SECAO 4: Alinhamento com Eventos e Sazonalidade

### Datas Comerciais

- [ ] **[HIGH]** Datas comerciais do mes identificadas e com conteudo planejado
- [ ] **[HIGH]** Preparacao antecipada: conteudo sobre datas importantes comeca 1-2 semanas antes
- [ ] **[MEDIUM]** Datas do nicho priorizadas sobre datas genericas (Dia do E-commerce > Dia da Agua)

### Datas Verificadas

| Data | Evento | Conteudo Planejado? | Perfil | OK? |
|------|--------|---------------------|--------|-----|
| {{data_1}} | {{evento_1}} | {{conteudo_1}} | {{perfil_1}} | [ ] |
| {{data_2}} | {{evento_2}} | {{conteudo_2}} | {{perfil_2}} | [ ] |
| {{data_3}} | {{evento_3}} | {{conteudo_3}} | {{perfil_3}} | [ ] |

### Contexto de Mercado

- [ ] **[HIGH]** Calendario considera momento atual do mercado (tendencias, noticias, mudancas de algoritmo)
- [ ] **[MEDIUM]** Espacos "flexiveis" reservados para conteudo reativo (noticias do momento)
- [ ] **[LOW]** Conteudo sazonal nao e generico (nao e "Feliz Dia das Maes" sem conexao com o nicho)

---

## SECAO 5: Alinhamento com Fase de Crescimento

### Fase Atual do Perfil

| Fase | Seguidores | Foco Principal | Este Perfil? |
|------|-----------|----------------|-------------|
| Lancamento | 0-1K | Frequencia + nicho definido | [ ] |
| Tracao | 1K-10K | Viralidade + formato que funciona | [ ] |
| Autoridade | 10K-50K | Prova social + conversao | [ ] |
| Escala | 50K+ | Repurposing + comunidade | [ ] |

### Adequacao a Fase

- [ ] **[HIGH]** Conteudo adequado a fase de crescimento do perfil
- [ ] **[HIGH]** Metas do mes sao realistas para o tamanho atual do perfil
- [ ] **[MEDIUM]** Se fase Lancamento: frequencia priorizada sobre perfeicao
- [ ] **[MEDIUM]** Se fase Autoridade: cases e prova social representam pelo menos 30%
- [ ] **[LOW]** Se fase Escala: estrategia de repurposing planejada (um conteudo -> multiplos formatos)

---

## SECAO 6: Cross-Posting e Estrategia Dual

### Coerencia entre Perfis

- [ ] **[CRITICAL]** Conteudo do perfil pessoal NAO e copia do perfil agencia (mesmo tema, abordagem diferente)
- [ ] **[HIGH]** Temas semanais alinhados entre perfis (mesmo assunto, tons diferentes)
- [ ] **[HIGH]** Perfil pessoal opina, perfil agencia educa (diferenciacao clara de abordagem)
- [ ] **[MEDIUM]** Cross-referencia sutil entre perfis (Ivan menciona CDR, CDR menciona Ivan -- com naturalidade)

### Verificacao de Cross-Posting

| Semana | Tema Compartilhado | @ivanfurtado.cdr (Tom) | @cdrgroup.assessoria (Tom) | OK? |
|--------|-------------------|------------------------|---------------------------|-----|
| S1 | {{tema_s1}} | {{tom_pessoal_s1}} | {{tom_agencia_s1}} | [ ] |
| S2 | {{tema_s2}} | {{tom_pessoal_s2}} | {{tom_agencia_s2}} | [ ] |
| S3 | {{tema_s3}} | {{tom_pessoal_s3}} | {{tom_agencia_s3}} | [ ] |
| S4 | {{tema_s4}} | {{tom_pessoal_s4}} | {{tom_agencia_s4}} | [ ] |

---

## SECAO 7: Regra 80/20 (Engajamento vs Venda)

### Equilibrio do Mes

- [ ] **[CRITICAL]** Maximo 20% do conteudo do mes e de venda/oferta direta
- [ ] **[HIGH]** Nao ha mais de 2 posts de venda consecutivos no mesmo perfil
- [ ] **[HIGH]** Posts de venda sao precedidos por pelo menos 2 posts de valor
- [ ] **[MEDIUM]** Venda distribuida ao longo do mes (nao concentrada na ultima semana)

### Classificacao de Posts

| Tipo | Qtd Planejada | % do Total | Ideal | OK? |
|------|---------------|-----------|-------|-----|
| Engajamento (educar, provocar) | {{qtd_engajamento}} | {{pct_engajamento}}% | ~60% | [ ] |
| Venda (case, oferta, CTA comercial) | {{qtd_venda}} | {{pct_venda}}% | ~20% | [ ] |
| Pessoal (bastidores, humano) | {{qtd_pessoal}} | {{pct_pessoal_tipo}}% | ~20% | [ ] |

---

## SECAO 8: Viabilidade de Producao

### Capacidade

- [ ] **[CRITICAL]** Volume total de posts e realista para a capacidade de producao
- [ ] **[HIGH]** Tempo de producao estimado para cada tipo de conteudo
- [ ] **[HIGH]** Conteudo que requer gravacao tem bloco de gravacao planejado
- [ ] **[MEDIUM]** Conteudo que requer design tem briefing pronto antes do prazo

### Recursos Necessarios

| Recurso | Necessario? | Disponivel? | OK? |
|---------|-------------|-------------|-----|
| Gravacao de video (Ivan) | {{recurso_video}} | {{disponivel_video}} | [ ] |
| Design de carrossel (CDR Design Squad) | {{recurso_design}} | {{disponivel_design}} | [ ] |
| Dados/metricas de clientes | {{recurso_dados}} | {{disponivel_dados}} | [ ] |
| Depoimentos/cases (autorizacao) | {{recurso_depoimentos}} | {{disponivel_depoimentos}} | [ ] |
| Fotos/prints de resultado | {{recurso_prints}} | {{disponivel_prints}} | [ ] |

---

## Score Final

### Por Secao

| Secao | Itens OK | Total | % | Score (0-10) |
|-------|----------|-------|---|-------------|
| 1. Pilares (4P) | /{{total_s1}} | {{total_s1}} | % | /10 |
| 2. Formatos | /{{total_s2}} | {{total_s2}} | % | /10 |
| 3. Consistencia | /{{total_s3}} | {{total_s3}} | % | /10 |
| 4. Eventos/Sazonalidade | /{{total_s4}} | {{total_s4}} | % | /10 |
| 5. Fase de Crescimento | /{{total_s5}} | {{total_s5}} | % | /10 |
| 6. Estrategia Dual | /{{total_s6}} | {{total_s6}} | % | /10 |
| 7. Regra 80/20 | /{{total_s7}} | {{total_s7}} | % | /10 |
| 8. Viabilidade | /{{total_s8}} | {{total_s8}} | % | /10 |
| **TOTAL** | **/{{total_geral}}** | **{{total_geral}}** | **%** | **/10** |

### CRITICAL Fails

| # | Item | Secao | Acao Necessaria |
|---|------|-------|-----------------|
| 1 | | | |
| 2 | | | |

### Veredito

- [ ] APROVADO (Score >= 8/10, Zero CRITICAL)
- [ ] APROVADO COM RESSALVAS (Score >= 6/10, Max 1 CRITICAL justificado)
- [ ] REPROVADO (Score < 6/10 ou > 1 CRITICAL)

### Observacoes

{{observacoes}}

---

*Squad Conteudo -- Calendario Editorial Checklist v1.0*
*Baseado em: Framework 4P + Estrategia Dual + Regra 80/20 + Padroes do nicho*
