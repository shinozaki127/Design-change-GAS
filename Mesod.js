// const torrger = () => {
//   /**
//    * 毎日5時から6時にトリガー実行
//    * 二重登録部品の削除
//    * 実施月度＋変通番号ごとにソート
//    * プルダウンの追加＋色分け書式設定
//    * 変通番号のフォルダー作成
//    */
//   deleateCells();
//   srot();
//   datechnji();
//   // datechnji_systeminput();
//   createfoldeer();
//   creatPulldownlist();
// }


// function valueALL() {
//   const values = sh.getDataRange().getDisplayValues();
//   const lavels = values.shift();
//   const records = [];
//   for (const value of values) {
//     const record = {};
//     lavels.forEach((lavel, index) => {
//       record[lavel] = value[index];
//     });
//     records.push(record);
//   }
//   return records;
// }


// function valueALLName() {
//   const values = shManber.getDataRange().getDisplayValues();
//   return values;
// }

// function valueALLmanagementvalue() {
//   const values = shManber.getDataRange().getDisplayValues();
//   return values;
// }

// function valueALLName_sendmail() {
//   const values = shManber.getDataRange().getDisplayValues();
//   const lavels = values.shift();
//   const records = [];
//   for (const value of values) {
//     const record = {};
//     lavels.forEach((lavel, index) => {
//       record[lavel] = value[index];
//     });
//     records.push(record);
//   }
//   return records;
// }

// function srot() {
//   const col1 = sh.getLastColumn();
//   const row1 = sh.getLastRow();
//   const srt1 = sh.getRange(2, 1, row1 - 1, col1);
//   const tagetCol = sh.getRange('1:1').createTextFinder('月度確定日').matchEntireCell(true).findNext().getColumn();
//   srt1.sort([{ column: tagetCol, ascending: true }, { column: 2, ascending: true }]);
// }

// function deleateCells() {
//   const row = sh.getLastRow();
//   const col = sh.getLastColumn();
//   sh.getRange(2, 1, row - 1, col).removeDuplicates([2]);
// }

// function deleateCells_Noplace() {
//   const row = shNoplace.getLastRow();
//   const col = shNoplace.getLastColumn();
//   shNoplace.getRange(2, 1, row - 1, col).removeDuplicates([2]);
// }

// function dateCreatWorkplaceValue(e) {
//   const values = valueALL();
//   console.log(e.parameters);

//   for (const value of values) {
//     const valueNumber = value[formatValue1];
//     const workPlace1 = value[formatValue111];
//     const workPlace2 = value[formatValue112];
//     const count = Number(e.parameter[valueNumber]);
//     if (count === 1) {
//       if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {
//         const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
//         const tagetCol = sh.getRange('1:1').createTextFinder(formatValue3).matchEntireCell(true).findNext().getColumn();
//         const tagetCol1 = sh.getRange('1:1').createTextFinder(formatValue4).matchEntireCell(true).findNext().getColumn();
//         const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue5).matchEntireCell(true).findNext().getColumn();
//         const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue6).matchEntireCell(true).findNext().getColumn();
//         const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue7).matchEntireCell(true).findNext().getColumn();
//         const tagetCol5 = sh.getRange('1:1').createTextFinder(formatValue8).matchEntireCell(true).findNext().getColumn();
//         const tagetCol6 = sh.getRange('1:1').createTextFinder(formatValue9).matchEntireCell(true).findNext().getColumn();
//         const tagetCol7 = sh.getRange('1:1').createTextFinder(formatValue10).matchEntireCell(true).findNext().getColumn();
//         sh.getRange(targetRow, tagetCol).setValue(e.parameters[valueNumber][1]);
//         sh.getRange(targetRow, tagetCol1).setValue(e.parameters[valueNumber][2]);
//         sh.getRange(targetRow, tagetCol2).setValue(e.parameters[valueNumber][3]);
//         sh.getRange(targetRow, tagetCol3).setValue(e.parameters[valueNumber][4]);
//         sh.getRange(targetRow, tagetCol4).setValue(e.parameters[valueNumber][5]);
//         sh.getRange(targetRow, tagetCol5).setValue(e.parameters[valueNumber][6]);
//         sh.getRange(targetRow, tagetCol6).setValue(e.parameters[valueNumber][7]);
//         sh.getRange(targetRow, tagetCol7).setValue(e.parameters[valueNumber][8]);
//       } else {
//         if (workPlace2 === e.parameter.editName || workplace2 === e.parameter.edit) {
//           const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
//           const tagetCol = sh.getRange('1:1').createTextFinder(formatValue32).matchEntireCell(true).findNext().getColumn();
//           const tagetCol1 = sh.getRange('1:1').createTextFinder(formatValue42).matchEntireCell(true).findNext().getColumn();
//           const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue52).matchEntireCell(true).findNext().getColumn();
//           const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue62).matchEntireCell(true).findNext().getColumn();
//           const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue72).matchEntireCell(true).findNext().getColumn();
//           const tagetCol5 = sh.getRange('1:1').createTextFinder(formatValue82).matchEntireCell(true).findNext().getColumn();
//           const tagetCol6 = sh.getRange('1:1').createTextFinder(formatValue92).matchEntireCell(true).findNext().getColumn();
//           const tagetCol7 = sh.getRange('1:1').createTextFinder(formatValue102).matchEntireCell(true).findNext().getColumn();
//           sh.getRange(targetRow, tagetCol).setValue(e.parameters[valueNumber][1]);
//           sh.getRange(targetRow, tagetCol1).setValue(e.parameters[valueNumber][2]);
//           sh.getRange(targetRow, tagetCol2).setValue(e.parameters[valueNumber][3]);
//           sh.getRange(targetRow, tagetCol3).setValue(e.parameters[valueNumber][4]);
//           sh.getRange(targetRow, tagetCol4).setValue(e.parameters[valueNumber][5]);
//           sh.getRange(targetRow, tagetCol5).setValue(e.parameters[valueNumber][6]);
//           sh.getRange(targetRow, tagetCol6).setValue(e.parameters[valueNumber][7]);
//           sh.getRange(targetRow, tagetCol7).setValue(e.parameters[valueNumber][8]);
//         }
//       }
//     }
//   }
// }

// function dateCreatSendmailValue(e) {
//   const values = valueALL();


//   for (const value of values) {
//     const valueNumber = value[formatValue1];
//     const workPlace1 = value['職場1'];
//     const workPlace2 = value['職場2'];
//     const count = Number(e.parameter[valueNumber]);
//     if (count > 0) {
//       if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {
//         const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
//         const tagetCol = sh.getRange('1:1').createTextFinder(formatValue13).matchEntireCell(true).findNext().getColumn();
//         sh.getRange(targetRow, tagetCol).setValue(`済`);
//       } else {
//         if (workPlace2 === e.parameter.edit || workPlace2 === e.parameter.editName) {
//           const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
//           const tagetCol = sh.getRange('1:1').createTextFinder(formatValue13).matchEntireCell(true).findNext().getColumn();
//           sh.getRange(targetRow, tagetCol).setValue(`済`);
//         }
//       }
//     }
//   }
// }


// function creatPulldownlist() {
//   const workpalcerecords = valueALLName();
//   sh.clearConditionalFormatRules();

//   const values = [];
//   const workplacevalue = [];
//   const workplacevalue2 = [];
//   for (let j = 0; j < 2; j++) {
//     for (let i = 1; i <= 12; i++) {
//       if (i > m || j === 1) {
//         values.push(`${y + j}年${i}月`);
//       }
//     }
//   }

//   for (let i = 1; i < workpalcerecords.length; i++) {
//     workplacevalue.push(workpalcerecords[i][0]);
//   }
//   for (let i = 1; i < workpalcerecords.length; i++) {
//     workplacevalue2.push(workpalcerecords[i][13]);
//   }
//   const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue2).matchEntireCell(true).findNext().getColumn();
//   const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue111).matchEntireCell(true).findNext().getColumn();
//   const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue113).matchEntireCell(true).findNext().getColumn();
//   const row = sh.getLastRow();
//   const cell = sh.getRange(2, tagetCol2, row - 1, 1);
//   const cell2 = sh.getRange(2, tagetCol3, row - 1, 2);
//   const cell3 = sh.getRange(2, tagetCol4, row - 1, 2);
//   const cell4 = sh.getRange(2, tagetCol3, row - 1, 5);
//   const rule = SpreadsheetApp.newDataValidation().requireValueInList(values).build();
//   const rule2 = SpreadsheetApp.newDataValidation().requireValueInList(workplacevalue).build();
//   const rule3 = SpreadsheetApp.newDataValidation().requireValueInList(workplacevalue2).build();

//   const rulecoler1 = SpreadsheetApp.newConditionalFormatRule()
//     .whenCellEmpty()
//     .setBackground('#FF0000')
//     .setRanges([cell4])
//     .build();

//   const rulecoler2 = SpreadsheetApp
//     .newConditionalFormatRule()
//     .whenCellNotEmpty()
//     .setBackground('#00FF00')
//     .setRanges([cell4])
//     .build();

//   cell.setDataValidation(rule);
//   cell2.setDataValidation(rule2);
//   cell3.setDataValidation(rule3);

//   const rules1 = sh.getConditionalFormatRules();
//   rules1.push(rulecoler1);
//   sh.setConditionalFormatRules(rules1);

//   const rules2 = sh.getConditionalFormatRules();
//   rules2.push(rulecoler2);
//   sh.setConditionalFormatRules(rules2);

// }

// function datechnji() {
//   const creatValue = [];
//   const creatValue2 = [];

//   const values = valueALL();
//   const col = sh.getRange('1:1').getLastColumn();
//   for (value of values) {
//     const workPlace1 = value[formatValue111]; //職場名１
//     const workPlace3 = value[formatValue113]; //職場名3
//     const monthConfirmed = value[formatValue2]; //月度確定
//     const value1 = value[formatValue1]; //変通番号


//     if (workPlace1 === '該当なし' && workPlace3 === '該当なし') {
//       const targetRow = sh.getRange('B:B').createTextFinder(value1).matchEntireCell(true).findNext().getRow();
//       const val = sh.getRange(targetRow, 1, 1, col).getDisplayValues();
//       creatValue.push(val);
//       const range = sh.getRange(targetRow, 1, 1, col);
//       range.deleteCells(SpreadsheetApp.Dimension.ROWS);
//     }

//     if (monthConfirmed != '') {

//       if (monthConfirmed.split('年')[0] > y) {

//       } else {

//         if (monthConfirmed.split('年')[1].split('月')[0] <= m) {
//           const targetRow = sh.getRange('B:B').createTextFinder(value1).matchEntireCell(true).findNext().getRow();
//           const val = sh.getRange(targetRow, 1, 1, col).getDisplayValues();
//           creatValue2.push(val);
//           const range = sh.getRange(targetRow, 1, 1, col);
//           range.deleteCells(SpreadsheetApp.Dimension.ROWS);
//         }
//       }
//     }
//   }

//   // console.log(creatValue);
//   // console.log(creatValue2);

//   const row = shNoplace.getRange('B:B').getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
//   console.log(row);
//   for (let i = 0; i < creatValue.length; i++) {
//     shNoplace.getRange(row + 1 + i, 1, 1, col).setValues(creatValue[i]);
//   }
//   const row2 = shSystemInput_output.getRange('B:B').getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
//   for (let i = 0; i < creatValue2.length; i++) {
//     shSystemInput_output.getRange(row2 + 1 + i, 1, 1, col).setValues(creatValue2[i]);
//   }
//   deleateCells_Noplace();
// }

// function ceatelink() {
//   const row = shlink.getLastRow();
//   const date = shlink.getRange(1, 2, row, 1).getDisplayValues();
//   return date;
// }

