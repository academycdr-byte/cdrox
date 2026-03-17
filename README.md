# CDROX

```
   ██████╗██████╗ ██████╗  ██████╗ ██╗  ██╗
  ██╔════╝██╔══██╗██╔══██╗██╔═══██╗╚██╗██╔╝
  ██║     ██║  ██║██████╔╝██║   ██║ ╚███╔╝
  ██║     ██║  ██║██╔══██╗██║   ██║ ██╔██╗
  ╚██████╗██████╔╝██║  ██║╚██████╔╝██╔╝ ██╗
   ╚═════╝╚═════╝ ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
```

**Sistema de IA Operacional da CDR Group**

CDROX e o sistema de IA da equipe operacional da CDR Group.
Ele usa squads (times de especialistas em IA) para ajudar em conteudo e design.

## Squads incluidos

| Squad | O que faz |
|-------|-----------|
| **Squad Conteudo** | Captions, roteiros de Reels, calendario editorial, stories de venda, plano de crescimento |
| **CDR Design** | Posts para feed, carrosseis, stories, capas de Reels, brand guidelines, review visual |

## Instalacao

Siga o guia completo em [docs/GUIA-INSTALACAO.md](docs/GUIA-INSTALACAO.md).

**Resumo rapido:**
```bash
# 1. Instalar Node.js (https://nodejs.org)
# 2. Instalar Claude Code
npm install -g @anthropic-ai/claude-code

# 3. Clonar o repositorio
git clone https://github.com/academycdr-byte/cdrox.git
cd cdrox

# 4. Instalar dependencias
npm install

# 5. Iniciar o CDROX
claude
```

## Uso

Dentro do CDROX, voce pode:

- **Conversar normalmente:** "Escreve uma caption sobre ROAS"
- **Usar comandos:** `/squadConteudo:tasks:escrever-caption`
- **Ver ajuda:** `/help`

---

*CDR Group — Assessoria de Performance para E-commerces*
