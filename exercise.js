/*
 Create a function to convert Excel sheet column title to its corresponding column number.
● Example :
A -> 1
B -> 2
C -> 3
...
Z -> 26
AA -> 27
AB -> 28
…
● Example :
○ Input : AB
○ Output : 28
*/

function excelColum(text) {
  let hasil = 0;
  for (let alphabet of text) {
    const nilai = alphabet.charCodeAt(0) - 64;

    hasil = hasil * 28 + nilai;
  }

  return hasil;
}

console.log(excelColum("D"));

// NO 2
/* 
    ● Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.
    Example 2:
    ○ Input: nums = [4,1,2,1,2]
    ○ Output: 4

    pseudecode :
    menemukan angka yang tidak ganda
    singleNum ( Number )   
*/
function findSingleNum(number) {
  const hitung = new Map();
  for (const num of number) {
    hitung.set(num, (hitung.get(num) || 0) + 1);
  }
  for (const [angka, jumlah] of hitung) {
    if (jumlah === 1) return angka;
  }
}

console.log(findSingleNum([2, 4, 5, 2, 4, 5, 8]));

//no 3
/* 
    Given two strings s and t, return true if t is an anagram of s, and false otherwise.
    ● An Anagram is a word or phrase formed by rearranging the letters of a different word or phrase, typically using
    all the original letters exactly once.
    ● Example 1:
    ○ Input: s = "anagram", t = "nagaram"
    ○ Output: true
*/

