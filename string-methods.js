// METHOD : Code siap pakai, berfungsi untuk manipulasi data

//SRTING METHOD
//Slice
//.slice(startIndex,endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(6, 10)); //slice index ke-6 sampai ke-10 --> 'ipsum'
console.log(description.slice(0, 5)); //slice index ke-0 sampai ke-5 --> 'lorem'
console.log(description.slice(9, 4)); //Outputnya kosong karena startIndex tidak boleh lebih dari endIndex
console.log(description.slice(0, 1000));

//Substring
//.substring (startIndex,endIndex) sama halnya .slice namun startIndex bisa lebih besar dari endIndex
const title = "Belajar Pemrograman";
console.log(title.substring(8, 15));
console.log(title.substring(16, 8));
console.log(title.substring(1000, 0));

//Replace
//.replace(findText, newText)
const desc = "Aku sudah tiba disini";
console.log(desc.replace("disini", "BSD"));

//toUpperCase & toLowerCase ( merubah huruf besar dan kecil keseluruhan)
const alphabets = "abcdEFGH";
console.log(alphabets.toUpperCase());
console.log(alphabets.toLowerCase());

//.indexOf dan .lastindexOf ( mencari index suatu data )
const Character = "Purwadhika Digital School";
console.log(Character.indexOf("a"));
console.log(Character.lastIndexOf("a"));

const named = "Purwadhika Digital School";
console.log(named.indexOf("a"));
console.log(named.lastIndexOf("a"));

//.search(findText) -> mencari suatu karakter, outputnya berupa boolean
const Description = "Mari Belajar Bersama";
console.log(Description.search("B"));
