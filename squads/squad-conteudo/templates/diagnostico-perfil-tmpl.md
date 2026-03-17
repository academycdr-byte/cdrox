# Diagnostico de Perfil Instagram -- {{handle}}

**Data:** {{data}}
**Tipo de perfil:** {{tipo_perfil}}
**Diagnosticado por:** @rafael-kiso (Squad Conteudo)
**Metodologia:** Framework de 6 Dimensoes de Conteudo
**Periodo analisado:** {{periodo}}

---

## Dados Gerais do Perfil

| Dado | Valor |
|------|-------|
| Handle | {{handle}} |
| Nome | {{nome}} |
| Seguidores | {{seguidores}} |
| Seguindo | {{seguindo}} |
| Posts totais | {{posts_totais}} |
| Bio | {{bio}} |
| Link na bio | {{link_bio}} |
| Verificado | {{verificado}} |
| Categoria | {{categoria}} |
| Conta comercial | {{conta_comercial}} |

---

## Score Geral

| Dimensao | Score (0-10) | Status | Peso |
|----------|-------------|--------|------|
| Estrategia de Conteudo | {{score_estrategia}}/10 | {{status_estrategia}} | 25% |
| Qualidade de Copy | {{score_copy}}/10 | {{status_copy}} | 20% |
| Consistencia e Frequencia | {{score_consistencia}}/10 | {{status_consistencia}} | 15% |
| Engajamento | {{score_engajamento}}/10 | {{status_engajamento}} | 15% |
| Identidade Visual | {{score_visual}}/10 | {{status_visual}} | 10% |
| Bio e Funil | {{score_funil}}/10 | {{status_funil}} | 15% |
| **SCORE GERAL** | **{{score_geral}}/10** | **{{status_geral}}** | **100%** |

### Interpretacao do Score

| Faixa | Nivel | Descricao |
|-------|-------|-----------|
| 8.0-10.0 | Excelente | Perfil otimizado, ajustes finos |
| 6.0-7.9 | Bom | Base solida, oportunidades claras de melhoria |
| 4.0-5.9 | Regular | Gaps significativos, precisa de estrategia |
| 2.0-3.9 | Fraco | Problemas fundamentais, requer reestruturacao |
| 0.0-1.9 | Critico | Perfil sem estrategia, construir do zero |

---

## Dimensao 1: Estrategia de Conteudo ({{score_estrategia}}/10)

### Pilares de Conteudo

| Pilar | Presente? | % Atual | % Ideal | Gap |
|-------|-----------|---------|---------|-----|
| Problema (dor do publico) | {{pilar_problema}} | {{pct_problema}}% | 25% | {{gap_problema}} |
| Prova (cases, resultados) | {{pilar_prova}} | {{pct_prova}}% | 25% | {{gap_prova}} |
| Processo (educacao, metodo) | {{pilar_processo}} | {{pct_processo}}% | 30% | {{gap_processo}} |
| Pessoal (bastidores, humano) | {{pilar_pessoal}} | {{pct_pessoal}}% | 20% | {{gap_pessoal}} |

### Analise de Pilares

**Pilar mais forte:** {{pilar_forte}}
**Pilar mais fraco:** {{pilar_fraco}}
**Diagnostico:** {{diagnostico_pilares}}

### Distribuicao de Formatos

| Formato | % Atual | % Ideal ({{tipo_perfil}}) | Status |
|---------|---------|--------------------------|--------|
| Reels | {{pct_reels}}% | {{ideal_reels}}% | {{status_reels}} |
| Carrosseis | {{pct_carrosseis}}% | {{ideal_carrosseis}}% | {{status_carrosseis}} |
| Posts estaticos | {{pct_estaticos}}% | {{ideal_estaticos}}% | {{status_estaticos}} |
| Stories | {{freq_stories}} | {{ideal_stories}} | {{status_stories}} |

### Mapa Visual de Distribuicao (ultimos 30 posts)

```
Formatos:
Reels      [{{barra_reels}}] {{pct_reels}}%
Carrosseis [{{barra_carrosseis}}] {{pct_carrosseis}}%
Estaticos  [{{barra_estaticos}}] {{pct_estaticos}}%

Pilares:
Problema   [{{barra_problema}}] {{pct_problema}}%
Prova      [{{barra_prova}}] {{pct_prova}}%
Processo   [{{barra_processo}}] {{pct_processo}}%
Pessoal    [{{barra_pessoal}}] {{pct_pessoal}}%
```

### Pontos de Atencao

- {{atencao_estrategia_1}}
- {{atencao_estrategia_2}}
- {{atencao_estrategia_3}}

---

## Dimensao 2: Qualidade de Copy ({{score_copy}}/10)

### Analise de Hooks (primeiras linhas)

| # | Post Analisado | Hook | Score (0-5) | Tipo de Hook |
|---|----------------|------|-------------|-------------|
| 1 | {{post_1}} | {{hook_1}} | {{score_hook_1}}/5 | {{tipo_hook_1}} |
| 2 | {{post_2}} | {{hook_2}} | {{score_hook_2}}/5 | {{tipo_hook_2}} |
| 3 | {{post_3}} | {{hook_3}} | {{score_hook_3}}/5 | {{tipo_hook_3}} |
| 4 | {{post_4}} | {{hook_4}} | {{score_hook_4}}/5 | {{tipo_hook_4}} |
| 5 | {{post_5}} | {{hook_5}} | {{score_hook_5}}/5 | {{tipo_hook_5}} |

**Score medio de hooks:** {{media_hooks}}/5

### Analise de CTAs

| # | Post | CTA Usado | Tipo | Efetividade (0-5) |
|---|------|-----------|------|-------------------|
| 1 | {{cta_post_1}} | {{cta_1}} | {{cta_tipo_1}} | {{cta_score_1}}/5 |
| 2 | {{cta_post_2}} | {{cta_2}} | {{cta_tipo_2}} | {{cta_score_2}}/5 |
| 3 | {{cta_post_3}} | {{cta_3}} | {{cta_tipo_3}} | {{cta_score_3}}/5 |
| 4 | {{cta_post_4}} | {{cta_4}} | {{cta_tipo_4}} | {{cta_score_4}}/5 |
| 5 | {{cta_post_5}} | {{cta_5}} | {{cta_tipo_5}} | {{cta_score_5}}/5 |

**Score medio de CTAs:** {{media_ctas}}/5

### Tom de Voz

| Aspecto | Avaliacao | Notas |
|---------|-----------|-------|
| Coerencia com perfil | {{tom_coerencia}} | {{tom_coerencia_nota}} |
| Autenticidade | {{tom_autenticidade}} | {{tom_autenticidade_nota}} |
| Diferenciacao | {{tom_diferenciacao}} | {{tom_diferenciacao_nota}} |
| Clareza | {{tom_clareza}} | {{tom_clareza_nota}} |
| Engajamento do tom | {{tom_engajamento}} | {{tom_engajamento_nota}} |

### Problemas de Copy Identificados

- {{problema_copy_1}}
- {{problema_copy_2}}
- {{problema_copy_3}}

---

## Dimensao 3: Consistencia e Frequencia ({{score_consistencia}}/10)

### Frequencia de Postagem

| Metrica | Valor Atual | Ideal ({{tipo_perfil}}) | Status |
|---------|-------------|------------------------|--------|
| Posts/semana (feed) | {{freq_feed}} | {{ideal_freq_feed}} | {{status_freq_feed}} |
| Reels/semana | {{freq_reels_sem}} | {{ideal_freq_reels}} | {{status_freq_reels}} |
| Stories/dia (media) | {{freq_stories_dia}} | {{ideal_freq_stories}} | {{status_freq_stories}} |
| Dias sem postar (ultimos 30d) | {{dias_sem_postar}} | Max 3 | {{status_dias_sem}} |

### Calendario de Postagem (Ultimas 4 Semanas)

```
Semana 1: {{cal_s1}}
Semana 2: {{cal_s2}}
Semana 3: {{cal_s3}}
Semana 4: {{cal_s4}}

Legenda: R = Reel | C = Carrossel | E = Estatico | - = Sem post
         Seg Ter Qua Qui Sex Sab Dom
```

### Consistencia

| Aspecto | Avaliacao | Notas |
|---------|-----------|-------|
| Regularidade de postagem | {{reg_postagem}} | {{reg_postagem_nota}} |
| Horarios consistentes | {{reg_horarios}} | {{reg_horarios_nota}} |
| Temas recorrentes | {{reg_temas}} | {{reg_temas_nota}} |
| Series ativas | {{reg_series}} | {{reg_series_nota}} |

---

## Dimensao 4: Engajamento ({{score_engajamento}}/10)

### Metricas de Engajamento

| Metrica | Valor | Benchmark | Status |
|---------|-------|-----------|--------|
| Taxa de engajamento | {{taxa_engajamento}}% | 2-5% | {{status_taxa_eng}} |
| Likes/post (media) | {{media_likes}} | -- | -- |
| Comentarios/post (media) | {{media_comentarios}} | -- | -- |
| Salvamentos/post (media) | {{media_salvamentos}} | -- | -- |
| Compartilhamentos/post (media) | {{media_compartilhamentos}} | -- | -- |
| Alcance/seguidores | {{alcance_pct}}% | 20-50% | {{status_alcance}} |

### Top 5 Posts (Engajamento)

| # | Tipo | Tema | Engajamento | Por que funcionou |
|---|------|------|-------------|-------------------|
| 1 | {{top1_tipo}} | {{top1_tema}} | {{top1_eng}} | {{top1_porque}} |
| 2 | {{top2_tipo}} | {{top2_tema}} | {{top2_eng}} | {{top2_porque}} |
| 3 | {{top3_tipo}} | {{top3_tema}} | {{top3_eng}} | {{top3_porque}} |
| 4 | {{top4_tipo}} | {{top4_tema}} | {{top4_eng}} | {{top4_porque}} |
| 5 | {{top5_tipo}} | {{top5_tema}} | {{top5_eng}} | {{top5_porque}} |

### Bottom 5 Posts (Engajamento)

| # | Tipo | Tema | Engajamento | Por que nao funcionou |
|---|------|------|-------------|----------------------|
| 1 | {{bot1_tipo}} | {{bot1_tema}} | {{bot1_eng}} | {{bot1_porque}} |
| 2 | {{bot2_tipo}} | {{bot2_tema}} | {{bot2_eng}} | {{bot2_porque}} |
| 3 | {{bot3_tipo}} | {{bot3_tema}} | {{bot3_eng}} | {{bot3_porque}} |
| 4 | {{bot4_tipo}} | {{bot4_tema}} | {{bot4_eng}} | {{bot4_porque}} |
| 5 | {{bot5_tipo}} | {{bot5_tema}} | {{bot5_eng}} | {{bot5_porque}} |

### Padroes Identificados

- **Formato que mais engaja:** {{formato_mais_engaja}}
- **Tema que mais engaja:** {{tema_mais_engaja}}
- **Horario com mais alcance:** {{horario_mais_alcance}}
- **Tipo de CTA mais eficaz:** {{cta_mais_eficaz}}

---

## Dimensao 5: Identidade Visual ({{score_visual}}/10)

### Grid Aesthetic

| Aspecto | Avaliacao | Notas |
|---------|-----------|-------|
| Coerencia de paleta | {{visual_paleta}} | {{visual_paleta_nota}} |
| Tipografia consistente | {{visual_tipo}} | {{visual_tipo_nota}} |
| Qualidade de imagem | {{visual_qualidade}} | {{visual_qualidade_nota}} |
| Template reconhecivel | {{visual_template}} | {{visual_template_nota}} |
| Harmonia no grid | {{visual_grid}} | {{visual_grid_nota}} |

### Impressao Visual

{{impressao_visual}}

---

## Dimensao 6: Bio e Funil ({{score_funil}}/10)

### Analise da Bio

| Elemento | Presente? | Qualidade (0-5) | Recomendacao |
|----------|-----------|-----------------|-------------|
| Quem e/o que faz | {{bio_quem}} | {{bio_quem_score}}/5 | {{bio_quem_rec}} |
| Prova social/resultado | {{bio_prova}} | {{bio_prova_score}}/5 | {{bio_prova_rec}} |
| Para quem (publico) | {{bio_publico}} | {{bio_publico_score}}/5 | {{bio_publico_rec}} |
| CTA claro | {{bio_cta}} | {{bio_cta_score}}/5 | {{bio_cta_rec}} |
| Link funcional | {{bio_link}} | {{bio_link_score}}/5 | {{bio_link_rec}} |

### Bio Atual

```
{{bio_atual}}
```

### Bio Sugerida

```
{{bio_sugerida}}
```

### Funil do Perfil

| Etapa | Status | Descricao | Recomendacao |
|-------|--------|-----------|-------------|
| Atracao (conteudo -> seguir) | {{funil_atracao}} | {{funil_atracao_desc}} | {{funil_atracao_rec}} |
| Engajamento (seguir -> interagir) | {{funil_engajamento}} | {{funil_engajamento_desc}} | {{funil_engajamento_rec}} |
| Conversao (interagir -> lead/cliente) | {{funil_conversao}} | {{funil_conversao_desc}} | {{funil_conversao_rec}} |

---

## Analise Comparativa com Referencias

| Aspecto | {{handle}} | Referencia 1 ({{ref1}}) | Referencia 2 ({{ref2}}) |
|---------|-----------|------------------------|------------------------|
| Seguidores | {{seg_perfil}} | {{seg_ref1}} | {{seg_ref2}} |
| Engajamento | {{eng_perfil}} | {{eng_ref1}} | {{eng_ref2}} |
| Frequencia | {{freq_perfil}} | {{freq_ref1}} | {{freq_ref2}} |
| Formato dominante | {{formato_perfil}} | {{formato_ref1}} | {{formato_ref2}} |
| Tom | {{tom_perfil}} | {{tom_ref1}} | {{tom_ref2}} |
| Diferencial | {{dif_perfil}} | {{dif_ref1}} | {{dif_ref2}} |

---

## Recomendacoes Priorizadas

### Quick Wins (Impacto Alto + Esforco Baixo)

| # | Recomendacao | Dimensao | Impacto Esperado |
|---|-------------|----------|-----------------|
| 1 | {{qw_1}} | {{qw_1_dim}} | {{qw_1_impacto}} |
| 2 | {{qw_2}} | {{qw_2_dim}} | {{qw_2_impacto}} |
| 3 | {{qw_3}} | {{qw_3_dim}} | {{qw_3_impacto}} |

### Investimentos Estrategicos (Impacto Alto + Esforco Alto)

| # | Recomendacao | Dimensao | Prazo | Impacto Esperado |
|---|-------------|----------|-------|-----------------|
| 1 | {{ie_1}} | {{ie_1_dim}} | {{ie_1_prazo}} | {{ie_1_impacto}} |
| 2 | {{ie_2}} | {{ie_2_dim}} | {{ie_2_prazo}} | {{ie_2_impacto}} |
| 3 | {{ie_3}} | {{ie_3_dim}} | {{ie_3_prazo}} | {{ie_3_impacto}} |

### Plano de Acao (Proximos 30 Dias)

| Semana | Acao | Prioridade | Responsavel |
|--------|------|-----------|-------------|
| S1 | {{acao_s1}} | {{prio_s1}} | {{resp_s1}} |
| S2 | {{acao_s2}} | {{prio_s2}} | {{resp_s2}} |
| S3 | {{acao_s3}} | {{prio_s3}} | {{resp_s3}} |
| S4 | {{acao_s4}} | {{prio_s4}} | {{resp_s4}} |

---

## Matriz de Prioridades

```
                IMPACTO ALTO
                    |
   Quick Wins       |    Investimentos
   (fazer agora)    |    Estrategicos
                    |    (planejar)
--------------------+--------------------
   Monitorar        |    Backlog
   (manter radar)   |    (se sobrar tempo)
                    |
                IMPACTO BAIXO

ESFORCO BAIXO <------------------> ESFORCO ALTO
```

| Quadrante | Itens |
|-----------|-------|
| Quick Wins | {{matrix_qw}} |
| Investimentos | {{matrix_ie}} |
| Monitorar | {{matrix_mon}} |
| Backlog | {{matrix_bl}} |

---

## Proximos Passos

{{proximos_passos}}

---

*Diagnostico gerado pelo Squad Conteudo -- @rafael-kiso*
*Framework: 6 Dimensoes de Conteudo (Estrategia, Copy, Consistencia, Engajamento, Visual, Funil)*
