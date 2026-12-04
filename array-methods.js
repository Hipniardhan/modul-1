//array - methods

const Number = [1, 2, 3, 4, 5];

//.push : menambahkan item baru ke index terakhir  array
Number.push(1000);
console.log(Number);

//.unshift ; menambahkan item baru ke index awal array
Number.unshift(0);
console.log(Number);

//.shift  : menghapus item di index paling awal
const randomArr = ["banten", "jakarta", "bogor"];
console.log(randomArr);

//.pop : menghapus item di index paling akhir
randomArr.pop();
console.log(randomArr);

//.splice : menambahkan , menghapus, menrubah item di array
//.splice ( startIndex, totalDataToDelete, newData, newData, newData, ...)
const fruit = ["nanas", "anggur", "jeruk"];
fruit.splice(0, 2); //ini akan menghapus deretan array 0 dengan 2x hapus yang dimulai dari 0
console.log(fruit); // yang ditampilkan adalah 'jeruk' karna dengan input splice tsb

const cars = ["toyota", "daihatsu", "honda"];
cars.splice(1, 1, "wuling", "jaecoo"); //lihat sintax .splice untuk mengerti
console.log(cars); //output yang di dapat adalah toyota, wuling, jaecoo, dan honda. karna ,wuling, jaecoo telah di input di array deretan 2

const vegetables = ["kol", "brokoli", "wortel"];
vegetables.splice(2, 0, "kacang panjang");
console.log(vegetables);

//.concat : menggabungkan 2 array
const num1 = [1, 2, 3];
const num2 = [111, 222, 333];
const num3 = [600, 700, 800];
const result = num1.concat(num2, num3);
console.log(result);

//.slice
const program = ["jcwd", "jcdm", "jcui", "jcai"];
console.log(program.slice(0, 3)); //output yang di dpaatkan adalah mens,lice dari deretan array ke-0

//.includes : mengecek suatu data di array
const student = ["zaki", "adrian", "daffa"];
console.log(student.includes("zaki"));
