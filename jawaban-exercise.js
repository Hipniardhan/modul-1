// no 2
function concateArrStrung(arrStr) {
  // tips 1. Keluarkan string paling akhir dan tampung ke dalam variabel baru
  let lastStr = arrStr.pop();

  //2. join deret string dan tambahkan string yang paling akhir
  return `${arrStr.join(`, `)}, and ${lastStr}`;
}

console.log(
  concateArrStrung([`anggur`, `jeruk`, `nanas`, `mangga`, `stroberi`]),
);

function concateWithiutMethod(arrStr) {
  let concatStr = ``;

  arrStr.forEach((val, idx) => {
    if (idx === arrStr.length - 1) {
      concatStr += `and ${val}`;
    } else {
      concatStr += `${val}, `;
    }
  });
  console.log(concatStr);
}

concateWithiutMethod(["anggur", "nanas", "jambu", "melon", "khuldi"]);


//no 3
function addItemArr (arrNumber, newItem){
    if (arrNumber.includes(newItem)===false)arrNumber.push(newItem)

    return arrNumber
}

console.log(addItemArr([1,2,3,4], 4))
console.log(addItemArr([1,2,3,4], 7))