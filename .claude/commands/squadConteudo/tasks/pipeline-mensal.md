Read squads/squad-conteudo/workflows/pipeline-mensal-completo.yaml to understand the complete 7-phase pipeline. Then execute it phase by phase:

PHASE 1 (Diagnostico): Load rafael-kiso agent (squads/squad-conteudo/agents/rafael-kiso.md). Scrape Instagram data using `node squads/cdr-design/scripts/scrape-instagram.mjs --profile {handle} --limit 30`. Analyze Content Hub metrics via Playwright. Present diagnostic.

PHASE 2 (Estrategia): Stay as rafael-kiso. Define monthly theme, review pillars, set KPIs, coordinate with Meta Ads if active. Get user approval.

PHASE 3 (Narrativa): Load paulo-cuenca agent (squads/squad-conteudo/agents/paulo-cuenca.md). Map theme to pillars using Cordilheira method. Define weekly arcs. Plan series. Distribute C/E/V. Get user approval.

PHASE 4 (Calendario): Switch back to rafael-kiso. Build calendar day by day with all fields (date, format, pillar, objective, title, brief, change, audience, signature). Present to user. Get approval.

PHASE 5 (Producao): Route each post to the correct agent by format:
- Reels → load brendan-kane (squads/squad-conteudo/agents/brendan-kane.md) for structure, then leandro-ladeira (squads/squad-conteudo/agents/leandro-ladeira.md) for copy
- Carrosseis → load paulo-cuenca for structure, then leandro-ladeira for copy
- Posts → load leandro-ladeira directly
- Stories → load icaro-de-carvalho (squads/squad-conteudo/agents/icaro-de-carvalho.md) for sequence, then leandro-ladeira for copy
Produce roteiro/copy for EVERY post in the calendar.

PHASE 6 (Visual — optional): If user wants visual production, hand off to CDR Design squad for carousel renders and Reel covers.

PHASE 7 (Content Hub): Use Playwright to create/update all posts in https://cdr-content-hub.vercel.app/calendar. Fill all fields including framework fields (hook, problem, solution, proof, CTA, caption, hashtags). Verify final state.

IMPORTANT: Present each phase's output to the user and get approval before moving to the next phase. Save all artifacts to squads/squad-conteudo/output/. This is the MASTER workflow — it replaces running individual tasks separately.

$ARGUMENTS