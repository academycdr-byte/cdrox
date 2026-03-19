# Guia de Instalacao do CDROX

Este guia vai te levar do zero ate ter o CDROX funcionando no seu computador.
Siga cada passo na ordem. Se travar em algum, manda mensagem pro Ivan.

---

## Antes de comecar

Voce vai precisar de:
- Um computador (Windows ou Mac)
- Conexao com a internet
- Cerca de 20 minutos

---

## Passo 1: Instalar o Node.js

O Node.js e um programa que roda por tras do CDROX. Voce so precisa instalar, nao precisa saber usar.

### Windows

1. Abra o navegador e acesse: **https://nodejs.org**
2. Clique no botao verde grande escrito **"LTS"** (e o da esquerda)
3. Vai baixar um arquivo `.msi` — abra ele
4. Clique **Next** em tudo, nao precisa mudar nada
5. Clique **Install** e espere terminar
6. Clique **Finish**

### Mac

1. Abra o navegador e acesse: **https://nodejs.org**
2. Clique no botao verde grande escrito **"LTS"** (e o da esquerda)
3. Vai baixar um arquivo `.pkg` — abra ele
4. Clique **Continuar** em tudo
5. Clique **Instalar** e coloque sua senha quando pedir
6. Clique **Fechar**

### Verificar se deu certo

1. Abra o **Terminal**:
   - **Windows:** Aperte `Win + R`, digite `cmd` e aperte Enter
   - **Mac:** Aperte `Cmd + Espaco`, digite `Terminal` e aperte Enter
2. Digite o seguinte e aperte Enter:
   ```
   node --version
   ```
3. Deve aparecer algo como `v22.x.x` — se apareceu, ta instalado!

---

## Passo 2: Instalar o Claude Code

O Claude Code e a ferramenta de IA que roda o CDROX.

### Windows e Mac (mesmo processo)

1. Abra o **Terminal** (mesmo que usou no passo anterior)
2. Digite o seguinte e aperte Enter:
   ```
   npm install -g @anthropic-ai/claude-code
   ```
3. Espere terminar (pode demorar 1-2 minutos)
4. Para verificar, digite:
   ```
   claude --version
   ```
5. Deve aparecer a versao do Claude Code

### Fazer login no Claude

1. No terminal, digite:
   ```
   claude
   ```
2. Na primeira vez, ele vai pedir para voce fazer login
3. Vai abrir uma pagina no navegador
4. Faca login com a **conta da CDR:**
   - **E-mail:** academy.cdr@gmail.com
   - **Senha:** O Ivan vai te passar pelo WhatsApp
5. Depois de logar, volte pro terminal — ele ja vai estar conectado
6. Digite `/exit` para sair por enquanto

> **IMPORTANTE:** Essa conta e compartilhada pela equipe. Nao mude a senha e nao altere as configuracoes da conta.

---

## Passo 3: Instalar o Git

O Git e um programa que baixa e atualiza o CDROX automaticamente.

### Windows

1. Acesse: **https://git-scm.com/download/win**
2. O download comeca automaticamente
3. Abra o arquivo baixado
4. Clique **Next** em TUDO (nao mude nenhuma opcao)
5. Clique **Install** e espere
6. Clique **Finish**
7. **FECHE o terminal e abra de novo** (importante!)

### Mac

O Git ja vem instalado no Mac! Se nao tiver:
1. Abra o Terminal
2. Digite `git --version`
3. Se pedir pra instalar, clique **Instalar** na janela que aparecer

### Verificar se deu certo

1. Abra o Terminal (se ainda nao abriu)
2. Digite:
   ```
   git --version
   ```
3. Deve aparecer algo como `git version 2.x.x`

---

## Passo 4: Baixar o CDROX

Agora vamos baixar o CDROX pro seu computador.

### Windows

1. Abra o **Terminal** (Win + R → `cmd` → Enter)
2. Digite os comandos abaixo, um por vez, apertando Enter apos cada um:
   ```
   cd %USERPROFILE%\Desktop
   ```
   ```
   git clone https://github.com/academycdr-byte/cdrox.git
   ```
3. Vai aparecer uma pasta chamada **cdrox** na sua Area de Trabalho

### Mac

1. Abra o **Terminal**
2. Digite os comandos abaixo, um por vez:
   ```
   cd ~/Desktop
   ```
   ```
   git clone https://github.com/academycdr-byte/cdrox.git
   ```
3. Vai aparecer uma pasta chamada **cdrox** na sua Mesa

---

## Passo 5: Instalar as dependencias

Algumas funcionalidades extras precisam de pacotes adicionais.

1. No terminal, entre na pasta do CDROX:
   - **Windows:**
     ```
     cd %USERPROFILE%\Desktop\cdrox
     ```
   - **Mac:**
     ```
     cd ~/Desktop/cdrox
     ```
2. Digite:
   ```
   npm install
   ```
3. Espere terminar (pode demorar 2-3 minutos)

---

## Passo 6: Configurar as chaves de API

Algumas funcoes do CDROX precisam de chaves de acesso (APIs). Voce so precisa fazer isso uma vez.

1. No terminal, certifique-se que esta dentro da pasta `cdrox`:
   - **Windows:**
     ```
     cd %USERPROFILE%\Desktop\cdrox
     ```
   - **Mac:**
     ```
     cd ~/Desktop/cdrox
     ```

2. Crie o arquivo de configuracao copiando o modelo:
   - **Windows:**
     ```
     copy .env.example .env
     ```
   - **Mac:**
     ```
     cp .env.example .env
     ```

3. Abra o arquivo `.env` para editar:
   - **Windows:**
     ```
     notepad .env
     ```
   - **Mac:**
     ```
     nano .env
     ```

4. Preencha a chave do Gemini (o Ivan vai te passar pelo WhatsApp):
   ```
   GEMINI_API_KEY=cole-a-chave-aqui
   ```

5. Salve o arquivo:
   - **Windows (Notepad):** Ctrl + S e feche
   - **Mac (nano):** Ctrl + O, Enter, depois Ctrl + X

> **IMPORTANTE:** O arquivo `.env` e pessoal e NAO vai pro GitHub. Se voce reinstalar o CDROX, vai precisar criar de novo.

---

## Passo 7: Abrir o CDROX

Aqui e onde a magia acontece!

1. No terminal, certifique-se que esta dentro da pasta `cdrox`:
   - **Windows:**
     ```
     cd %USERPROFILE%\Desktop\cdrox
     ```
   - **Mac:**
     ```
     cd ~/Desktop/cdrox
     ```
2. Digite:
   ```
   claude
   ```
3. O CDROX vai iniciar e mostrar o banner verde:
   ```
      ██████╗██████╗ ██████╗  ██████╗ ██╗  ██╗
     ██╔════╝██╔══██╗██╔══██╗██╔═══██╗╚██╗██╔╝
     ██║     ██║  ██║██████╔╝██║   ██║ ╚███╔╝
     ██║     ██║  ██║██╔══██╗██║   ██║ ██╔██╗
     ╚██████╗██████╔╝██║  ██║╚██████╔╝██╔╝ ██╗
      ╚═════╝╚═════╝ ╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝

     CDR Group — Sistema de IA Operacional
   ```
4. Pronto! Agora e so digitar o que voce precisa.

---

## Como usar no dia a dia

### Abrindo o CDROX (todo dia)

Sempre que quiser usar o CDROX:
1. Abra o Terminal
2. Digite:
   - **Windows:** `cd %USERPROFILE%\Desktop\cdrox && claude`
   - **Mac:** `cd ~/Desktop/cdrox && claude`

### Dica: Criar atalho (Windows)

1. Clique com o botao direito na Area de Trabalho
2. **Novo** → **Atalho**
3. Na localizacao, cole:
   ```
   cmd /k "cd %USERPROFILE%\Desktop\cdrox && claude"
   ```
4. Clique **Avancar**
5. No nome, digite: **CDROX**
6. Clique **Concluir**
7. Agora e so dar dois cliques no atalho!

### Dica: Criar atalho (Mac)

1. Abra o app **Automator** (busque no Spotlight com Cmd + Espaco)
2. Escolha **Aplicativo**
3. Adicione a acao **Executar Script Shell**
4. Cole:
   ```
   cd ~/Desktop/cdrox && open -a Terminal .
   ```
5. Salve na Mesa com o nome **CDROX**

---

## Comandos mais usados

### Conteudo (Squad Conteudo)

| O que voce quer | Comando |
|-----------------|---------|
| Escrever uma caption | `/squadConteudo:tasks:escrever-caption` |
| Criar roteiro de Reels | `/squadConteudo:tasks:roteiro-reels` |
| Montar calendario do mes | `/squadConteudo:tasks:criar-calendario` |
| Criar stories de venda | `/squadConteudo:tasks:stories-venda` |
| Diagnosticar perfil | `/squadConteudo:tasks:diagnostico-perfil` |

### Design (CDR Design)

| O que voce quer | Comando |
|-----------------|---------|
| Criar post pra feed | `/cdrDesign:tasks:create-feed-post` |
| Criar carrossel | `/cdrDesign:tasks:create-carousel` |
| Criar kit de stories | `/cdrDesign:tasks:create-stories-kit` |
| Criar capa de Reels | `/cdrDesign:tasks:create-reels-cover` |
| Revisar qualidade visual | `/cdrDesign:tasks:review-visual-quality` |

### Comandos do sistema

| O que faz | Comando |
|-----------|---------|
| Sair do CDROX | `/exit` |
| Limpar a conversa | `/clear` |
| Ver ajuda | `/help` |

---

## Atualizando o CDROX

Quando o Ivan avisar que tem atualizacao:

1. Abra o Terminal
2. Entre na pasta do CDROX:
   - **Windows:** `cd %USERPROFILE%\Desktop\cdrox`
   - **Mac:** `cd ~/Desktop/cdrox`
3. Digite:
   ```
   git pull
   ```
4. Pronto, atualizado!

---

## Problemas comuns

### "node nao e reconhecido como comando"
→ Feche o terminal e abra de novo. Se continuar, reinstale o Node.js (Passo 1).

### "npm nao e reconhecido como comando"
→ Mesmo que acima — feche e abra o terminal. Se persistir, reinstale o Node.js.

### "claude nao e reconhecido como comando"
→ Rode novamente: `npm install -g @anthropic-ai/claude-code`

### "git nao e reconhecido como comando"
→ Reinstale o Git (Passo 3) e **feche e abra o terminal depois**.

### "GEMINI_API_KEY nao configurada" ou pede chave de API
→ Voce esqueceu de criar o arquivo `.env`. Volte ao Passo 6.

### "Permission denied" ou "Acesso negado"
→ **Windows:** Abra o terminal como Administrador (clique direito → Executar como administrador)
→ **Mac:** Coloque `sudo` antes do comando (ex: `sudo npm install -g @anthropic-ai/claude-code`)

### O CDROX nao mostra o banner verde
→ Certifique-se que esta dentro da pasta `cdrox` antes de digitar `claude`.

### Nao consigo fazer login no Claude
→ Manda mensagem pro Ivan com o erro que apareceu.

---

## Precisa de ajuda?

Manda mensagem pro Ivan no WhatsApp com:
1. Uma foto/print do erro que apareceu
2. Em qual passo voce travou

---

*CDROX v1.0 — CDR Group*
