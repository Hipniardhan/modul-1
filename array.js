//ARRAY

//Declaration
const alphabets = ["a", "b", "c", "d", "e"];
const randomStr = new Array("x", "y", "z");

//read data
const fruit = ["apel", "anggur", "jeruk", "nanas"];
console.log(fruit[1]);
console.log(fruit[2]);
console.log(fruit[100]); //ini akan menjadi undefined kara tidak ada deretan ke-100

//update data
const foods = ["gado-gado", "mie ayam", "bakso"];
foods[2] = "bakmi"; //ini akan mengganti dari item ke 2
foods[5] = "geprek"; //ini akan menambahkan item namun untuk deretan ke 3 dan 4 kosong

//delete data
const province = ["banten", "jakarta", "jogja"];
delete province[0]; // ini akan menghapus deretan 0 yaitu banten, namun untuk urutannya tetap dari 0.
console.log(province); // ketika di run yang terjadi adalah deretan 0 data empty
