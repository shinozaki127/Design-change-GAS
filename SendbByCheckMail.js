function mailChackid() {
  const workplacenames = valueALLName_sendmail();

  let mailaddressList = [];

  for (const name of workplacenames) {
    const workplaceaddress3 = name['CE推進課S1メンバーメールアドレス'];

    mailaddressList.push(workplaceaddress3);

  }

  return mailaddressList;
}

function sendbyCheckMail() {
  const values = valueALL();
  const recipient = mailChackid();
  // const recipient = 'yuta.shinozaki@kubota.com';
  const days = shcarender.getDataRange().getDisplayValues();
  const today = `${m + 1}/${d}`

  const subject = `<設計変更システム未登録連絡>`;
  const body = '';
  const template = HtmlService.createTemplateFromFile('mail');
  template.mailHtml = getCheckMeilHtml();
  const htmlBody = template.evaluate().getContent();
  const options = {
    'htmlBody': htmlBody,
    'name': 'CE推進課',
  };

  lavel: for (const value of values) {
    const number = value[formatValue1];
    const systemInput = value[formatValue10];
    const systemInput2 = value[formatValue102];
    const monthConfirmed = value[formatValue2];
    const workPlace1 = value[formatValue111];
    const workPlace2 = value[formatValue112];
    for (let i = 0; i < days.length; i++) {
      if (days[i][m] === today) {
        if (workPlace1 !== '該当なし') {
          if (monthConfirmed != '' && systemInput === '' || monthConfirmed != '' && systemInput2 === '' && workPlace2 !== '') {
            console.log(number);
            GmailApp.sendEmail(recipient, subject, body, options);
            break lavel;
          }
        }
      }
    }
  }
}
function getCheckMeilHtml() {
  const valuesName = valueALLName();
  const values = valueALL();
  const folval = folderValuesMesod();

  let html = ``;

  html += `<li class="under">月度確定済みで製造システムへ入力がない場合メールが送信されます</li>`;
  html += `<li class="under">製造システムへ登録をしてください。</li>`;
  html += `<br>`
  html += `<h2>システム未登録は下記になります。</h2>`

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
      const sendmail = value[formatValue13];
      const sendmail2 = value[formatValue132];

      if (valuesName[i][0] === workPlace1 && monthConfirmed != '' && systemInput === '') {
        html += `<tr>`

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
      if (valuesName[i][0] === workPlace2 && monthConfirmed != '' && systemInput2 === '') {

        html += `<tr>`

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