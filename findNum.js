

//menemukan angka terkecil pada array

// function findNum ( angka=[0]){

//   for ( let i = 0; i<=angka.length; i++){
//     if(angka < angka.length){
//         return angka
//     }
//   }
// }
// console.log(findNum([1,4,6]))

function angkaTerkecil(arr) {
  if (arr.length === 0) return null;
  return Math.min(...arr);
}

console.log(angkaTerkecil([15, 3, 9, 24, 1])); // 1
