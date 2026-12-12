/*
menghitung jumlah kata dalam kalimat.
setiap 1 kalimat itu masuk ke dalam array.
return maximal nomor dalam 1 kalimat.

input : 'alice dan bob sangat suka ngoding'
output : 6

sudecode :
buat function
buat wadah hasil
return total
*/

// var sequence = ["alice dan bob sangat suka ngoding"];
// for (let hasil of sequence) {
//   let toNumber = hasil;
//   //penulisan ini dapat digunakan looping, namun jika ingin melooping sampai akhir
//   console.log(toNumber);
// }

let quote = ['alice dan bob sangat suka ngoding',"fdhdiji 8yh8tr sdfghj xcvbnm","gdfdd kjkjk dgfsf"]

// const array1 = quote.split(' ');
// const nums = array1.filter(item => typeof item === 'string').length;
// console.log(nums)

let word = quote.map(item => {
   return item.split(" ").length
})

let max = Math.max(...word)

console.log(word);
console.log(max);


