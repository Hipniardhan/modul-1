//no 1
const mixArray = ["3", 1, "string", null, false, undefined, 2];
let hasil = 0;
for (let i = 0; i < mixArray.length; i++) {
  if (typeof mixArray[i] === "number") {
    hasil += mixArray[i];
  }
}
console.log(hasil);

//no 2
function addMultipleNum(num) {
  console.log(num.slice(5));
}

addMultipleNum([5, 14, 20, 2, 4, 8, 6]);
//no 3
function combineNumber(arr1, arr2) {
  return arr1.concat(arr2);
}

console.log(combineNumber([1, 2, 3], [4, 5, 6]));

//no 4
function findDuplicateItem(arrNumber) {
  const duplicateNum = [];

  arrNumber.forEach((value) => {
    if (
      arrNumber.indexOf(value) !== arrNumber.lastIndexOf(value) &&
      duplicateNum.includes(value) === false
    ) {
      duplicateNum.push(value);
    }
  });
  return duplicateNum;
}

console.log(findDuplicateItem([1, 2, 2, 2, 3, 4, 5, 5, 5]));
//no 5
