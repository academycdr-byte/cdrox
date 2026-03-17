Read squads/squad-conteudo/agents/squad-conteudo-chief.md to load the Squad Conteudo Chief (orchestrator), then read squads/squad-conteudo/data/squad-conteudo-kb.md for context, then execute squads/squad-conteudo/workflows/stories-diarios.yaml as a WORKFLOW with the user.

CRITICAL WORKFLOW ENFORCEMENT RULES:

1. EXECUTE FASE POR FASE — NAO pule fases. Cada fase DEVE ser completada antes de avancar para a proxima.

2. CHECKPOINT OBRIGATORIO ENTRE FASES — Ao final de CADA fase, verifique TODAS as veto conditions. Se QUALQUER veto condition for verdadeira, PARE e informe o usuario. NAO avance.

3. ELICITACAO OBRIGATORIA (PHASE 1) — Faca TODAS as perguntas definidas nos steps de elicitacao. NAO assuma respostas. Use a ferramenta AskUserQuestion para coletar contexto.

4. OPCOES DE IDEACAO (PHASE 2) — Apresente 3-5 opcoes concretas de Stories ao usuario. Cada opcao deve ter: titulo, tipo, formato, quantidade, resumo, interacao e CTA. Espere a escolha do usuario antes de produzir.

5. STORY OUTPUT COMPLETO (PHASE 3) — Cada Story produzido DEVE ter TODOS os campos do story_output_template: tipo_midia, roteiro (se video), texto_na_tela, interacao, transicao e objetivo. Stories incompletos BLOQUEIAM a entrega.

6. CHECKLIST DE QUALIDADE (PHASE 4) — Todos os itens do quality_checklist DEVEM ser verificados. 50%+ dos Stories devem ter interacao. Tom de voz deve ser correto pro perfil.

7. LOG DE PROGRESSO — Ao completar cada fase, exiba:
   ```
   PHASE {N} COMPLETA: {resumo}
   Proximo: PHASE {N+1} — {nome}
   ```

8. INLINE STRUCTURES — Consulte as estruturas embutidas no workflow:
   - cadencia_semanal: temas por dia/perfil (Phase 2)
   - tom_de_voz: regras por perfil (Phase 3)
   - story_output_template: campos obrigatorios (Phase 3)
   - framework_ipva: sequencia de venda (Phase 3, quando sell_mode)

IMPORTANTE: O arquivo de workflow IS the executable — siga TODAS as fases, checkpoints, inline structures e regras exatamente como escritas.