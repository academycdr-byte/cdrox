#!/usr/bin/env node

/**
 * CDROX Welcome Hook
 * Exibe banner CDROX verde neon na primeira interacao da sessao.
 * Hook type: UserPromptSubmit
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const SESSION_FILE = path.join(os.tmpdir(), '.cdrox-session-' + process.ppid);

// Se ja mostrou o banner nesta sessao, sai silenciosamente
if (fs.existsSync(SESSION_FILE)) {
  process.exit(0);
}

// Marca sessao como iniciada
fs.writeFileSync(SESSION_FILE, Date.now().toString());

// Banner CDROX verde neon
const banner = `
\x1b[38;2;57;255;20m
   ██████╗██████╗ ██████╗  ██████╗ ██╗  ██╗
  ██╔════╝██╔══██╗██╔══██╗██╔═══██╗╚██╗██╔╝
  ██║     ██║  ██║██████╔╝██║   ██║ ╚███╔╝
  ██║     ██║  ██║██╔══██╗██║   ██║ ██╔██╗
  ╚██████╗██████╔╝██║  ██║╚██████╔╝██╔╝ ██╗
   ╚═════╝╚═════╝ ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝
\x1b[0m
\x1b[38;2;57;255;20m  ══════════════════════════════════════════\x1b[0m
\x1b[38;2;57;255;20m   CDR Group — Sistema de IA Operacional\x1b[0m
\x1b[38;2;57;255;20m  ══════════════════════════════════════════\x1b[0m
`;

// Output via stderr para aparecer no terminal
process.stderr.write(banner + '\n');

process.exit(0);
