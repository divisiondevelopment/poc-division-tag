# Division Tag — Tiago Roglio

Cartões da Division Tag. Cada pessoa tem uma página: `/tiago`, `/bernardo` e `/leonardo`.

## Perfil

Edite `src/lib/mock-profile.ts`. O objeto `leonardo` está vazio de propósito.

Ainda pendente, para colar nesse arquivo:

- E-mail
- Site
- LinkedIn, Instagram e GitHub
- Foto em `public/avatars/avatar.jpg` (sem o arquivo, o círculo mostra as iniciais TR)
- Texto do evento da noite (`eventMode.context`)

A URL de produção está em `profileUrl`.

## QR Code

O QR de cada página aponta para a própria URL de produção com `?v=1` (`/tiago`, `/bernardo` ou `/leonardo`), mesmo com a página aberta em localhost.

- Com `?v=1`, o popup do visitante abre sozinho e a página registra `scan`.
- Sem `?v=1`, o popup não abre sozinho.

## Planilha

O Tiago cria a planilha, cola `scripts/contact-log.gs` no Apps Script e implanta como Web App (executar como ele, acesso de qualquer pessoa). A URL vai na variável de ambiente ``, no local e na Vercel. Ela fica só no servidor.

Colunas da planilha (a linha 1 é o cabeçalho, criado pelo script):

| data/hora | tipo | id do visitante | nome | empresa | whatsapp | id | pagina | email | evento |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

- `tipo`: `scan`, `envio`, `pulou` ou `lista`. `empresa` só vem do "Trocar contato" (opcional). `evento` é o slug do Modo Evento (`expo-x`) e fica vazio fora dele.
- `pagina` é a página escaneada ou, no `envio`, o destinatário (`tiago`, `bernardo`, `leonardo`…).
- "Trocar contato" faz uma única requisição com `recipients` (um destinatário no perfil comum; o grupo todo no Modo Evento, com "Enviar para toda a equipe"). A API grava uma linha por destinatário, com `id` = `{id}:{pagina}`, e só responde sucesso se a planilha confirmar todas; se falhar, nada é considerado enviado e o formulário mostra o erro. Repetir o mesmo envio não duplica linhas.
- Quem já tinha a planilha com o formato antigo (sem `empresa` e `evento`, com `evento` no lugar de `tipo`) deve começar uma aba nova, ou inserir a coluna `empresa` depois de `nome`, trocar o cabeçalho `evento` por `tipo`, mover `id do evento` para `id` e acrescentar `evento` no fim, e colar o script novo.

Sem essa variável o card continua no ar. O "Trocar contato" sem a variável só conta como enviado em `npm run dev` (`NODE_ENV=development`); em qualquer outro ambiente mostra o erro. `scan`, `envio` e `pulou` ficam na fila do navegador e saem na próxima abertura, quando a URL existir.

## Dev

```bash
npm run dev
```
