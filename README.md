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

Cada linha traz a coluna `pagina` (`tiago`, `bernardo` ou `leonardo`).

Sem essa variável o card continua no ar. `scan`, `envio` e `pulou` ficam na fila do navegador e saem na próxima abertura, quando a URL existir.

## Dev

```bash
npm run dev
```
