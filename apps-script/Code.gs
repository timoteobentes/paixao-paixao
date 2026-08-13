// Paixao & Paixao - Contact form receiver
//
// Deploy:
//   Apps Script -> Deploy -> New deployment -> Web app
//   Execute as: Me
//   Who has access: Anyone
//
// Script properties:
//   SHEET_ID   - spreadsheet ID, from the URL between /d/ and /edit
//   SHEET_NAME - sheet tab name. Optional. Defaults to "Contatos"
//   TOKEN      - same value used by VITE_FORMS_TOKEN in the frontend
//   NOTIFY_TO  - optional email address for new contact notifications
//
// After creating the spreadsheet and setting SHEET_ID, run _setupSheet once
// from the Apps Script editor to create the header row.

var HEADER = ['Data/Hora', 'Nome', 'E-mail', 'Assunto', 'Mensagem'];

function doPost(e) {
  try {
    var cfg = PropertiesService.getScriptProperties();
    var data = _readPayload(e);
    var expectedToken = cfg.getProperty('TOKEN');

    if (!expectedToken) {
      return _resp({ status: 'error', message: 'TOKEN nao configurado' });
    }

    if (data.token !== expectedToken) {
      return _resp({ status: 'error', message: 'Nao autorizado' });
    }

    var contact = {
      name: _field(data, 'name', 'nome'),
      email: _field(data, 'email'),
      subject: _field(data, 'subject', 'assunto'),
      message: _field(data, 'message', 'mensagem'),
    };

    if (!contact.name || !contact.email || !contact.subject || !contact.message) {
      return _resp({ status: 'error', message: 'Campos obrigatorios ausentes' });
    }

    var ts = Utilities.formatDate(new Date(), 'America/Manaus', 'dd/MM/yyyy HH:mm:ss');
    var sheet = _getSheet(cfg);

    sheet.appendRow([
      ts,
      contact.name,
      contact.email,
      contact.subject,
      contact.message,
    ]);

    _sendNotification(cfg, contact, ts);

    return _resp({ status: 'ok' });
  } catch (err) {
    return _resp({ status: 'error', message: err.toString() });
  }
}

function _readPayload(e) {
  if (e && e.parameter && Object.keys(e.parameter).length > 0) {
    return e.parameter;
  }

  if (e && e.postData && e.postData.contents) {
    return JSON.parse(e.postData.contents);
  }

  throw new Error('Payload vazio');
}

function _field(data, primary, fallback) {
  var value = data[primary];
  if ((value === undefined || value === null || value === '') && fallback) {
    value = data[fallback];
  }
  return String(value || '').trim();
}

function _getSheet(cfg) {
  var sheetId = cfg.getProperty('SHEET_ID');
  if (!sheetId) {
    throw new Error('SHEET_ID nao configurado');
  }

  var ss = SpreadsheetApp.openById(sheetId);
  var name = cfg.getProperty('SHEET_NAME') || 'Contatos';
  return ss.getSheetByName(name) || ss.insertSheet(name);
}

function _sendNotification(cfg, contact, ts) {
  var notifyTo = cfg.getProperty('NOTIFY_TO');
  if (!notifyTo) {
    return;
  }

  MailApp.sendEmail({
    to: notifyTo,
    subject: '[Paixao & Paixao] Nova mensagem de contato - ' + contact.name,
    body:
      'Nome: ' + contact.name +
      '\nE-mail: ' + contact.email +
      '\nAssunto: ' + contact.subject +
      '\n\nMensagem:\n' + contact.message +
      '\n\nRecebido em: ' + ts,
  });
}

function _resp(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function _setupSheet() {
  var cfg = PropertiesService.getScriptProperties();
  var sheet = _getSheet(cfg);

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADER);
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADER.length);
  }
}

function _testeContato() {
  var mock = {
    parameter: {
      token: PropertiesService.getScriptProperties().getProperty('TOKEN'),
      name: 'Teste',
      email: 'teste@email.com',
      subject: 'Assunto de teste',
      message: 'Mensagem de teste enviada pelo Apps Script.',
    },
  };

  Logger.log(doPost(mock).getContent());
}
