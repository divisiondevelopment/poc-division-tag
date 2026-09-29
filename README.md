# Division Tag — Tiago Roglio

Cartão digital da Division Tag do Tiago Roglio.

## Perfil

Edite `src/lib/mock-profile.ts`.

Ainda pendente, para colar nesse arquivo:

- E-mail
- Site
- LinkedIn, Instagram e GitHub
- Foto em `public/avatars/avatar.jpg` (sem o arquivo, o círculo mostra as iniciais TR)
- Texto do evento da noite (`eventMode.context`)

A URL de produção está em `profileUrl`.

## QR Code

Os três QR Codes usam `visitorProfileUrl`: a URL de produção com `?v=1`, mesmo com a página aberta em localhost.

- Com `?v=1`, o popup do visitante abre sozinho e a página registra `scan`.
- Sem `?v=1`, o popup não abre sozinho.

## Planilha

O Tiago cria a planilha, cola `scripts/contact-log.gs` no Apps Script e implanta como Web App (executar como ele, acesso de qualquer pessoa). A URL vai na variável de ambiente `SHEETS_WEBAPP_URL`, no local e na Vercel. Ela fica só no servidor.

Sem essa variável o card continua no ar. `scan`, `envio` e `pulou` ficam na fila do navegador e saem na próxima abertura, quando a URL existir.

## Dev

```bash
npm run dev
```
