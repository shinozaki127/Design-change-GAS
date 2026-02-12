/**スプレットシート参照情報 */
/**============================================================================================== */
const sheetNAme_Date = SpreadsheetApp.openById('13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM').getSheetByName('管理データ')
const sheetNAme_User = SpreadsheetApp.openById('13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM').getSheetByName('管理表')
/**============================================================================================== */

/**この関数をトリガーとして設定しています */
/**ソート用オブジェクト */
const collator = new Intl.Collator('ja', {
  /**ソート用 */
  /**============================================================================================== */
  sensitivity: 'base', // 濁点・半濁点・小書きの差などをできるだけ同一視
  numeric: true,       // 数字を数値として扱う（"2" < "10"）
  ignorePunctuation: true // 記号の影響を弱める（・、- など）
  /**============================================================================================== */
});function sendbyAllMail() {

  /**メール送信ユーザーの配列を準備 */
  /**============================================================================================== */
  const users = allRecords(sheetNAme_User)
  const allowed = new Set(['製造第一課', 'CE推進課']);
  const userRank = users.filter(r => allowed.has(r.課名));
  const recipient = userRank.map(r => r.メールアドレス);
  // const recipient = 'yuta.shinozaki@kubota.com';
  /**============================================================================================== */

  /**メール本文 */
  /**============================================================================================== */
  const subject = `<設計変更月度連絡>`;
  const body = '';
  const template = HtmlService.createTemplateFromFile('mail');
  template.mailHtml = getAllMeilHtml();
  const htmlBody = template.evaluate().getContent();
  const options = {
    'htmlBody': htmlBody,
    'name': 'CE推進課',
  };
  GmailApp.sendEmail(recipient, subject, body, options);
  /**============================================================================================== */
}


/**RDBよりオブジェクト取得用関数 */
function allRecords(sheetName) {
  /**データのオブジェクト取得関数 */
  /**============================================================================================== */
  const values = sheetName.getDataRange().getDisplayValues();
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
  /**============================================================================================== */
}
/**メール用HTML */
function getAllMeilHtml() {
  const items = allRecords(sheetNAme_Date);
  const folval = folderValuesMesod();

  /**職場名をスプレットシートから取得（選択されている職場のみ有効） */
  /**============================================================================================== */
  const workPlace = []; //職場名1と職場名2を配列へ格納 
  const workPlaces1 = items.filter(key => key.職場名1 && key.職場名1 !== '該当なし').map(r => r.職場名1);
  workPlace.push(...new Set(workPlaces1.sort((a, b) => collator.compare(a, b))));
  const workPlaces2 = items.filter(key => key.職場名2 && key.職場名2 !== '該当なし').map(r => r.職場名2);
  workPlace.push(...new Set(workPlaces2.sort((a, b) => collator.compare(a, b))));
  /**============================================================================================== */

  let html = ``;

  const temprete = HtmlService.createTemplateFromFile('index');
  temprete.deployURL = ScriptApp.getService().getUrl();
  html += `
    <a href="${temprete.deployURL}">設計変更管理フォームを開く際はこちらをクリックして下さい。</a>
  <p>＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊</p>
  `
  html += `<li class="under">CE推進課担当者の方：月度回覧表＋カンバンをラインへ配布してください。</li>`;
  html += `<li class="under">各ライン担当者の方：設計変更の内容をライン作業者へ周知願います。</li>`;
  html += `<br>`
  html += `<h2>${m !== 11 ? m + 2 : 1}月度の設計変更内容は下記になります。</h2>`

  workPlace.forEach(index => {

    html += `<h1>${index}</h1>`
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
    html += `<th>${formatValue15}</th>`
    html += `<th>システム</th>`
    html += `<th>${formatValue14}</th>`
    html += `</tr>`
    html += `</thead>`
    html += `<tbody>`

    for (const value of items) {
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
      const wokerConfarm = value[formatValue14];
      const wokerConfarm2 = value[formatValue142];
      const dxfconfarm = value[formatValue15];
      const dxfconfarm2 = value[formatValue152];
      let confirmedSplit = monthConfirmed ? monthConfirmed.split('年')[1].split('月')[0] : '';

      if (m !== 11 ? m + 2 == confirmedSplit : 1 == confirmedSplit) {
        /**職場名1で選択されている項目のみ表示 */
        /**============================================================================================== */
        if (index === workPlace1) {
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
          html += `<td>${monthConfirmed}</td>`
          html += `<td>${valueOverview}</td>`
          html += `<td>${valuePurpose}</td>`
          html += `<td>${specialNote}</td>`

          html += jigChange === '無' ? `<td>${jigChange}</td>` : `<td style="color: red;">${jigChange}</td>`;
          html += thCorrection === '無' ? `<td>${thCorrection}</td>` : `<td style="color: red;">${thCorrection}</td>`;
          html += residence === '無' ? `<td>${residence}</td>` : `<td style="color: red;">${residence}</td>`;
          html += location === '無' ? `<td>${location}</td>` : `<td style="color: red;">${location}</td>`;
          html += composition === '無' ? `<td>${composition}</td>` : `<td style="color: red;">${composition}</td>`;
          html += orderDelivery === '無' ? `<td>${orderDelivery}</td>` : `<td style="color: red;">${orderDelivery}</td>`;
          html += dxfconfarm === '済' ? `<td style="color: blue;">${dxfconfarm}</td>` : `<td>${dxfconfarm}</td>`;
          html += systemInput === '済' ? `<td style="color: blue;">${systemInput}</td>` : `<td style="color: red;">未</td>`;
          html += wokerConfarm === '' ? `<td style="color: red;">未承認</td>` : `<td style="color: blue;">承認済</td>`;

          html += `</tr>`

        } else {
          /**職場名2で選択されている項目のみ表示 */
          /**============================================================================================== */
          if (index === workPlace2) {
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
            html += `<td>${monthConfirmed}</td>`
            html += `<td>${valueOverview}</td>`
            html += `<td>${valuePurpose}</td>`
            html += `<td>${specialNote2}</td>`

            html += jigChange2 === '無' ? `<td>${jigChange2}</td>` : `<td style="color: red;">${jigChange2}</td>`;
            html += thCorrection2 === '無' ? `<td>${thCorrection2}</td>` : `<td style="color: red;">${thCorrection2}</td>`;
            html += residence2 === '無' ? `<td>${residence2}</td>` : `<td style="color: red;">${residence2}</td>`;
            html += location2 === '無' ? `<td>${location2}</td>` : `<td style="color: red;">${location2}</td>`;
            html += composition2 === '無' ? `<td>${composition2}</td>` : `<td style="color: red;">${composition2}</td>`;
            html += orderDelivery2 === '無' ? `<td>${orderDelivery2}</td>` : `<td style="color: red;">${orderDelivery2}</td>`;
            html += dxfconfarm2 === '済' ? `<td style="color: blue;">${dxfconfarm2}</td>` : `<td>${dxfconfarm2}</td>`;
            html += systemInput2 === '済' ? `<td style="color: blue;">${systemInput2}</td>` : `<td style="color: red;">未</td>`;
            html += wokerConfarm2 === '' ? `<td style="color: red;">未承認</td>` : `<td style="color: blue;">承認済</td>`;

            html += `</tr>`

          }
          /**============================================================================================== */
        }
      }
    }

    html += `</tbody>`
    html += `</table>`
  })
  html += `
  <p>＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊＊</p>
    <a href="${temprete.deployURL}">設計変更管理フォームを開く際はこちらをクリックして下さい。</a>
  `
  return html;
}