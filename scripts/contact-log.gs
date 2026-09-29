function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "data/hora",
      "evento",
      "id do visitante",
      "nome",
      "whatsapp",
      "id do evento",
      "pagina",
      "email",
    ]);
  }

  var last = sheet.getLastRow();
  var ids = sheet.getRange(1, 6, last, 1).getValues();
  for (var i = 0; i < ids.length; i++) {
    if (ids[i][0] === data.id) {
      return json({ ok: true, duplicate: true });
    }
  }

  sheet.appendRow([
    data.at || "",
    data.event || "",
    data.visitorId || "",
    data.name || "",
    data.whatsapp || "",
    data.id || "",
    data.page || "",
    data.email || "",
  ]);

  return json({ ok: true });
}

function json(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON
  );
}
