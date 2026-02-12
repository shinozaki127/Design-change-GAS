function id(e) {
  const workplacenames = valueALLName_sendmail();

  var mailaddressList = [];

  for (const name of workplacenames) {
    const workplaceId = name['職場'];
    const workplaceaddress = name['作業長メールアドレス'];
    const workplaceaddress2 = name['班長メールアドレス'];
    const workplaceaddress3 = name['担当者メールアドレス'];
    const workplaceaddress4 = name['生技メールアドレス'];
    const workplaceaddress5 = name['その他メールアドレス'];
    if (workplaceId === e.parameter.editName || workplaceId === e.parameter.edit) {
      mailaddressList.push(workplaceaddress);
      mailaddressList.push(workplaceaddress2);
      mailaddressList.push(workplaceaddress3);
      mailaddressList.push(workplaceaddress4);
      mailaddressList.push(workplaceaddress5);
    }
  }
  return mailaddressList;
}
function sendbyMail(e) {
  const recipient = id(e);
  // const recipient = 'yuta.shinozaki@kubota.com';
  const slectNonber = [];
  const values = valueALL();
  const name = '品名';
  for (const value of values) {
    const valueNumber = value[formatValue1];
    const valuename = value[name];
    const count = Number(e.parameter[valueNumber]);
    if (count === 1) {
      slectNonber.push(valueNumber, valuename);
    }
  }
  const subject = `<設計変更連絡>${slectNonber}`;
  const body = '';
  const template = HtmlService.createTemplateFromFile('mail');
  template.mailHtml = getMeilHtml(e);
  const htmlBody = template.evaluate().getContent();
  const options = {
    'htmlBody': htmlBody,
    'name': 'CE推進課',
  };
  const select = [];
  for (const value of values) {
    const valueNumber = value[formatValue1];
    const count = Number(e.parameter[valueNumber]);
    if (count === 1) {
      select.push(1);
      slectNonber.push(e.parameter[valueNumber]);
    }
  }
  if (select[0] === 1) {
    GmailApp.sendEmail(recipient, subject, body, options);
  }
}
function getMeilHtml(e) {
  const values = valueALL();
  const folval = folderValuesMesod();

  let html = ``
  html += `
  <p>設計変更通知表が発行されました。</p>
  <p>内容を確認してください。</p>    
  <br>
  <P>＊＊＊＊＊＊＊設変内容＊＊＊＊＊＊＊</P>
  <P class ="under">職場: ${e.parameter.editName}</P>
  `
  const oldNumber = '旧品番';
  const newNumber = '新品番';
  const name = '品名';
  const justNo = '同時変通';
  const trydays = '実施日';
  const overview = '概要';

  html += `<table>`
  html += `<thead>`
  html += `<tr>`
  html += `<th>${formatValue1}</th>`
  html += `<th>${oldNumber}</th>`
  html += `<th>⇒</th>`
  html += `<th>${newNumber}</th>`
  html += `<th>${name}</th>`
  html += `<th>${justNo}</th>`
  html += `<th>${trydays}</th>`
  html += `<th>${overview}</th>`
  html += `<th>${formatValue2}</th>`
  html += `<th>${formatValue3}</th>`
  html += `<th>${formatValue4}</th>`
  html += `<th>${formatValue5}</th>`
  html += `<th>${formatValue6}</th>`
  html += `<th>${formatValue7}</th>`
  html += `<th>${formatValue8}</th>`
  html += `<th>${formatValue9}</th>`
  html += `<th>${formatValue15}</th>`
  html += `<th>${formatValue10}</th>`
  html += `<th>${formatValue14}</th>`
  html += `</tr>`
  html += `</thead>`
  html += `<tbody>`

  for (const value of values) {
    const valueNumber = value[formatValue1];
    const valueOldNumber = value[oldNumber];
    const valueNewNumber = value[newNumber];
    const valueName = value[name];
    const valuejustNo = value[justNo];
    const valueTryDays = value[trydays];
    const valueOverview = value[overview];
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
    const wokerConfarm = value[formatValue14];
    const wokerConfarm2 = value[formatValue142];
    const dxfconfarm = value[formatValue15];
    const dxfconfarm2 = value[formatValue152];

    const count = Number(e.parameter[valueNumber]);
    if (count > 0) {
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
      html += `<td>${valueTryDays}</td>`
      html += `<td>${valueOverview}</td>`
      html += `<td>`
      html += `<input type="text" style='width: 50px'; value="${monthConfirmed}"  name="${valueNumber}" readonly/>`
      html += `</td>`
      if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {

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

        if (wokerConfarm === '') {
          html += `<td style="color: red;">未承認</td>`
        } else {
          html += `<td style="color: blue;">承認済</td>`
        }

        html += `</tr>`
      } else {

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

        if (wokerConfarm2 === '') {
          html += `<td style="color: red;">未承認</td>`
        } else {
          html += `<td style="color: blue;">承認済</td>`
        }

        html += `</tr>`

      }
    }
  }
  html += `</tbody>`
  html += `</table>`
  const temprete = HtmlService.createTemplateFromFile('index');
  temprete.deployURL = ScriptApp.getService().getUrl();
  html += `
  <p>＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊</p>
    <a href="${temprete.deployURL}">設計変更管理フォームを開く際はこちらをクリックして下さい。
  `
  return html;
}