function newMailChackid() {
  const workplacenames = valueALLName_sendmail();

  let mailaddressList = [];

  for (const name of workplacenames) {
    const workplaceaddress3 = name['CE推進課S1メンバーメールアドレス'];

    mailaddressList.push(workplaceaddress3);

  }

  return mailaddressList;
}

function newASendbyCheckMail() {
  const values = valueALL();
  const recipient = mailChackid();
  // const recipient = 'yuta.shinozaki@kubota.com';
  const days = shcarender.getDataRange().getDisplayValues();
  const today = `${m + 1}/${d}`

  const subject = `<設計変更追加情報登録>`;
  const body = '';
  const template = HtmlService.createTemplateFromFile('mail');
  template.mailHtml = getCheckMeilHtml2();
  const htmlBody = template.evaluate().getContent();
  const options = {
    'htmlBody': htmlBody,
    'name': 'CE推進課',
  };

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

  lavel: for (const value of values) {
    const number = value[formatValue1];
    const systemInput = value[formatValue10];
    const systemInput2 = value[formatValue102];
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
    const workPlace1 = value[formatValue111];
    const workPlace2 = value[formatValue112];
    
    for (let i = 0; i < days.length; i++) {
      if (days[i][m] === today) {
        if (workPlace1 !== '該当なし') {
          if (workPlace1 != '' && jigChange == '' || thCorrection == '' || residence == '' || location == '' || composition == '' || orderDelivery == ''
            || systemInput2 != '' && jigChange2 == '' || thCorrection2 == '' || residence2 == '' || location2 == '' || composition2 == '' || orderDelivery2 == '') {
            console.log(number);
            GmailApp.sendEmail(recipient, subject, body, options);
            break lavel;
          }
        }
      }
    }
  }
}
function newGetCheckMeilHtml() {
  const valuesName = valueALLName();
  const values = valueALL();
  const folval = folderValuesMesod();

  let html = ``;

  html += `<li class="under">設計変更新規発行時の職場割り振りが完了時、またはCE担当者が確認項目を選択していない場合メールが送信されます</li>`;
  html += `<li class="under">特記・治具変更・TH修正・納所変更・TP発注・完備構成変更・順序納入を入力してください</li>`;
  html += `<li class="under">内容を確認し関係部署へ連絡をお願いします</li>`;
  html += `<br>`
  html += `<h2>設計変更新規発行は下記になります</h2>`

  const tagetCol = shManber.getRange('1:1').createTextFinder('職場').matchEntireCell(true).findNext().getColumn();
  const row = shManber.getRange(1, tagetCol).getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
  for (let i = 1; i < row - 1; i++) {

    html += `<h1>${valuesName[i][0]}</h1>`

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
    html += `<th>${formatValue1}</th>`
    html += `<th>${oldNumber}</th>`
    html += `<th>⇒</th>`
    html += `<th>${newNumber}</th>`
    html += `<th>${name}</th>`
    html += `<th>${justNo}</th>`
    html += `<th>${formatValue2}</th>`
    html += `<th>${overview}</th>`
    html += `<th>${purpose}</th>`

    html += `<th>${formatValue3}</th>`
    html += `<th>${formatValue4}</th>`
    html += `<th>${formatValue5}</th>`
    html += `<th>${formatValue6}</th>`
    html += `<th>${formatValue7}</th>`
    html += `<th>${formatValue8}</th>`
    html += `<th>${formatValue9}</th>`
    html += `<th>システム</th>`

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
      const residence2 = value[formatValue6];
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
      const sendmail = value[formatValue13];
      const sendmail2 = value[formatValue132];

      if (workPlace1 !== '' && jigChange == '' || thCorrection == '' || residence == '' || location == '' || composition == '' || orderDelivery === '') {
        html += `<tr>`
        const count = [];
        count.push(valueNumber);

        html += `<td>`
        for (let i = 0; i <= folval[0].length; i++) {
          if (valueNumber == folval[0][i]) {
            html += `<a href="${folval[1][i]}" style="text-center m-3" class="link-success" target="_blank" rel="noopener noreferrer">${valueNumber}</a>`
          }
        }
        html += `</td>`
        html += `<td>${valueOldNumber}</td>`
        html += `<td>⇒</td>`
        html += `<td>${valueNewNumber}</td>`

        html += `<td>${valueName}</td>`
        html += `<td>${valuejustNo}</td>`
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
        html += `<td>${specialNote}</td>`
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

        if (systemInput === '済') {
          html += `<td style="color: blue;">${systemInput}</td>`
        } else {
          html += `<td style="color: red;">未</td>`
        }
        html += `</tr>`
      }
      if (workPlace2 !== '' && jigChange2 === '' || thCorrection2 === '' || residence2 === '' || location2 === '' || composition2 === '' || orderDelivery2 === '') {

        html += `<tr>`
        const count = [];
        // console.log(valueNumber.length)
        count.push(valueNumber);

        html += `<td>`
        for (let i = 0; i <= folval[0].length; i++) {
          if (valueNumber == folval[0][i]) {
            html += `<a href="${folval[1][i]}" style="text-center m-3" class="link-success" target="_blank" rel="noopener noreferrer">${valueNumber}</a>`
          }
        }
        html += `</td>`
        html += `<td>${valueOldNumber}</td>`
        html += `<td>⇒</td>`
        html += `<td>${valueNewNumber}</td>`

        html += `<td>${valueName}</td>`
        html += `<td>${valuejustNo}</td>`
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
        html += `<td>${specialNote2}</td>`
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

        if (systemInput2 === '済') {
          html += `<td style="color: blue;">${systemInput2}</td>`
        } else {
          html += `<td style="color: red;">未</td>`
        }
        html += `</tr>`
      }
    }

    html += `</tbody>`
    html += `</table>`
  }
  const temprete = HtmlService.createTemplateFromFile('index');
  temprete.deployURL = ScriptApp.getService().getUrl();
  html += `
  <p>＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊</p>
    <a href="${temprete.deployURL}">設計変更管理フォームを開く際はこちらをクリックして下さい。
  `
  return html;
}

function getCheckMeilHtml2() {
  const valuesName = valueALLName();
  const values = valueALL();
  const folval = folderValuesMesod();
  const temprete = HtmlService.createTemplateFromFile('index');
  const deployURL = ScriptApp.getService().getUrl();

  let html = '';
  html += `<ul>`;
  html += `<li>設計変更新規発行時の職場割り振りが完了時、メールが送信されます</li>`;
  html += `<li>内容を確認し関係部署へ連絡をお願いします</li>`;
  html += `</ul>`;

  const tagetCol = shManber.getRange('1:1').createTextFinder('職場').matchEntireCell(true).findNext().getColumn();
  const row = shManber.getRange(1, tagetCol).getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();

  let rowCount = 0;
  const MAX_ROWS = 20;

  for (let i = 1; i < row - 1; i++) {
    html += `<h3>${valuesName[i][0]}</h3>`;
    html += `<table border="1"><thead><tr>
      <th>品番リンク</th><th>旧品番</th><th>⇒</th><th>新品番</th><th>品名</th><th>同時変通</th>
      <th>月度確定</th><th>概要</th><th>変更目的</th><th>特記</th>
      <th>治具変更</th><th>図面修正</th><th>納所変更</th><th>TP発注</th><th>完備構成変更</th><th>順序納入</th><th>システム</th>
    </tr></thead><tbody>`;

    for (const value of values) {
      if (rowCount >= MAX_ROWS) break;

      const valueNumber = value['変通番号'];
      const valueOldNumber = value['旧品番'];
      const valueNewNumber = value['新品番'];
      const valueName = value['品名'];
      const valuejustNo = value['同時変通'];
      const valueOverview = value['概要'];
      const valuePurpose = value['変更目的１'];
      const monthConfirmed = value['月度確定日'];
      const specialNote = value['特記'];
      const jigChange = value['治具変更'];
      const thCorrection = value['TH修正'];
      const residence = value['納所変更'];
      const location = value['TP発注'];
      const composition = value['完備構成変更'];
      const orderDelivery = value['順序納入'];
      const systemInput = value['製造システム入力'];
      const workPlace1 = value['職場名1'];

      // console.log(valuesName[i][0], workPlace1);
      if (valuesName[i][0] == workPlace1) {

        if (workPlace1 !== '' && (jigChange === '' || thCorrection === '' || residence === '' || location === '' || composition === '' || orderDelivery === '')) {
          html += `<tr><td>`;
          for (let j = 0; j < folval[0].length; j++) {
            if (valueNumber === folval[0][j]) {
              html += `<a href="${folval[1][j]}" target="_blank">${valueNumber}</a>`;
            }
          }
          html += `</td><td>${valueOldNumber}</td><td>⇒</td><td>${valueNewNumber}</td><td>${valueName}</td><td>${valuejustNo}</td>`;

          if (monthConfirmed === '') {
            html += `<td style="color:red;">未定</td>`;
          } else {
            html += `<td>${monthConfirmed}</td>`;
          }

          html += `<td>${valueOverview}</td><td>${valuePurpose}</td><td>${specialNote}</td>`;
          html += `<td style="color:${jigChange === '無' ? 'black' : 'red'};">${jigChange}</td>`;
          html += `<td style="color:${thCorrection === '無' ? 'black' : 'red'};">${thCorrection}</td>`;
          html += `<td style="color:${residence === '無' ? 'black' : 'red'};">${residence}</td>`;
          html += `<td style="color:${location === '無' ? 'black' : 'red'};">${location}</td>`;
          html += `<td style="color:${composition === '無' ? 'black' : 'red'};">${composition}</td>`;
          html += `<td style="color:${orderDelivery === '無' ? 'black' : 'red'};">${orderDelivery}</td>`;
          html += `<td style="color:${systemInput === '済' ? 'blue' : 'red'};">${systemInput === '済' ? '済' : '未'}</td></tr>`;

          rowCount++;
        }
      }
    }

    for (const value of values) {
      if (rowCount >= MAX_ROWS) break;

      const valueNumber = value['変通番号'];
      const valueOldNumber = value['旧品番'];
      const valueNewNumber = value['新品番'];
      const valueName = value['品名'];
      const valuejustNo = value['同時変通'];
      const valueOverview = value['概要'];
      const valuePurpose = value['変更目的１'];
      const monthConfirmed = value['月度確定日'];
      const specialNote = value['特記2'];
      const jigChange = value['治具変更2'];
      const thCorrection = value['TH修正2'];
      const residence = value['納所変更2'];
      const location = value['TP発注2'];
      const composition = value['完備構成変更2'];
      const orderDelivery = value['順序納入2'];
      const systemInput = value['製造システム入力2'];
      const workPlace1 = value['職場名2'];

      // console.log(valuesName[i][0], workPlace1);
      if (valuesName[i][0] == workPlace1) {

        if (workPlace1 !== '' && (jigChange === '' || thCorrection === '' || residence === '' || location === '' || composition === '' || orderDelivery === '')) {
          html += `<tr><td>`;
          for (let j = 0; j < folval[0].length; j++) {
            if (valueNumber === folval[0][j]) {
              html += `<a href="${folval[1][j]}" target="_blank">${valueNumber}</a>`;
            }
          }
          html += `</td><td>${valueOldNumber}</td><td>⇒</td><td>${valueNewNumber}</td><td>${valueName}</td><td>${valuejustNo}</td>`;

          if (monthConfirmed === '') {
            html += `<td style="color:red;">未定</td>`;
          } else {
            html += `<td>${monthConfirmed}</td>`;
          }

          html += `<td>${valueOverview}</td><td>${valuePurpose}</td><td>${specialNote}</td>`;
          html += `<td style="color:${jigChange === '無' ? 'black' : 'red'};">${jigChange}</td>`;
          html += `<td style="color:${thCorrection === '無' ? 'black' : 'red'};">${thCorrection}</td>`;
          html += `<td style="color:${residence === '無' ? 'black' : 'red'};">${residence}</td>`;
          html += `<td style="color:${location === '無' ? 'black' : 'red'};">${location}</td>`;
          html += `<td style="color:${composition === '無' ? 'black' : 'red'};">${composition}</td>`;
          html += `<td style="color:${orderDelivery === '無' ? 'black' : 'red'};">${orderDelivery}</td>`;
          html += `<td style="color:${systemInput === '済' ? 'blue' : 'red'};">${systemInput === '済' ? '済' : '未'}</td></tr>`;

          rowCount++;
        }
      }
    }

    html += `</tbody></table><br>`;
  }

  html += `<p>＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊</p>`;
  html += `<p><a href="${deployURL}" target="_blank">設計変更管理フォームを開く際はこちらをクリックして下さい。</a></p>`;

  return html;
}

