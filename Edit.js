function getEditHTML(e, values, folval, likdate) {
  let html = ``;
  html += `<h1>${e.parameter.edit || e.parameter.editName} 月度確定前</h1>`
  html += `<input style="border: none; width: 100px; font-size: 10px;" name="editName" value="${e.parameter.edit || e.parameter.editName}"/>`
  const oldNumber = '旧品番';
  const newNumber = '新品番';
  const name = '品名';
  const justNo = '同時変通';
  const trydays = '実施日';
  const overview = '概要';

  html += `<table>`
  html += `<thead>`
  html += `<tr>`
  html += `<th>✓</th>`
  html += `<th>mail</th>`


  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[0]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue3}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[1]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${justNo}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[2]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue4}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[3]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue5}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[4]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue6}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[5]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue7}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[6]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue8}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[7]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue9}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[8]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue10}</a></th>`
  // html += `<th><a style="color: #ffffff"
  //   href="${linkdate[11]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue14}</a></th>`


  html += `<th>${formatValue1}</th>`
  html += `<th>${oldNumber}</th>`
  html += `<th>⇒</th>`
  html += `<th>${newNumber}</th>`
  html += `<th>${name}</th>`
  html += `<th>${trydays}</th>`
  html += `<th>${overview}</th>`
  html += `<th>${formatValue2}</th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[0]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue3}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[1]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${justNo}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[2]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue4}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[3]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue5}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[4]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue6}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[5]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue7}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[6]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue8}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[7]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue9}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[12]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue15}</a></th>`
  html += `<th><a style="color: #ffffff"
      href="${likdate[8]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue10}</a></th>`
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
    const dxfconfarm = value[formatValue15];
    const dxfconfarm2 = value[formatValue152];

    if (workPlace1 === '該当なし' || workPlace2 === '該当なし') {
    } else {
      if (e.parameter.edit === workPlace1 || e.parameter.edit === workPlace2 || e.parameter.editName === workPlace1 || e.parameter.editName === workPlace2 || e.parameter.edit === workPlace2) {
        if (workPlace1 === e.parameter.editName && systemInput !== '済' || workPlace1 === e.parameter.edit && systemInput !== '済') {

          html += `<tr>`
          html += `<td>`
          html += `<label class="toggle-button-2">`
          html += `<input name="${valueNumber}" value="1" type="checkbox"> `
          html += `</label>`
          html += `</td>`
          if (workPlace1 === e.parameter.editName || workPlace1 === e.parameter.edit) {
            if (sendmail === '済') {
              html += `<td>${sendmail}</td>`
            } else {
              html += `<td style="color: red;">未</td>`
            }
          } else {
            if (sendmail === '済') {
              html += `<td>${sendmail2}</td>`
            } else {
              html += `<td style="color: red;">未</td>`
            }
          }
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

          html += `<td>${valueTryDays}</td>`
          html += `<td>${valueOverview}</td>`
          if (monthConfirmed === '') {
            html += `<td style="color:red">未定</td>`
          } else {
            html += `<td>${monthConfirmed}</td>`
          }

          // html += `<input type="text" style='width: 50px' value="${monthConfirmed.split('月')[0].split('年')[1]}"  name="${valueNumber}" readonly/>`
          // html += `</td>`


          html += `<td>`
          html += `<input class = "container" type="text"  style = "width: 300px;" value="${specialNote}"  name="${valueNumber}"/>`
          html += `</td>`
          if (valuejustNo === '') {
            html += `<td>無</td>`
          } else {
            html += `<td style="color:red">${valuejustNo}</td>`
          }
          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${jigChange}" hidde selected>${jigChange}</option>`
          html += `<option>改造</option>`
          html += `<option>新規</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${thCorrection}" hidde selected>${thCorrection}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${residence}" hidde selected>${residence}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
          html += `<td>`

          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${location}" hidde selected>${location}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`

          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${composition}" hidde selected>${composition}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`

          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${orderDelivery}" hidde selected>${orderDelivery}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${dxfconfarm}" hidde selected>${dxfconfarm}</option>`
          html += `<option>有</option>`
          html += `<option>無</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
          html += `<td>`
          html += `<div class="cp_ipselect06" style="width: 50px;">`
          html += `<select name="${valueNumber}" class="cp_sl06">`
          html += `<option value="${systemInput}" hidde selected>${systemInput}</option>`
          html += `<option>済</option>`
          html += `</select>`
          html += `<span class="cp_sl06_selectbar"></span>`
          html += `<label class="cp_sl06_selectlabel">選択</label>`
          html += `</div>`
          html += `</td>`
        } else {
          if (e.parameter.editName === workPlace2 && systemInput2 !== '済' || e.parameter.edit === workPlace2 && systemInput2 !== '済') {

            html += `<tr>`
            html += `<td>`
            html += `<label class="toggle-button-2">`
            html += `<input name="${valueNumber}" value="1" type="checkbox"> `
            html += `</label>`
            html += `</td>`
            if (sendmail2 === '済') {
              html += `<td>${sendmail2}</td>`
            } else {
              html += `<td style="color: red;">未</td>`
            }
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

            html += `<td>${valueTryDays}</td>`
            html += `<td>${valueOverview}</td>`
            if (monthConfirmed === '') {
              html += `<td style=""color:red>未定</td>`
            } else {
              html += `<td>${monthConfirmed}</td>`
            }
            // html += `<td>`
            // html += `<input type="text" style='width: 50px' value="${monthConfirmed}"  name="${valueNumber}" readonly/>`
            // html += `</td>`

            html += `<td>`
            html += `<input class = "container" type="text"  style = "width: 300px;" value="${specialNote2}"  name="${valueNumber}"/>`
            html += `</td>`
            if (valuejustNo === '') {
              html += `<td>無</td>`
            } else {
              html += `<td style="color:red">${valuejustNo}</td>`
            }
            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${jigChange2}" hidde selected>${jigChange2}</option>`
            html += `<option>改造</option>`
            html += `<option>新規</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${thCorrection2}" hidde selected>${thCorrection2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${residence2}" hidde selected>${residence2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `<td>`

            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${location2}" hidde selected>${location2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`

            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${composition2}" hidde selected>${composition2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`

            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${orderDelivery2}" hidde selected>${orderDelivery2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${dxfconfarm2}" hidde selected>${dxfconfarm2}</option>`
            html += `<option>有</option>`
            html += `<option>無</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `<td>`
            html += `<div class="cp_ipselect06" style="width: 50px;">`
            html += `<select name="${valueNumber}" class="cp_sl06">`
            html += `<option value="${systemInput2}" hidde selected>${systemInput2}</option>`
            html += `<option>済</option>`
            html += `</select>`
            html += `<span class="cp_sl06_selectbar"></span>`
            html += `<label class="cp_sl06_selectlabel">選択</label>`
            html += `</div>`
            html += `</td>`
            html += `</tr>`
          }
        }
      }
    }
  }
  html += `</tbody>`
  html += `</table>`
  html += `<div class="field">`
  html += `<button type="submit" name="mail" value="${e.parameter.edit}"><a class="update">mail</a></button>`
  html += `<button type="submit" name="workPlace" value="${e.parameter.edit}"><a class="update">更新</a></button>`
  html += `</div>`
  return html;
}
