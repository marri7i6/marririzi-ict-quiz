/**
 * Marririzi — Application of ICT Quiz Score Collector (Google Apps Script)
 *
 * SETUP:
 * 1. Create a new Google Sheet (e.g. "Marririzi ICT Class Scores").
 * 2. Open Extensions -> Apps Script.
 * 3. Delete any default code, paste this entire file, and press Save.
 * 4. Click Deploy -> New deployment -> Select type: Web app.
 * 5. Set "Execute as": Me, and "Who has access": Anyone.
 * 6. Click Deploy, authorize access, and copy the Web app URL (ends in /exec).
 * 7. Paste that URL into GOOGLE_SHEET_URL in app.js (or send it in chat to wire up).
 */

const SHEET_NAME = 'Scores';
const HEADERS = [
  'Timestamp',
  'Name',
  'Roll No',
  'Section',
  'Mode',
  'Score',
  'Total',
  'Percentage',
  'Grade',
  'Time (sec)',
  'Unit Breakdown'
];

function safeCell(value) {
  const str = String(value == null ? '' : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function getTargetSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#0f766e');
    headerRange.setFontColor('#ffffff');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({
      ok: true,
      service: 'Marririzi ICT Quiz Score Endpoint',
      status: 'active'
    }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    let data = {};
    if (e && e.postData && e.postData.contents) {
      data = JSON.parse(e.postData.contents);
    } else if (e && e.parameter) {
      data = e.parameter;
    }

    const sheet = getTargetSheet();
    sheet.appendRow([
      new Date(),
      safeCell(data.name || 'Student'),
      safeCell(data.roll || '-'),
      safeCell(data.section || '-'),
      safeCell(data.mode || 'exam'),
      Number(data.score) || 0,
      Number(data.total) || 0,
      String(data.percent != null ? data.percent : 0) + '%',
      safeCell(data.grade || '-'),
      Number(data.timeSec) || 0,
      safeCell(data.units || '')
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
