// كيتلصق فـ Apps Script (script.new)
// كل طلب من اللاندينغ بيج كيتزاد سطر جديد فالورقة "Commandes"

const SPREADSHEET_ID = "1-Xj6DMJJ9x390-d-jb59mvbW0PCY3QAMGLoFzmXRR48";
const SHEET_NAME = "Commandes";
const HEADERS = ["التاريخ", "الإسم", "الهاتف", "المدينة", "العنوان", "اللون", "المقاس", "الكمية", "المجموع (درهم)", "الحالة"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    let sh = ss.getSheetByName(SHEET_NAME);
    if (!sh) sh = ss.insertSheet(SHEET_NAME);
    if (sh.getLastRow() === 0) {
      sh.appendRow(HEADERS);
      sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sh.setFrozenRows(1);
    }
    const p = (e && e.parameter) || {};
    // كيخلي النص نص (الهاتف كيبقى بالصفر، وما كيتنفذ حتى formula)
    const t = v => "'" + String(v || "").slice(0, 300);
    sh.appendRow([
      new Date(), t(p.name), t(p.phone), t(p.city), t(p.address),
      t(p.color), t(p.size), Number(p.qty) || 1, Number(p.total) || 0, "جديد"
    ]);
    return ContentService.createTextOutput("ok");
  } finally {
    lock.releaseLock();
  }
}

// للتجربة: كليكي Run على هاد الفونكسيون، خاص يبان سطر تجربة فالورقة
function testOrder() {
  doPost({ parameter: { name: "تجربة", phone: "0600000000", city: "الدار البيضاء", address: "تجربة", color: "كحل", size: "38", qty: 1, total: 329 } });
}
