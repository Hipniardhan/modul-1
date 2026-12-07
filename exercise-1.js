// EXERCISE
//no 1
function getStatsNoSort(arr) {
  let lowest = arr[0];
  let highest = arr[0];
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    total += arr[i];
    if (arr[i] < lowest) lowest = arr[i];
    if (arr[i] > highest) highest = arr[i];
  }

  return {
    lowest: lowest,
    highest: highest,
    average: total / arr.length,
  };
}

//======

function getStatsWithSort(arr) {
  const sorted = [...arr].sort((a, b) => a - b);
  let total = 0;
  for (let i = 0; i < arr.length; i++) total += arr[i];

  return {
    lowest: sorted[0],
    highest: sorted[sorted.length - 1],
    average: total / arr.length,
  };
}

console.log(getStatsNoSort([12, 5, 23, 18, 4, 45, 32]));
console.log(getStatsWithSort([12, 5, 23, 18, 4, 45, 32]));

// no 2
function gabunganKata(words) {
  if (words.length === 0) return "";
  if (words.length === 1) return words[0];

  const lastWord = words[words.length - 1];
  const otherWords = words.slice(0, -1);
  return otherWords.join(", ") + " and " + lastWord;
}

console.log(gabunganKata(["apel", "jeruk", "mangga"]));

//no 3
function minNum(arr) {
  let kecilKedua = arr[0];
  let hasil = 0;

  for (let i = 0; i < arr.length; i++) {
    hasil += arr[i];
    if (arr[i] < kecilKedua) kecilKedua = arr[i];
    return {
      kecilKedua: kecilKedua,
    };
  }
}

console.log(minNum([5, 3, 1, 7, 2, 6]));

//no 4

function calculated(arr1, arr2) {
  const hasil = [];
  for (let i = 0; i < arr1.length; i++) {
    hasil.push(arr1[i] + arr2[i]);
  }
  return hasil;
}

console.log(calculated([1, 2, 3], [3, 2, 1]));

// no 5
const absNum = [1, 2, 3, 4];
absNum.push(4);

console.log(absNum);
