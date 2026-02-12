// function getFormHTML(valuesName, values, folval, linkdate) {
//   let html = ``;

//   html += `<h1>【S1】設計変更管理フォーム</h1>`
//   html += `<span style="width:500px; display: inline-block" ><a
//     href="https://docs.google.com/spreadsheets/d/13f4p4W9WHAX3SlskIxiYqUt0YUYOYH6i2DH3SsL4wFM/edit?gid=1392363632#gid=1392363632"
//     style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">ログデータ</a></span>`
//   html += `<span style="width:500px; display:inline-block"><a
//     href="${linkdate[10]}"
//     style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">設計変更教育HP</a></span>`
//   html += `<span style="width:500px; display:inline-block"><a
//     href="${linkdate[9]}"
//     style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">説明用動画</a></span>`
//   html += `<p class="under">システム未入力は下記職場毎にＣＥ推進課で管理しています↓↓↓↓↓↓↓↓↓</p>`

//   html += `<nav>`
//   html += `<ol class="breadcrumb">`
//   const tagetCol = shManber.getRange('1:1').createTextFinder('職場').matchEntireCell(true).findNext().getColumn();
//   const row = shManber.getRange(1, tagetCol).getNextDataCell(SpreadsheetApp.Direction.DOWN).getRow();
//   for (let i = 1; i < row - 1; i++) {
//     html += `<button class="but" type="submit" name="edit" value="${valuesName[i][0]}">${valuesName[i][0]}</button>`
//   }
//   html += `</ol>`
//   html += `</nav>`
//   html += `<br>`


//   html += `<h2>${m + 1}月度以降の設計変更内容は下記になります。</h2>`

//   for (let i = 1; i < row - 1; i++) {

//     html += `<h1>${valuesName[i][0]}</h1>`

//     const oldNumber = '旧品番';
//     const newNumber = '新品番';
//     const name = '品名';
//     const justNo = '同時変通';
//     const overview = '概要';
//     const purpose = '変更目的１'

//     html += `<br>`
//     html += `<table>`

//     html += `<thead>`
//     html += `<tr>`
//     html += `<th>${formatValue1}</th>`
//     html += `<th>${oldNumber}</th>`
//     html += `<th>⇒</th>`
//     html += `<th>${newNumber}</th>`
//     html += `<th>${name}</th>`
//     html += `<th>${formatValue2}</th>`
//     html += `<th>${overview}</th>`
//     html += `<th>${purpose}</th>`

//     console.log(linkdate);

//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[0]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue3}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[1]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${justNo}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[2]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue4}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[3]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue5}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[4]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue6}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[5]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue7}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[6]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue8}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[7]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue9}</a></th>`
//     html += `<th><a style="color: #ffffff"
//       href="${linkdate[8]}"style="text-center m-3" class="link" target="_blank" rel="noopener noreferrer">${formatValue10}</a></th>`

//     html += `</tr>`
//     html += `</thead>`

//     html += `<tbody>`

//     for (const value of values) {
//       const valueNumber = value[formatValue1];
//       const valueOldNumber = value[oldNumber];
//       const valueNewNumber = value[newNumber];
//       const valueName = value[name];
//       const valuejustNo = value[justNo];
//       const valueOverview = value[overview];
//       const valuePurpose = value[purpose];
//       const monthConfirmed = value[formatValue2];
//       const specialNote = value[formatValue3];
//       const specialNote2 = value[formatValue32];
//       const jigChange = value[formatValue4];
//       const jigChange2 = value[formatValue42];
//       const thCorrection = value[formatValue5];
//       const thCorrection2 = value[formatValue52];
//       const residence = value[formatValue6];
//       const residence2 = value[formatValue62];
//       const location = value[formatValue7];
//       const location2 = value[formatValue72];
//       const composition = value[formatValue8];
//       const composition2 = value[formatValue82];
//       const orderDelivery = value[formatValue9];
//       const orderDelivery2 = value[formatValue92];
//       const systemInput = value[formatValue10];
//       const systemInput2 = value[formatValue102];
//       const workPlace1 = value[formatValue111];
//       const workPlace2 = value[formatValue112];

//       if (valuesName[i][0] === workPlace1 || valuesName[i][0] === workPlace2) {
//         html += `<tr>`
//         html += `<td>`
//         for (let i = 0; i <= folval[0].length; i++) {
//           if (valueNumber == folval[0][i]) {
//             html += `<a href="${folval[1][i]}" style="text-center m-3" class="link-success" target="_blank" rel="noopener noreferrer">${valueNumber}</a>`
//             break;
//           }
//         }
//         html += `</td>`
//         html += `<td>${valueOldNumber}</td>`
//         html += `<td>⇒</td>`
//         html += `<td>${valueNewNumber}</td>`

//         html += `<td>${valueName}</td>`
//         if (m + 1 == monthConfirmed.split('月')[0].split('年')[1] && monthConfirmed.split('年')[0] == y) {
//           html += `<td style="color: blue;">${monthConfirmed}今月</td>`
//         } else {
//           if (monthConfirmed === '') {
//             html += `<td style="color: red;">未定</td>`
//           } else {
//             if (monthConfirmed.split('年')[0] > y) {
//               html += `<td style="color: green;">${monthConfirmed}来年</td>`
//             } else {
//               html += `<td>${monthConfirmed}</td>`
//             }
//           }
//         }

//         html += `<td>${valueOverview}</td>`
//         html += `<td>${valuePurpose}</td>`

//         if (workPlace1 === valuesName[i][0]) {

//           html += `<td>${specialNote}</td>`

//           if (valuejustNo !== '有') {
//             html += `<td>無</td>`
//           } else {
//             html += `<td style="color:red">${valuejustNo}</td>`
//           }
//           if (jigChange === '無') {
//             html += `<td>${jigChange}</td>`
//           } else {
//             html += `<td style="color: red;">${jigChange}</td>`
//           }

//           if (thCorrection === '無') {
//             html += `<td>${thCorrection}</td>`
//           } else {
//             html += `<td style="color: red;">${thCorrection}</td>`
//           }

//           if (residence === '無') {
//             html += `<td>${residence}</td>`
//           } else {
//             html += `<td style="color: red;">${residence}</td>`
//           }

//           if (location === '無') {
//             html += `<td>${location}</td>`
//           } else {
//             html += `<td style="color: red;">${location}</td>`
//           }

//           if (composition === '無') {
//             html += `<td>${composition}</td>`
//           } else {
//             html += `<td style="color: red;">${composition}</td>`
//           }

//           if (orderDelivery === '無') {
//             html += `<td>${orderDelivery}</td>`
//           } else {
//             html += `<td style="color: red;">${orderDelivery}</td>`
//           }

//           if (systemInput === '済') {
//             html += `<td style="color: blue;">${systemInput}</td>`
//           } else {
//             html += `<td style="color: red;">未</td>`
//           }
//           html += `</tr>`
//         } else {
//           if (workPlace2 === valuesName[i][0]) {
//             html += `<td>${specialNote2}</td>`

//             if (valuejustNo !== '有') {
//               html += `<td>無</td>`
//             } else {
//               html += `<td style="color:red">${valuejustNo}</td>`
//             }

//             if (jigChange2 === '無') {
//               html += `<td>${jigChange2}</td>`
//             } else {
//               html += `<td style="color: red;">${jigChange2}</td>`
//             }

//             if (thCorrection2 === '無') {
//               html += `<td>${thCorrection2}</td>`
//             } else {
//               html += `<td style="color: red;">${thCorrection2}</td>`
//             }

//             if (residence2 === '無') {
//               html += `<td>${residence2}</td>`
//             } else {
//               html += `<td style="color: red;">${residence2}</td>`
//             }

//             if (location2 === '無') {
//               html += `<td>${location2}</td>`
//             } else {
//               html += `<td style="color: red;">${location2}</td>`
//             }

//             if (composition2 === '無') {
//               html += `<td>${composition2}</td>`
//             } else {
//               html += `<td style="color: red;">${composition2}</td>`
//             }

//             if (orderDelivery2 === '無') {
//               html += `<td>${orderDelivery2}</td>`
//             } else {
//               html += `<td style="color: red;">${orderDelivery2}</td>`
//             }

//             if (systemInput2 === '済') {
//               html += `<td style="color: blue;">${systemInput2}</td>`
//             } else {
//               html += `<td style="color: red;">未</td>`
//             }
//             html += `</tr>`
//           }
//         }
//       }
//     }
//     html += `</tbody>`
//     html += `</table>`
//   }
//   return html;
// }