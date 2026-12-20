// Planilha de contatos e eventos. Cole no Apps Script e implante como Web App.
//
// Colunas (nesta ordem; a linha 1 é o cabeçalho):
//   data/hora | tipo | id do visitante | nome | empresa | whatsapp | id | pagina | email | evento
// - tipo: scan, envio, pulou ou lista
// - empresa: só no "Trocar contato" (opcional)
// - id: id do registro; no envio para várias páginas vira "{id}:{pagina}" (uma linha por destinatário)
// - pagina: a página escaneada ou, no envio, o destinatário
// - evento: slug do Modo Evento (ex.: expo-x); vazio fora dele
var HEADERS = ["data/hora", "tipo", "id do visitante", "nome", "empresa", "whatsapp", "id", "pagina", "email", "evento"];
var ID_COLUMN = 7;

function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    // envio com vários destinatários: uma linha por página, gravadas de uma vez só
    var multi = Array.isArray(data.recipients) && data.recipients.length > 0;
    var pages = multi ? data.recipients : [data.page || ""];

    var last = sheet.getLastRow();
    var existing = {};
    if (last > 1) {
      sheet.getRange(2, ID_COLUMN, last - 1, 1).getValues().forEach(function (r) {
        existing[r[0]] = true;
      });
    }

    var rows = [];
    pages.forEach(function (page) {
      var id = multi ? data.id + ":" + page : data.id || "";
      if (id && existing[id]) return; // repetição de uma tentativa que já foi gravada
      rows.push([
        data.at || "",
        data.event || "",
        data.visitorId || "",
        data.name || "",
        data.company || "",
        data.whatsapp || "",
        id,
        page,
        data.email || "",
        data.eventSlug || "",
      ]);
    });

    if (rows.length) {
      sheet.getRange(last + 1, 1, rows.length, HEADERS.length).setValues(rows);
    }
    // written = destinatários registrados (inclui os que já estavam); a API só confia se bater com o pedido
    return json({ ok: true, written: pages.length, added: rows.length });
  } finally {
    lock.releaseLock();
  }
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
