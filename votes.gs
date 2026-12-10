/** @OnlyCurrentDoc */
// Lars' Bag Game Night: vote collector for the Jackbox picker.
// One row per voter (random browser ID, never a name). Changing picks replaces the old row.

function sheet_() {
  const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sh.getLastRow() === 0) sh.appendRow(['voter', 'picks', 'updated']);
  return sh;
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  const voter = String(p.voter || '').replace(/[^a-z0-9]/gi, '').slice(0, 40);
  const picks = String(p.picks || '').replace(/[^a-z0-9 ]/gi, '').slice(0, 2000).trim() || 'none';
  if (!voter) return out_({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = sheet_();
    const n = sh.getLastRow();
    const ids = n > 1 ? sh.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0])) : [];
    const i = ids.indexOf(voter);
    const row = [voter, picks, new Date()];
    if (i >= 0) sh.getRange(i + 2, 1, 1, 3).setValues([row]);
    else sh.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return out_({ ok: true });
}

function doGet() {
  const sh = sheet_();
  const n = sh.getLastRow();
  const rows = n > 1 ? sh.getRange(2, 1, n - 1, 2).getValues() : [];
  return out_({ votes: rows.map(r => ({ voter: String(r[0]), picks: String(r[1]) })) });
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
