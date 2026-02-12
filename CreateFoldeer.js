
/**フォルダ移動関数 */
/**-------------------------------------------------------------------------------------------------------- */
const SPREADSHEETID = '13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM';
const SHEETNAME_OLDDATE = SpreadsheetApp.openById(SPREADSHEETID).getSheetByName('システム入力済過去データ');
const SHEETNAME_NONEPLACE = SpreadsheetApp.openById(SPREADSHEETID).getSheetByName('該当なし');

function nonePlaceDate() {
  const noneDate = [];
  // const records = allRecords(SHEETNAME_NONEPLACE);
  const records = allRecords(SHEETNAME_OLDDATE);
  records.forEach(records => noneDate.push(records.変通番号))
  return noneDate;
}



function movefolder() {
  const items = nonePlaceDate(); // 移動対象フォルダ名の配列と仮定
  const folderId = "1f4_KF-w7axjEM1lyyAFRQtI5nHJLlES3";
  const parentFolder = DriveApp.getFolderById(folderId);

  // 移動先フォルダ「【該当なし】」を取得（なければ作成）
  let moveFolderIter = parentFolder.getFoldersByName('【実施済み】');
  let moveFolder;
  if (moveFolderIter.hasNext()) {
    moveFolder = moveFolderIter.next();
  } else {
    moveFolder = parentFolder.createFolder('【実施済み】');
  }

  // 検索高速化のため Set にする（重複回避にも有効）
  const targets = new Set(items);

  const iter = parentFolder.getFolders();
  while (iter.hasNext()) {
    const f = iter.next();            // ← ここで Folder を一度だけ取得
    const name = f.getName();

    // 移動先フォルダ自身や親フォルダ直下の「【該当なし】」はスキップ
    if (f.getId() === moveFolder.getId()) continue;

    // 対象名に一致すれば「【該当なし】」へ移動
    if (targets.has(name)) {
      // すでに移動先フォルダの配下にある場合はスキップ（任意の安全策）
      const currentParents = f.getParents();
      let alreadyUnderDest = false;
      while (currentParents.hasNext()) {
        if (currentParents.next().getId() === moveFolder.getId()) {
          alreadyUnderDest = true;
          break;
        }
      }
      if (!alreadyUnderDest) {
        f.moveTo(moveFolder);         // ← Folder に対して moveTo を呼ぶ
      }
    }
  }
}
/**-------------------------------------------------------------------------------------------------------- */

/**フォルダ作成関数 */
/**-------------------------------------------------------------------------------------------------------- */
function createfoldeer() {
  const folderId = "1f4_KF-w7axjEM1lyyAFRQtI5nHJLlES3";
  const folder = DriveApp.getFolderById(folderId);
  const foldermaster = folder.getFolders();
  const name = [];
  while (foldermaster.hasNext()) {
    let folderName = foldermaster.next().getName();
    name.push(folderName);
  }
  const choices1 = [];
  const values = valueALL();
  // const valuesSystemInput = valueALLSystemInput();

  for (const value of values) {
    const number = value[formatValue1];
    const workPlace1 = value[formatValue111];
    const workPlace3 = value[formatValue113];
    if (workPlace1 !== '' || workPlace3 !== '') {

      for (let i = 0; i <= name.length; i++) {
        if (name[i] === number) {
          break;
        } else {
          if (i === name.length) {
            choices1.push(number);
          }
        }
      }
    }
  }

  for (let j = 0; j < choices1.length; j++) {
    folder.createFolder(choices1[j]);
  }

}
/**-------------------------------------------------------------------------------------------------------- */
