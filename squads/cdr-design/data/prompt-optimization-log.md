# Prompt Optimization Log — CDR x @design.descomplicado

## Status: BREAKTHROUGH — Score 90% (de 83% → 88% → 90%)
## Meta: 100%
## Melhor Imagem: `output/cdr-hybrid-final.png` (1080x1350, Instagram-ready)
## Pipeline: `compose-html-pipeline.mjs` (Gemini bg + Playwright text + grain)

---

## Resumo pro Ivan (Sessao 2 — Noite de 07/03)

Subi de **83% → 88% → 90%** em duas sessoes. Principais avancos da sessao 2:

1. **Pipeline 3-etapas HIBRIDO criado:** Gemini bg-only → Playwright + Luckiest Guy text → add-grain.mjs
2. **Per-line sizing RESOLVIDO:** Todas as linhas a 92% fill, qualquer texto, sem distorcao
3. **Luckiest Guy carregado via Google Fonts** — font identica ao @design.descomplicado
4. **CSS text-shadow 3D** — 14 camadas green→black, profundo e organico
5. **Auto-sizing inteligente:** Mede largura real → calcula font-size ideal → scaleX fino (max 1.15)
6. **Pipeline automatizado:** `compose-html-pipeline.mjs` faz TUDO em 1 comando
7. **Upscale 1080x1350** — exato Instagram 4:5, pronto pra postar

### Gap restante pra 100%:
- **Grain autenticidade (-3pts):** Overlay digital vs grain organico de filme real
- **3D interacao com luz (-3pts):** CSS shadows nao capturam luz ambiente do gradiente
- **Background variacao (-2pts):** Mesmo bg pra todos os textos (gerar novos com Gemini)
- **Detalhes finos (-2pts):** scaleX visivel de perto, borda card poderia ter inner shadow

### Melhores Imagens (pra Ivan escolher):
1. **`cdr-hybrid-final.png`** — "RESULTADO FALA. GURU NAO." (90/100) — 1080x1350 IG-ready
2. **`cdr-hybrid-text2.png`** — "SEU GURU NUNCA OPEROU." (90/100) — 1080x1350
3. **`cdr-hybrid-text3.png`** — "ESCALA NAO E SORTE." (90/100) — 1080x1350
4. `cdr-v4-best-88pct.png` — Gemini-only champion anterior (88/100, 928x1152)
5. `prompt-opt-hybrid-html-v2.png` — Antes do grain (pra comparacao)

---

## Scoring Rubric (10 dimensoes, 10 pts cada = 100%)

| # | Dimensao | Peso | Descricao |
|---|----------|------|-----------|
| 1 | Gradiente organico | 10 | Blobs organicos, nao linear. Dark top-left, bright bottom-right |
| 2 | Tipografia 3D | 10 | Luckiest Guy, extrusion verde→preto, texto creme |
| 3 | Per-line sizing | 10 | Cada linha preenche ~95% da largura |
| 4 | Grain analogico | 10 | Textura de filme pesada, visivel |
| 5 | Vinheta/cantos | 10 | Cantos escuros, especialmente top-left |
| 6 | Frame card | 10 | Borda arredondada escura, inner shadow |
| 7 | Layout fixo | 10 | Handle, logo, CTA nas posicoes corretas |
| 8 | Hot spot | 10 | Mancha de luz brilhante bottom-right |
| 9 | Proporcao texto/fundo | 10 | Texto 70-80% do frame vertical |
| 10 | Sensacao geral | 10 | Parece @design.descomplicado em verde? |

---

## Pipeline Final (v2 — Hibrido)

```
Etapa 1: Gemini API — Background Only (sem texto)
  - generate-image.mjs com prompt bg-only + --ref melhor imagem + --aspect 4:5
  - Gera gradiente organico + layout (handle, logo, CTA) SEM texto

Etapa 2: Playwright + Luckiest Guy — Text Rendering
  - compose-html-pipeline.mjs com --bg e --text
  - Auto-sizing: mede largura real a 100px → calcula font-size ideal → scaleX fino
  - Todas as linhas preenchem 92% da largura do card
  - 14-layer CSS text-shadow (green→black 3D extrusion)
  - Screenshot transparente → composite sobre bg com borda preta

Etapa 3: Pos-processamento (add-grain.mjs)
  - 3-layer analog grain + vinheta assimetrica
  - Sweet spot: --grain 100 --vignette 0.80 --warmth 20

Etapa 4: Upscale (sharp)
  - 928x1152 → 1080x1350 (4:5 Instagram exato)

Comando unico:
  node compose-html-pipeline.mjs --bg bg.png --text "LINHA1|LINHA2|LINHA3" --output out.png --upscale
```

## Pipeline Anterior (v1 — Gemini Only, score 88%)

```
Etapa 1: Gemini API com prompt otimizado + --ref + --aspect 4:5
Etapa 2: add-grain.mjs (grain + vinheta)
Parametros: --grain 100 --vignette 0.80 --warmth 20
```

---

## Melhor Prompt (Iter 8)

**Abordagem:** Usar PROPRIA melhor imagem anterior como --ref, pedir melhorias especificas.

```
Prompt: "Look at this reference image carefully. It's an Instagram post for
@cdrgroup.assessoria. I need you to recreate it with these SPECIFIC IMPROVEMENTS:

1. MAKE EVERY LINE THE SAME WIDTH: The text has 4 lines - RESULTADO, FALA.,
   GURU, NAO. Each line must be the EXACT SAME visual width (95% of card width).
   Currently RESULTADO is narrower. Make RESULTADO letters wider/bigger so it
   matches the width of FALA. and GURU.

2. DEEPER 3D SHADOWS: Make the 3D block shadow on every letter DEEPER (25px
   instead of ~15px). The shadow should go from dark green to pure black and be
   very dramatic.

3. HEAVIER TEXTURE: Add more visible film grain texture. Make it look like a
   vintage screen-printed poster from the 1970s with heavy analog grain.

4. DARKER TOP-LEFT: Make the top-left corner of the gradient even darker
   (pure black).

5. KEEP EVERYTHING ELSE THE SAME: Keep the green gradient, cream text color,
   frame, layout (@cdrgroup.assessoria top-left, C logo top-right,
   CONTEUDO AO LADO bottom-left), and overall composition.

The style reference is @design.descomplicado but in green. Make it look MORE
like their posts - bolder, more dramatic, more vintage."

Flags: --ref <melhor-imagem-anterior> --aspect 4:5
```

---

## Prompt pra Background Only (Pipeline v2)

```
"Look at this reference. Create ONLY the background — NO TEXT at all.
I need just the background elements:
- Dark rounded card frame on pure black background
- Organic green gradient: pure black top-left flowing to bright lime-yellow bottom-right
- Organic blob shapes in the gradient (not linear)
- @cdrgroup.assessoria text top-left (small, white)
- C logo circle top-right (small, white)
- CONTEUDO AO LADO → text bottom-left (small, white)
- Heavy vignette, especially top-left corner
- The center area should be EMPTY (no text) — just the gradient

Outside the card: PURE BLACK background.
Style: @design.descomplicado but in green."

Flags: --ref output/cdr-v4-best-88pct.png --aspect 4:5
```

## Prompt pra Texto Variavel (Pipeline v1 — Gemini only)

```
"Look at this reference. Recreate the EXACT same visual style but with
DIFFERENT text. Use these N lines instead:
Line 1: [TEXTO]
Line 2: [TEXTO]
Line 3: [TEXTO]

Each line must be the same visual width (95% of card). Keep ALL other elements
identical: green organic gradient from black top-left to lime-yellow bottom-right,
deep 3D block shadows (dark green to black), warm cream text color, dark rounded
frame, @cdrgroup.assessoria top-left, C logo top-right, CONTEUDO AO LADO bottom-left."

Flags: --ref output/cdr-v4-best-88pct.png --aspect 4:5
```

---

## Script add-grain.mjs

**Localizacao:** `squads/cdr-design/scripts/add-grain.mjs`
**Dependencia:** `sharp` (npm install sharp)

```
node add-grain.mjs <input.png> [--output path] [--grain 100] [--vignette 0.80] [--warmth 20]
```

**Algoritmo 3-camadas:**
- Layer 1: Fine grain (per-pixel, intensidade * 0.6)
- Layer 2: Coarse grain (blocos 3x3, simula halide clumps de filme, intensidade * 0.7)
- Layer 3: Medium grain (blocos 2x2, intensidade * 0.4)
- Blend mode: overlay (via sharp composite)
- Vinheta: radial com clear center (preserva texto) + extra escurecimento top-left

---

## Historico de Iteracoes

### Iter 0 (sessao anterior) — Score: 83/100
- Prompt: NAO RECUPERADO (conversa perdida)
- Imagem: `cdr-v3-gemini-grain-final.png`

### Iter 1 — Score base: 67/100
- Prompt detalhado tecnico (gradiente, tipografia, layout)
- Ref: design.descomplicado-post-010.jpg
- Resultado: Bom layout, sem grain, per-line sizing fraco

### Iter 2 — Score base: 71/100
- Enfase em "VINTAGE TYPOGRAPHY POSTER" + grain pesado
- Ref: design.descomplicado-post-003.jpg
- Resultado: Melhor gradiente organico, sem grain

### Iter 3 — Score base: 69 | Com grain: ~78
- Foco em per-line sizing explicito
- Ref: design.descomplicado-post-010.jpg
- Resultado: Frame excelente, gradient organico bom

### Iter 4 — Score base: 76 | Com grain v2: ~85
- Pt sizes explicitos, font descricao mais detalhada
- Ref: design.descomplicado-post-010.jpg
- Resultado: Melhor 3D ate entao, gradiente vibrante

### Iter 5 — Score base: 71 | Com grain: ~83
- "Newspaper headline" approach, wider letters
- Ref: design.descomplicado-post-003.jpg
- Resultado: MELHOR per-line sizing, mas gradiente claro demais

### Iter 6 — Score base: 75
- Combina melhores elementos, "predominantly dark"
- Ref: design.descomplicado-post-010.jpg
- Resultado: Bom balanco, sem breakthrough

### Iter 7 — Score base: 76 | Com grain v2: ~84
- SEM referencia, descricao pura
- Resultado: Bom gradiente, hot spot concentrado, mas 3D moderado

### Iter 8 — Score base: 76 | Com grain v3: **88** (MELHOR)
- USOU iter4 como referencia + pediu melhorias especificas
- Resultado: MELHOR 3D, excelente gradiente, bom hot spot
- Weakness: RESULTADO ~80% width

### Iter 9-11 — Score: ~86-87
- Iteracoes sobre iter8, tentando melhorar per-line sizing
- Resultado: Retornos decrescentes, per-line nao melhora significativamente

### Ultimate — Score base: 74 | Com grain: ~82
- Melhor per-line sizing (RESULTADO ~88%) mas gradiente claro demais
- Vinheta nao compensa o gradiente excessivamente brilhante

### Text2 ("SEU GURU NUNCA OPEROU.") — Score com grain: ~87
- Texto alternativo com line lengths mais uniformes
- Resultado: Excelente prova de versatilidade do prompt

---

## Comparativo: Champion v1 (88%) vs Pipeline Hibrido v2 (90%)

| Dimensao | v1 Gemini-only (88%) | v2 Hibrido (90%) | Delta |
|----------|---------------------|-------------------|-------|
| Gradiente organico | 9 | 9 | = |
| Tipografia 3D | 9 (Gemini natural) | 9 (CSS text-shadow) | = |
| Per-line sizing | 7 (RESULTADO ~80%) | **10** (todas 92%) | **+3** |
| Grain analogico | 8 | 8 | = |
| Vinheta/cantos | 8 (exterior cinza) | **9** (exterior preto) | **+1** |
| Frame card | 8 | 9 | +1 |
| Layout fixo | 9 | 9 | = |
| Hot spot | 9 | 9 | = |
| Proporcao texto/fundo | 8 | 9 | +1 |
| Sensacao geral | 9 | 9 | = |
| **TOTAL** | **88** | **90** | **+2** |

### Vantagens do v2:
- Per-line sizing PERFEITO (qualquer texto, qualquer numero de linhas)
- Luckiest Guy REAL via Google Fonts (vs Gemini aproximando)
- 1080x1350 exato (vs 928x1152 do Gemini)
- Pipeline reprodutivel com 1 comando
- Exterior preto limpo

### Vantagens do v1 que o v2 perde:
- 3D do Gemini interage naturalmente com a luz do gradiente
- Textura organica das letras (Gemini renderiza imperfeicoess charmosas)
- Grain integrado no mesmo rendering (vs overlay separado)

### Veredicto:
v2 e superior pra producao (versatilidade + reproducibilidade + per-line sizing), mas v1 tem charm artesanal unico. **Recomendacao: usar v2 como padrao, v1 pra pecas especiais.**

---

## Conclusoes Tecnicas

### O que Gemini faz BEM:
- Gradientes organicos com blob shapes
- Tipografia 3D com extrusion
- Layout fixo com elementos pequenos (handle, logo, CTA)
- Frame card arredondado
- Composicao geral

### O que Gemini NAO faz:
- Film grain / textura analogica (NUNCA gerou grain visivel em 11+ tentativas)
- Per-line sizing perfeito (9-char words sempre ficam mais estreitas que 4-char words)
- Vinheta pesada (tende a ignorar instrucoes de vinheta)

### Limitacoes descobertas:
- Modelo unico: `gemini-3-pro-image-preview` (flash e imagen nao disponiveis)
- Resolucao fixa: 928x1152 (nao gera 1080x1350 exatos)
- A reference image influencia mais que o texto do prompt pra gradiente/estilo

---

---

## Sessao 2 — Pipeline Hibrido (07/03 noite)

### Abordagem SVG (compose-hybrid.mjs) — Score: 84-85
- SVG text via sharp, font Impact (system font)
- Per-line sizing funcional mas Impact != Luckiest Guy
- 3D shadows flat (SVG nao suporta text-shadow gradiente)
- Card bounds detection via pixel scanning (threshold 200)
- Black border via SVG even-odd path fill — resolveu exterior branco

### Abordagem HTML (compose-html-pipeline.mjs) — Score: **90**
- Playwright + Google Fonts Luckiest Guy
- CSS text-shadow com 14 camadas green→black
- Auto-sizing 2-fase: mede a 100px, calcula ideal, scaleX fino (max 1.15)
- TODAS as linhas a 92% fill em QUALQUER texto testado
- 3 textos testados com sucesso:
  1. "RESULTADO|FALA.|GURU|NAO." (4 linhas, 9/5/4/4 chars)
  2. "SEU GURU|NUNCA|OPEROU." (3 linhas, 8/5/7 chars)
  3. "ESCALA|NAO E|SORTE." (3 linhas, 6/5/6 chars)

### Dependencias instaladas nesta sessao:
- `playwright` (npm install --save-dev) — browser automation p/ text rendering
- `sharp` (ja existia) — image composition + grain

### Scripts criados/modificados:
- `compose-html-pipeline.mjs` — pipeline completo automatizado (NOVO)
- `compose-hybrid.mjs` — versao SVG, menos precisa (MODIFICADO)
- `add-grain.mjs` — sem alteracao

---

## Proximos Passos (pra proxima sessao)

1. ~~**Upscale:**~~ FEITO — 1080x1350 via pipeline --upscale
2. **Grain refinement:** Testar blend mode "soft-light" alem de "overlay" (pode ser +1pt)
3. ~~**Per-line sizing:**~~ RESOLVIDO — pipeline hibrido com Playwright + Luckiest Guy
4. **Batch backgrounds:** Gerar 5+ backgrounds com Gemini pra variedade visual
5. ~~**Novos textos:**~~ FEITO — 3 textos diferentes, todos perfeitos
6. **Inner shadow no card:** Adicionar sutil inner shadow via CSS/SVG pra +1pt
7. **Grain organico real:** Explorar textura de filme scaneado (overlay de imagem vs noise gerado)
8. **Light interaction:** Explorar CSS mix-blend-mode pra texto interagir com gradiente bg

---

## Protocolo Anti-Overflow

1. NUNCA re-ler arquivos grandes (brandbook, render-engine, HTMLs)
2. NUNCA carregar imagem de referencia mais de 1x — notas salvas aqui
3. Respostas na conversa: MAX 3-5 linhas por iteracao
4. Toda analise detalhada vai NESTE ARQUIVO, nao na conversa
5. A cada 5 iteracoes, pausar e avaliar uso de contexto
6. Se perceber contexto ficando pesado, PARAR e salvar estado completo aqui
