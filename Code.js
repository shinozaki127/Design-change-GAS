const now = new Date();
const y = now.getFullYear();
const m = now.getMonth();
const d = now.getDate();

const ss = SpreadsheetApp.openById('13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM');
const sh = ss.getSheetByName('管理データ');
const shManber = ss.getSheetByName('管理者名');
const shSystemInput = ss.getSheetByName('システム入力済');
const shNoplace = ss.getSheetByName('該当なし');
const shSystemInput_output = ss.getSheetByName('システム入力済過去データ');
const shManagement = ss.getSheetByName('【S1】管理項目');
const shManagement2 = ss.getSheetByName('【S2】管理項目');
const shlink = ss.getSheetByName('説明用リンク');
const shtest = ss.getSheetByName('test');
const shcarender = SpreadsheetApp.openById('1eqMiZqyZq2pn9vR-ub0hrYP8ZDkeQ2iAShPyHterSpw').getSheetByName(`${y}`);

const formatValue1 = '変通番号';
const formatValue2 = '月度確定日';
const formatValue3 = '特記';
const formatValue32 = '特記2';
const formatValue4 = '治具変更';
const formatValue42 = '治具変更2';
const formatValue5 = 'TH修正';
const formatValue52 = 'TH修正2';
const formatValue6 = '納所変更';
const formatValue62 = '納所変更2';
const formatValue7 = 'TP発注';
const formatValue72 = 'TP発注2';
const formatValue8 = '完備構成変更';
const formatValue82 = '完備構成変更2';
const formatValue9 = '順序納入';
const formatValue92 = '順序納入2';
const formatValue10 = '製造システム入力';
const formatValue102 = '製造システム入力2';
const formatValue103 = '製造システム入力3';
const formatValue104 = '製造システム入力4';
const formatValue111 = '職場名1';
const formatValue112 = '職場名2';
const formatValue113 = '職場名3';
const formatValue114 = '職場名4';
const formatValue13 = 'メール送信';
const formatValue132 = 'メール送信2';
const formatValue14 = '製造承認';
const formatValue142 = '製造承認2';
const formatValue15 = '製造要望の図面確認'
const formatValue152 = '製造要望の図面確認2'

function doGet() {
  srot();
  const values = valueALL();
  const valuesName = valueALLName();
  const folval = folderValuesMesod();
  const linkdate = ceatelink();
  const temprete = HtmlService.createTemplateFromFile('index');
  temprete.deployURL = ScriptApp.getService().getUrl();
  temprete.formHTML = getFormHTML(valuesName, values, folval, linkdate);
  const htmlOutput = temprete.evaluate();
  // htmlOutput.addMetaTag('viewport', 'width=device-width,intial-scale=1.0');
  htmlOutput.setTitle('【S1】設計変更管理フォーム');
  return htmlOutput;
}


function doPost(e) {

  if (e.parameter.approval) {
    console.log(e.parameter);
    srot();
    createapprovaldate(e);
    const values = valueALL();
    const valuesName = valueALLName();
    const folval = folderValuesMesod();
    const linkdate = ceatelink();
    const temprete = HtmlService.createTemplateFromFile('index');
    temprete.deployURL = ScriptApp.getService().getUrl();
    temprete.formHTML = getFormHTML(valuesName, values, folval, linkdate);
    const htmlOutput = temprete.evaluate();
    htmlOutput.addMetaTag('viewport', 'width=device-width,intial-scale=1.0');
    htmlOutput.setTitle('【S1】設計変更管理フォーム');
    return htmlOutput;
  }

  if (e.parameter.edit) {
    const values = valueALL();
    const folval = folderValuesMesod();
    const linkdate = ceatelink();
    const temprete = HtmlService.createTemplateFromFile('edit');
    temprete.deployURL = ScriptApp.getService().getUrl();
    temprete.editHTML = getEditHTML(e, values, folval, linkdate);
    const htmlOutput = temprete.evaluate();
    htmlOutput.addMetaTag('viewport', 'width=device-width,intial-scale=1.0');
    htmlOutput.setTitle(`${e.parameter.edit || e.parameter.editName}月度確定前`);
    return htmlOutput;
  }

  if (e.parameter.workPlace) {
    dateCreatWorkplaceValue(e);
    srot();
    const values = valueALL();
    const folval = folderValuesMesod();
    const linkdate = ceatelink();
    const temprete = HtmlService.createTemplateFromFile('edit');
    temprete.deployURL = ScriptApp.getService().getUrl();
    temprete.editHTML = getEditHTML(e, values, folval, linkdate);
    const htmlOutput = temprete.evaluate();
    htmlOutput.addMetaTag('viewport', 'width=device-width,intial-scale=1.0');
    htmlOutput.setTitle(`${e.parameter.edit || e.parameter.editName}月度確定前`);
    return htmlOutput;
  }

  if (e.parameter.mail) {
    dateCreatWorkplaceValue(e);
    srot();
    sendbyMail(e);
    dateCreatSendmailValue(e);
    const folval = folderValuesMesod();
    const values = valueALL();
    const linkdate = ceatelink();
    const temprete = HtmlService.createTemplateFromFile('edit');
    temprete.deployURL = ScriptApp.getService().getUrl();
    temprete.editHTML = getEditHTML(e, values, folval, linkdate);
    const htmlOutput = temprete.evaluate();
    htmlOutput.addMetaTag('viewport', 'width=device-width,intial-scale=1.0');
    htmlOutput.setTitle(`${e.parameter.edit || e.parameter.editName}月度確定前`);
    return htmlOutput;
  }

}


function getFormHTML(valuesName, values, folval, linkdate) {
  let html = ``;

  html += `<h1>【S1】設計変更管理フォーム</h1>`
  html += `<span style="width:100%; display: inline-block" ><a
    href="https://docs.google.com/spreadsheets/d/13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM/edit?gid=1392363632#gid=1392363632"
    style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">ログデータ</a></span>`
  html += `<span style="width:500px; display:inline-block"><a
    href="${linkdate[10]}"
    style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">設計変更教育HP</a></span>`
  html += `<span style="width:100%; display:inline-block"><a
    href="${linkdate[9]}"
    style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">説明用動画</a></span>`
  html += `<p class="under">システム未入力は下記職場毎にＣＥ推進課で管理しています↓↓↓↓↓↓↓↓↓</p>`

  html += `<nav>`
  html += `<ol class="breadcrumb">`
  const tagetCol = shManber.getRange('1:1').createTextFinder('職場').matchEntireCell(true).findNext().getColumn();
  const row = shManber.getRange(1, tagetCol).getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
  for (let i = 1; i < row - 1; i++) {
    html += `<button class="but" type="submit" name="edit" value="${valuesName[i][0]}">${valuesName[i][0]}</button>`
  }
  html += `</ol>`
  html += `</nav>`
  html += `<br>`


  html += `<h2>${m + 1}月度以降の設計変更内容は下記になります。</h2>`

  for (let i = 1; i < row - 1; i++) {


    const oldNumber = '旧品番';
    const newNumber = '新品番';
    const name = '品名';
    const justNo = '同時変通';
    const overview = '概要';
    const purpose = '変更目的１'

    html += `<br>`
    html += `<table>`

    html += `<thead>`
    html += `<tr>`
    html += `<h1 style="position: sticky; top: 0; z-index: 9999;">${valuesName[i][0]}</h1>`
    html += `</tr>`
    html += `<tr>`
    html += `<th>${formatValue1}</th>`
    html += `<th>${oldNumber}</th>`
    html += `<th>⇒</th>`
    html += `<th>${newNumber}</th>`
    html += `<th>${name}</th>`
    html += `<th>${formatValue2}</th>`
    html += `<th>${overview}</th>`
    html += `<th>${purpose}</th>`


    html += `<th><a style="color: #ffffff"
      href="${linkdate[0]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue3}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[1]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${justNo}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[2]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue4}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[3]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue5}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[4]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue6}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[5]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue7}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[6]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue8}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[7]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue9}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[12]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue15}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[8]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue10}</a></th>`
    html += `<th><a style="color: #ffffff"
      href="${linkdate[11]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue14}</a></th>`

    html += `</tr>`
    html += `</thead>`

    html += `<tbody>`

    for (const value of values) {
      const valueNumber = value[formatValue1];
      const valueOldNumber = value[oldNumber];
      const valueNewNumber = value[newNumber];
      const valueName = value[name];
      const valuejustNo = value[justNo];
      const valueOverview = value[overview];
      const valuePurpose = value[purpose];
      const monthConfirmed = value[formatValue2];
      const specialNote = value[formatValue3];
      const specialNote2 = value[formatValue32];
      const jigChange = value[formatValue4];
      const jigChange2 = value[formatValue42];
      const thCorrection = value[formatValue5];
      const thCorrection2 = value[formatValue52];
      const residence = value[formatValue6];
      const residence2 = value[formatValue62];
      const location = value[formatValue7];
      const location2 = value[formatValue72];
      const composition = value[formatValue8];
      const composition2 = value[formatValue82];
      const orderDelivery = value[formatValue9];
      const orderDelivery2 = value[formatValue92];
      const systemInput = value[formatValue10];
      const systemInput2 = value[formatValue102];
      const workPlace1 = value[formatValue111];
      const workPlace2 = value[formatValue112];
      const wokerConfarm = value[formatValue14];
      const wokerConfarm2 = value[formatValue142];
      const dxfconfarm = value[formatValue15];
      const dxfconfarm2 = value[formatValue152];

      if (valuesName[i][0] === workPlace1 || valuesName[i][0] === workPlace2) {
        html += `<tr>`
        html += `<td>`
        for (let i = 0; i <= folval[0].length; i++) {
          if (valueNumber == folval[0][i]) {
            html += `<a href="${folval[1][i]}" style="text-center m-3" class="link-success" target="_blank" rel="noopener noreferrer">${valueNumber}</a>`
            break;
          }
        }
        html += `</td>`
        html += `<td>${valueOldNumber}</td>`
        html += `<td>⇒</td>`
        html += `<td>${valueNewNumber}</td>`

        html += `<td>${valueName}</td>`
        if (m + 1 == monthConfirmed.split('月')[0].split('年')[1] && monthConfirmed.split('年')[0] == y) {
          html += `<td style="color: blue;">${monthConfirmed}今月</td>`
        } else {
          if (monthConfirmed === '') {
            html += `<td style="color: red;">未定</td>`
          } else {
            if (monthConfirmed.split('年')[0] > y) {
              html += `<td style="color: green;">${monthConfirmed}来年</td>`
            } else {
              html += `<td>${monthConfirmed}</td>`
            }
          }
        }

        html += `<td>${valueOverview}</td>`
        html += `<td>${valuePurpose}</td>`

        if (workPlace1 === valuesName[i][0]) {

          html += `<td>${specialNote}</td>`

          if (valuejustNo !== '有') {
            html += `<td>無</td>`
          } else {
            html += `<td style="color:red">${valuejustNo}</td>`
          }
          if (jigChange === '無') {
            html += `<td>${jigChange}</td>`
          } else {
            html += `<td style="color: red;">${jigChange}</td>`
          }

          if (thCorrection === '無') {
            html += `<td>${thCorrection}</td>`
          } else {
            html += `<td style="color: red;">${thCorrection}</td>`
          }

          if (residence === '無') {
            html += `<td>${residence}</td>`
          } else {
            html += `<td style="color: red;">${residence}</td>`
          }

          if (location === '無') {
            html += `<td>${location}</td>`
          } else {
            html += `<td style="color: red;">${location}</td>`
          }

          if (composition === '無') {
            html += `<td>${composition}</td>`
          } else {
            html += `<td style="color: red;">${composition}</td>`
          }

          if (orderDelivery === '無') {
            html += `<td>${orderDelivery}</td>`
          } else {
            html += `<td style="color: red;">${orderDelivery}</td>`
          }

          if (dxfconfarm === '済') {
            html += `<td style="color: blue;">${dxfconfarm}</td>`
          } else {
            html += `<td>${dxfconfarm}</td>`
          }

          if (systemInput === '済') {
            html += `<td style="color: blue;">${systemInput}</td>`
          } else {
            html += `<td style="color: red;">未</td>`
          }

          html += `<td>`
          if (wokerConfarm === '') {
            html += `<label class="toggle-button-4">
                    <input name ="${valueNumber}" value="1" type="checkbox" />
                    </label>`
            html += `</td>`
          } else {
            html += `<label class="toggle-button-4">
                    <input name ="${valueNumber}" value ="1" type="checkbox" checked disabled />
                    </label>`
            html += `</td>`
          }
          html += `</tr>`
        } else {
          if (workPlace2 === valuesName[i][0]) {
            html += `<td>${specialNote2}</td>`

            if (valuejustNo !== '有') {
              html += `<td>無</td>`
            } else {
              html += `<td style="color:red">${valuejustNo}</td>`
            }

            if (jigChange2 === '無') {
              html += `<td>${jigChange2}</td>`
            } else {
              html += `<td style="color: red;">${jigChange2}</td>`
            }

            if (thCorrection2 === '無') {
              html += `<td>${thCorrection2}</td>`
            } else {
              html += `<td style="color: red;">${thCorrection2}</td>`
            }

            if (residence2 === '無') {
              html += `<td>${residence2}</td>`
            } else {
              html += `<td style="color: red;">${residence2}</td>`
            }

            if (location2 === '無') {
              html += `<td>${location2}</td>`
            } else {
              html += `<td style="color: red;">${location2}</td>`
            }

            if (composition2 === '無') {
              html += `<td>${composition2}</td>`
            } else {
              html += `<td style="color: red;">${composition2}</td>`
            }

            if (orderDelivery2 === '無') {
              html += `<td>${orderDelivery2}</td>`
            } else {
              html += `<td style="color: red;">${orderDelivery2}</td>`
            }

            if (dxfconfarm2 === '済') {
              html += `<td style="color: blue;">${dxfconfarm2}</td>`
            } else {
              html += `<td>${dxfconfarm2}</td>`
            }

            if (systemInput2 === '済') {
              html += `<td style="color: blue;">${systemInput2}</td>`
            } else {
              html += `<td style="color: red;">未</td>`
            }

            html += `<td>`
            if (wokerConfarm2 === '') {
              html += `<label class="toggle-button-4">
                    <input name = "${valueNumber}" value ="2" type="checkbox" />
                    </label>`
              html += `</td>`
            } else {
              html += `<label class="toggle-button-4">
                    <input name ="${valueNumber}" value ="2" type="checkbox" checked disabled />
                    </label>`
              html += `</td>`
            }
            html += `</tr>`
          }
        }
      }
    }
    html += `</tbody>`
    html += `</table>`
    html += `<div style="padding: 50px 10px;">`
    html += `<button class="button-37" name ="approval" value="true">${valuesName[i][0]} 承認更新ボタン</button>`
    html += `</div>`
  }
  return html;
}

const torrger = () => {
  /**
   * 毎日5時から6時にトリガー実行
   * 二重登録部品の削除
   * 実施月度＋変通番号ごとにソート
   * プルダウンの追加＋色分け書式設定
   * 変通番号のフォルダー作成
   */
  deleateCells();
  srot();
  datechnji();
  createfoldeer();
  creatPulldownlist();
}


function valueALL() {
  const values = sh.getDataRange().getDisplayValues();
  const lavels = values.shift();
  const records = [];
  for (const value of values) {
    const record = {};
    lavels.forEach((lavel, index) => {
      record[lavel] = value[index];
    });
    records.push(record);
  }
  return records;
}


function valueALLName() {
  const values = shManber.getDataRange().getDisplayValues();
  return values;
}

function valueALLmanagementvalue() {
  const values = shManber.getDataRange().getDisplayValues();
  return values;
}

function valueALLName_sendmail() {
  const values = shManber.getDataRange().getDisplayValues();
  const lavels = values.shift();
  const records = [];
  for (const value of values) {
    const record = {};
    lavels.forEach((lavel, index) => {
      record[lavel] = value[index];
    });
    records.push(record);
  }
  return records;
}

function srot() {
  const col1 = sh.getLastColumn();
  const row1 = sh.getLastRow();
  const srt1 = sh.getRange(2, 1, row1 - 1, col1);
  const tagetCol = sh.getRange('1:1').createTextFinder('月度確定日').matchEntireCell(true).findNext().getColumn();
  srt1.sort([{ column: tagetCol, ascending: true }, { column: 2, ascending: true }]);
}

function deleateCells() {
  const row = sh.getLastRow();
  const col = sh.getLastColumn();
  sh.getRange(2, 1, row - 1, col).removeDuplicates([2]);
}

function deleateCells_Noplace() {
  const row = shNoplace.getLastRow();
  const col = shNoplace.getLastColumn();
  shNoplace.getRange(2, 1, row - 1, col).removeDuplicates([2]);
}

function createapprovaldate(e) {
  console.log(e);
  const values = valueALL();
  for (value of values) {
    const valueNumber = value[formatValue1];
    const count = Number(e.parameter[valueNumber]);
    if (count === 1) {
      const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
      const tagetCol = sh.getRange('1:1').createTextFinder(formatValue14).matchEntireCell(true).findNext().getColumn();
      sh.getRange(targetRow, tagetCol).setValue('済');
    }
    if (count === 2) {
      const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
      const tagetCol = sh.getRange('1:1').createTextFinder(formatValue142).matchEntireCell(true).findNext().getColumn();
      sh.getRange(targetRow, tagetCol).setValue('済');
    }
  }
}

function dateCreatWorkplaceValue(e) {
  const values = valueALL();

  for (const value of values) {
    const valueNumber = value[formatValue1];
    const workPlace1 = value[formatValue111];
    const workPlace2 = value[formatValue112];
    const count = Number(e.parameter[valueNumber]);
    if (count === 1) {
      if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {
        const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
        const tagetCol = sh.getRange('1:1').createTextFinder(formatValue3).matchEntireCell(true).findNext().getColumn();
        const tagetCol1 = sh.getRange('1:1').createTextFinder(formatValue4).matchEntireCell(true).findNext().getColumn();
        const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue5).matchEntireCell(true).findNext().getColumn();
        const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue6).matchEntireCell(true).findNext().getColumn();
        const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue7).matchEntireCell(true).findNext().getColumn();
        const tagetCol5 = sh.getRange('1:1').createTextFinder(formatValue8).matchEntireCell(true).findNext().getColumn();
        const tagetCol6 = sh.getRange('1:1').createTextFinder(formatValue9).matchEntireCell(true).findNext().getColumn();
        const tagetCol7 = sh.getRange('1:1').createTextFinder(formatValue15).matchEntireCell(true).findNext().getColumn();
        const tagetCol8 = sh.getRange('1:1').createTextFinder(formatValue10).matchEntireCell(true).findNext().getColumn();
        sh.getRange(targetRow, tagetCol).setValue(e.parameters[valueNumber][1]);
        sh.getRange(targetRow, tagetCol1).setValue(e.parameters[valueNumber][2]);
        sh.getRange(targetRow, tagetCol2).setValue(e.parameters[valueNumber][3]);
        sh.getRange(targetRow, tagetCol3).setValue(e.parameters[valueNumber][4]);
        sh.getRange(targetRow, tagetCol4).setValue(e.parameters[valueNumber][5]);
        sh.getRange(targetRow, tagetCol5).setValue(e.parameters[valueNumber][6]);
        sh.getRange(targetRow, tagetCol6).setValue(e.parameters[valueNumber][7]);
        sh.getRange(targetRow, tagetCol7).setValue(e.parameters[valueNumber][8]);
        sh.getRange(targetRow, tagetCol8).setValue(e.parameters[valueNumber][9]);
      } else {
        if (workPlace2 === e.parameter.editName || workplace2 === e.parameter.edit) {
          const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
          const tagetCol = sh.getRange('1:1').createTextFinder(formatValue32).matchEntireCell(true).findNext().getColumn();
          const tagetCol1 = sh.getRange('1:1').createTextFinder(formatValue42).matchEntireCell(true).findNext().getColumn();
          const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue52).matchEntireCell(true).findNext().getColumn();
          const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue62).matchEntireCell(true).findNext().getColumn();
          const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue72).matchEntireCell(true).findNext().getColumn();
          const tagetCol5 = sh.getRange('1:1').createTextFinder(formatValue82).matchEntireCell(true).findNext().getColumn();
          const tagetCol6 = sh.getRange('1:1').createTextFinder(formatValue92).matchEntireCell(true).findNext().getColumn();
          const tagetCol7 = sh.getRange('1:1').createTextFinder(formatValue152).matchEntireCell(true).findNext().getColumn();
          const tagetCol8 = sh.getRange('1:1').createTextFinder(formatValue102).matchEntireCell(true).findNext().getColumn();
          sh.getRange(targetRow, tagetCol).setValue(e.parameters[valueNumber][1]);
          sh.getRange(targetRow, tagetCol1).setValue(e.parameters[valueNumber][2]);
          sh.getRange(targetRow, tagetCol2).setValue(e.parameters[valueNumber][3]);
          sh.getRange(targetRow, tagetCol3).setValue(e.parameters[valueNumber][4]);
          sh.getRange(targetRow, tagetCol4).setValue(e.parameters[valueNumber][5]);
          sh.getRange(targetRow, tagetCol5).setValue(e.parameters[valueNumber][6]);
          sh.getRange(targetRow, tagetCol6).setValue(e.parameters[valueNumber][7]);
          sh.getRange(targetRow, tagetCol7).setValue(e.parameters[valueNumber][8]);
          sh.getRange(targetRow, tagetCol8).setValue(e.parameters[valueNumber][9]);
        }
      }
    }
  }
}

function dateCreatSendmailValue(e) {
  const values = valueALL();


  for (const value of values) {
    const valueNumber = value[formatValue1];
    const workPlace1 = value['職場1'];
    const workPlace2 = value['職場2'];
    const count = Number(e.parameter[valueNumber]);
    if (count > 0) {
      if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {
        const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
        const tagetCol = sh.getRange('1:1').createTextFinder(formatValue13).matchEntireCell(true).findNext().getColumn();
        sh.getRange(targetRow, tagetCol).setValue(`済`);
      } else {
        if (workPlace2 === e.parameter.edit || workPlace2 === e.parameter.editName) {
          const targetRow = sh.getRange('B:B').createTextFinder(valueNumber).matchEntireCell(true).findNext().getRow();
          const tagetCol = sh.getRange('1:1').createTextFinder(formatValue132).matchEntireCell(true).findNext().getColumn();
          sh.getRange(targetRow, tagetCol).setValue(`済`);
        }
      }
    }
  }
}


function creatPulldownlist() {
  const workpalcerecords = valueALLName();
  sh.clearConditionalFormatRules();

  const values = [];
  const workplacevalue = [];
  const workplacevalue2 = [];
  for (let j = 0; j < 2; j++) {
    for (let i = 1; i <= 12; i++) {
      if (i > m || j === 1) {
        values.push(`${y + j}年${i}月`);
      }
    }
  }

  for (let i = 1; i < workpalcerecords.length; i++) {
    workplacevalue.push(workpalcerecords[i][0]);
  }
  for (let i = 1; i < workpalcerecords.length; i++) {
    workplacevalue2.push(workpalcerecords[i][13]);
  }
  const tagetCol2 = sh.getRange('1:1').createTextFinder(formatValue2).matchEntireCell(true).findNext().getColumn();
  const tagetCol3 = sh.getRange('1:1').createTextFinder(formatValue111).matchEntireCell(true).findNext().getColumn();
  const tagetCol4 = sh.getRange('1:1').createTextFinder(formatValue113).matchEntireCell(true).findNext().getColumn();
  const row = sh.getLastRow();
  const cell = sh.getRange(2, tagetCol2, row - 1, 1);
  const cell2 = sh.getRange(2, tagetCol3, row - 1, 2);
  const cell3 = sh.getRange(2, tagetCol4, row - 1, 2);
  const cell4 = sh.getRange(2, tagetCol3, row - 1, 5);
  const rule = SpreadsheetApp.newDataValidation().requireValueInList(values).build();
  const rule2 = SpreadsheetApp.newDataValidation().requireValueInList(workplacevalue).build();
  const rule3 = SpreadsheetApp.newDataValidation().requireValueInList(workplacevalue2).build();

  const rulecoler1 = SpreadsheetApp.newConditionalFormatRule()
    .whenCellEmpty()
    .setBackground('#FF0000')
    .setRanges([cell4])
    .build();

  const rulecoler2 = SpreadsheetApp
    .newConditionalFormatRule()
    .whenCellNotEmpty()
    .setBackground('#00FF00')
    .setRanges([cell4])
    .build();

  cell.setDataValidation(rule);
  cell2.setDataValidation(rule2);
  cell3.setDataValidation(rule3);

  const rules1 = sh.getConditionalFormatRules();
  rules1.push(rulecoler1);
  sh.setConditionalFormatRules(rules1);

  const rules2 = sh.getConditionalFormatRules();
  rules2.push(rulecoler2);
  sh.setConditionalFormatRules(rules2);

}

function datechnji() {
  const creatValue = [];
  const creatValue2 = [];

  const values = valueALL();
  const col = sh.getRange('1:1').getLastColumn();
  for (value of values) {
    const workPlace1 = value[formatValue111]; //職場名１
    const workPlace3 = value[formatValue113]; //職場名3
    const monthConfirmed = value[formatValue2]; //月度確定
    const value1 = value[formatValue1]; //変通番号


    if (workPlace1 === '該当なし' && workPlace3 === '該当なし') {
      const targetRow = sh.getRange('B:B').createTextFinder(value1).matchEntireCell(true).findNext().getRow();
      const val = sh.getRange(targetRow, 1, 1, col).getDisplayValues();
      creatValue.push(val);
      const range = sh.getRange(targetRow, 1, 1, col);
      range.deleteCells(SpreadsheetApp.Dimension.ROWS);
    }

    if (monthConfirmed != '') {

      if (monthConfirmed.split('年')[0] > y) {

      } else {

        if (monthConfirmed.split('年')[1].split('月')[0] <= m) {
          const targetRow = sh.getRange('B:B').createTextFinder(value1).matchEntireCell(true).findNext().getRow();
          const val = sh.getRange(targetRow, 1, 1, col).getDisplayValues();
          creatValue2.push(val);
          const range = sh.getRange(targetRow, 1, 1, col);
          range.deleteCells(SpreadsheetApp.Dimension.ROWS);
        }
      }
    }
  }

  const row = shNoplace.getRange('B:B').getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
  for (let i = 0; i < creatValue.length; i++) {
    shNoplace.getRange(row + 1 + i, 1, 1, col).setValues(creatValue[i]);
  }
  const row2 = shSystemInput_output.getRange('B:B').getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
  for (let i = 0; i < creatValue2.length; i++) {
    shSystemInput_output.getRange(row2 + 1 + i, 1, 1, col).setValues(creatValue2[i]);
  }
  deleateCells_Noplace();
}

function ceatelink() {
  const row = shlink.getLastRow();
  const date = shlink.getRange(1, 2, row, 1).getDisplayValues();
  return date;
}

function folderValuesMesod() {
  const folderId = "1f4_KF-w7axjEM1lyyAFRQtI5nHJLlES3";
  const folder = DriveApp.getFolderById(folderId);
  const name = [];
  const url = [];
  const fordervalues = [];

  const foldermaster = folder.getFolders();
  while (foldermaster.hasNext()) {
    let folderName = foldermaster.next().getName();
    name.push(folderName);
  }
  const foldermaster2 = folder.getFolders();
  while (foldermaster2.hasNext()) {
    let folderUrl = foldermaster2.next().getUrl();
    url.push(folderUrl);
  }
  fordervalues.push(name);
  fordervalues.push(url);
  console.log(fordervalues[0].length)
  return fordervalues;
}

