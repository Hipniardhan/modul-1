//challange rubah angka terakhir menjadi ***
//type data harus string

/*

input = 62123456789123
output = 62123456789***

*/

//step-1 Deklarasi input
const phoneNumber = 62123456789123;

//step-2 Konversi ke string
const convertToString = phoneNumber.toString();

//step-3 Ambil digit phone number yang ingin ditampilkan
const output = convertToString.slice(0, convertToString.length - 3); //kenapa bisa .slice karna step ke-2 sudah dirubah menjadi string

//hasil
console.log(output+'***');
