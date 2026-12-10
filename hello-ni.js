// SOAL 1
/*

Buat fungsi sumMultiples(n) yang menghitung total penjumlahan semua angka 
dari 1 sampai n yang habis dibagi 3 atau habis dibagi 5.   
Input: n = 10
Output: 33 
(Penjelasan: 3 + 5 + 6 + 9 + 10 = 33)

*/
function sumMultiples(nilai = 10) {
  let total = 0; // 1. Pakai let dan angka 0

  for (let i = 1; i <= nilai; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
      total = total + i; // 2. Langsung timpa/tambah ke wadah total
    }
  }

  return total; // 3. Kembalikan hasil setelah loop selesai
}

console.log(sumMultiples(10));

/*
Buat fungsi sumOdds(n) yang menjumlahkan semua angka ganjil dari 1 sampai n.
Contoh 1:
Input: n = 7
Output: 16 
(Penjelasan: 1 + 3 + 5 + 7 = 16)
*/

function sumOdds(n) {
  let hasil = 0;

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 1) {
      hasil = hasil + i;
    }
  }
  return hasil;
}

console.log(sumOdds(15));

// atau

function sumOddsDetail(n) {
  let hasil = 0;
  let daftarGanjil = []; // Wadah baru buat nyimpan tiap angka ganjil

  for (let i = 1; i <= n; i++) {
    if (i % 2 === 1) {
      hasil = hasil + i;
      daftarGanjil.push(i); // Masukin angka ke array
    }
  }

  // Gabungin isi array pakai tanda " + " dan tempelin sama hasil akhirnya
  const rincian = daftarGanjil.join(" + ");
  return `${rincian} = ${hasil}`;
}

console.log(sumOddsDetail(15));
// Output: "1 + 3 + 5 + 7 + 9 + 11 + 13 + 15 = 64"

//=================================================================================================

// nomor 2
/*
Buat fungsi evenSummary(arr) yang menerima sebuah array berisi angka, 
lalu mengembalikan sebuah object berisi daftar angka genapnya (evenNumbers) dan 
total penjumlahan angka genap tersebut (total).
Input: [4, 7, 10, 3, 8, 1]
Output: { evenNumbers: [4, 10, 8], total: 22 }

pseudecode :
START
  INPUT arr (array berisi angka)
  SET evenNumbers TO array kosong []
  SET total TO 0

  FOR i FROM 0 TO (panjang arr - 1) DO
    SET angka TO arr[i]
    IF angka MOD 2 EQUALS 0 THEN
      MASUKKAN angka ke dalam evenNumbers
      total = total + angka
    END IF
  END FOR

  OUTPUT object { evenNumbers, total }
END
*/

function evenSummary(arr) {
  let evenNumbers = [];
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    const angka = arr[i];

    if (angka % 2 === 0) {
      evenNumbers.push(angka);
      total = total + angka;
    }
  }

  return {
    evenNumbers: evenNumbers,
    total: total,
  };
}

console.log(evenSummary([4, 7, 10, 3, 8, 1]));
// Output: { evenNumbers: [ 4, 10, 8 ], total: 22 }

/*
Diberikan sebuah array yang berisi berbagai macam tipe data 
(number, string, boolean, null, undefined, dll.). 
Buat fungsi sumNumbersOnly(arr) yang hanya menjumlahkan elemen bertipe number saja 
(abaikan string angka seperti "3" atau nilai NaN).
Input: ["3", 1, "string", null, false, undefined, 2]
Output: 3 
(Penjelasan: hanya 1 + 2 = 3 yang dijumlahkan)

sudecode :
START
  INPUT arr (array berisi tipe data campuran)
  SET total TO 0

  FOR i FROM 0 TO (panjang arr - 1) DO
    SET item TO arr[i]

    IF tipe data item EQUALS "number" AND item bukan NaN THEN
      total = total + item
    END IF
  END FOR

  OUTPUT total
END
*/
function sumNumbersOnly(arr) {
  let total = 0;

  for (let i = 0; i < arr.length; i++) {
    const item = arr[i];

    // Cek tipe data pakai typeof dan pastikan bukan NaN
    if (typeof item === "number" && !Number.isNaN(item)) {
      total = total + item;
    }
  }

  return total;
}

console.log(sumNumbersOnly(["3", 1, "string", null, false, undefined, 2]));
// Output: 3

//=================================================================================================
//level 3
/*
Buat fungsi secondLargest(arr) yang mencari nilai terbesar kedua 
dari sebuah array angka tanpa menggunakan built-in method .sort().   
Input: [12, 5, 23, 18, 45, 32]
Output: 32

sudecode :
START
  INPUT arr (array berisi angka)
  SET terbesar TO -Infinity
  SET terbesarKedua TO -Infinity

  FOR i FROM 0 TO (panjang arr - 1) DO
    SET angka TO arr[i]

    IF angka > terbesar THEN
      terbesarKedua = terbesar      // Juara 1 lama turun jadi juara 2
      terbesar = angka              // Angka baru jadi juara 1
    ELSE IF angka > terbesarKedua AND angka < terbesar THEN
      terbesarKedua = angka         // Angka baru masuk jadi juara 2
    END IF
  END FOR

  OUTPUT terbesarKedua
END
*/

function secondLargest(arr) {
  let terbesar = -Infinity;
  let terbesarKedua = -Infinity;

  for (let i = 0; i < arr.length; i++) {
    const angka = arr[i];

    if (angka > terbesar) {
      terbesarKedua = terbesar;
      terbesar = angka;
    } else if (angka > terbesarKedua && angka < terbesar) {
      terbesarKedua = angka;
    }
  }

  return terbesarKedua;
}

console.log(secondLargest([12, 5, 23, 18, 45, 32]));
// Output: 32

/*
Buat fungsi secondSmallest(arr) yang menerima array berisi angka, 
lalu mengembalikan nilai terkecil kedua tanpa menggunakan built-in method .sort().
Input: [5, 3, 1, 7, 2, 6]
Output: 2 
(Penjelasan: terkecil pertama adalah 1, terkecil kedua adalah 2)

sudecode :
START
  INPUT arr (array berisi angka)
  SET terkecil TO Infinity
  SET terkecilKedua TO Infinity

  FOR i FROM 0 TO (panjang arr - 1) DO
    SET angka TO arr[i]

    IF angka < terkecil THEN
      terkecilKedua = terkecil      // Juara terkecil lama geser jadi terkecil kedua
      terkecil = angka              // Angka baru jadi terkecil pertama
    ELSE IF angka < terkecilKedua AND angka > terkecil THEN
      terkecilKedua = angka         // Angka baru masuk sebagai terkecil kedua
    END IF
  END FOR

  OUTPUT terkecilKedua
END
*/
function secondSmallest(arr) {
  let terkecil = Infinity;
  let terkecilKedua = Infinity;

  for (let i = 0; i < arr.length; i++) {
    const angka = arr[i];

    if (angka < terkecil) {
      terkecilKedua = terkecil;
      terkecil = angka;
    } else if (angka < terkecilKedua && angka > terkecil) {
      terkecilKedua = angka;
    }
  }

  return terkecilKedua;
}

console.log(secondSmallest([5, 3, 1, 7, 2, 6]));
// Output: 2

//=================================================================================================
//level 4
/*
Diberikan dua buah string str1 dan str2. 
Buat fungsi isAnagram(str1, str2) yang mengembalikan true 
jika str2 merupakan susunan ulang huruf dari str1 
(menggunakan huruf dan frekuensi yang persis sama), dan false jika tidak.   
Input: str1 = "listen", str2 = "silent" -> 
Output: trueInput: str1 = "rat", str2 = "car" ->
 Output: false

 sudecode :
 START
  INPUT str1, str2

  // Jika panjang kedua string berbeda, pasti bukan anagram
  IF panjang str1 NOT EQUALS panjang str2 THEN
    OUTPUT false
    STOP
  END IF

  // Pecah string jadi array karakter, urutkan alfabetnya, lalu gabung lagi
  SET urut1 TO str1.split("").sort().join("")
  SET urut2 TO str2.split("").sort().join("")

  IF urut1 EQUALS urut2 THEN
    OUTPUT true
  ELSE
    OUTPUT false
  END IF
END
*/

function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }

  const urut1 = str1.split("").sort().join("");
  const urut2 = str2.split("").sort().join("");

  return urut1 === urut2;
}

console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("rat", "car")); // false

/*
Buat fungsi excelColumnToNumber(columnTitle) 
yang mengubah huruf kolom pada Excel menjadi angka urutannya 
(A -> 1, B -> 2, ..., Z -> 26, AA -> 27, AB -> 28).
Input: "AB" -> 
Output: 28 
(Penjelasan: huruf pertama 'A' bernilai 1 * 26, ditambah 'B' bernilai 2, total 28)


sudecode :
START
  INPUT columnTitle (string huruf kapital)
  SET hasil TO 0

  FOR i FROM 0 TO (panjang columnTitle - 1) DO
    SET karakter TO columnTitle[i]
    // Ubah huruf jadi angka 1..26 memakai kode ASCII ('A' = 65)
    SET nilaiHuruf TO (kode ASCII karakter - 64)

    // Geser posisi puluhan berbasis 26 lalu tambahkan nilaiHuruf
    hasil = (hasil * 26) + nilaiHuruf
  END FOR

  OUTPUT hasil
END
*/

function excelColumnToNumber(columnTitle) {
  let hasil = 0;

  for (let i = 0; i < columnTitle.length; i++) {
    // charCodeAt(i) mengambil kode ASCII ('A' adalah 65, jadi 65 - 64 = 1)
    const nilaiHuruf = columnTitle.charCodeAt(i) - 64;
    hasil = hasil * 26 + nilaiHuruf;
  }

  return hasil;
}

console.log(excelColumnToNumber("AB")); // 28
console.log(excelColumnToNumber("ZY")); // 701

//=================================================================================================

//level 5
/*
Diberikan dua array berisi objek produk ({ id, name, price }). 
Buat fungsi mergeProducts(arr1, arr2) yang menggabungkan keduanya menjadi satu array baru 
tanpa ada produk dengan id yang ganda (jika id sama, pertahankan data yang muncul pertama).   
Input:arr1 = [{ id: 1, name: "Kopi", price: 15000 }, { id: 2, name: "Teh", price: 10000 }]
arr2 = [{ id: 2, name: "Teh", price: 10000 }, { id: 3, name: "Susu", price: 18000 }]
Output: [{ id: 1, name: "Kopi", price: 15000 }, { id: 2, name: "Teh", price: 10000 }, 
{ id: 3, name: "Susu", price: 18000 }]

sudecode :
START
  INPUT arr1, arr2
  SET gabungan TO [...arr1, ...arr2]   // Gabungkan semua elemen kedua array
  SET hasil TO array kosong []
  SET idTersimpan TO array kosong []   // Penanda id yang sudah masuk ke hasil

  FOR i FROM 0 TO (panjang gabungan - 1) DO
    SET produk TO gabungan[i]

    IF produk.id TIDAK ADA DI dalam idTersimpan THEN
      MASUKKAN produk ke dalam hasil
      MASUKKAN produk.id ke dalam idTersimpan
    END IF
  END FOR

  OUTPUT hasil
END
*/

function mergeProducts(arr1, arr2) {
  const gabungan = [...arr1, ...arr2];
  const hasil = [];
  const idTersimpan = [];

  for (let i = 0; i < gabungan.length; i++) {
    const produk = gabungan[i];

    if (!idTersimpan.includes(produk.id)) {
      hasil.push(produk);
      idTersimpan.push(produk.id);
    }
  }

  return hasil;
}

const arr1 = [
  { id: 1, name: "Kopi", price: 15000 },
  { id: 2, name: "Teh", price: 10000 },
];
const arr2 = [
  { id: 2, name: "Teh", price: 10000 },
  { id: 3, name: "Susu", price: 18000 },
];

console.log(mergeProducts(arr1, arr2));
// Output: [ { id: 1, name: 'Kopi', price: 15000 }, 
// { id: 2, name: 'Teh', price: 10000 }, 
// { id: 3, name: 'Susu', price: 18000 } ]

/*
Buat fungsi swapKeyValue(arr) yang menerima input berupa array berisi object, 
lalu menukar setiap property (key) menjadi value dan value menjadi property (key).   
Input: [{ name: "David", age: 20 }]
Output: [{ David: "name", 20: "age" }]


sudecode :
START
  INPUT arr (array berisi object)
  SET hasil TO array kosong []

  FOR i FROM 0 TO (panjang arr - 1) DO
    SET objLama TO arr[i]
    SET objBaru TO object kosong {}

    FOR setiap key IN objLama DO
      SET nilai TO objLama[key]
      objBaru[nilai] = key        // Jadikan nilai lama sebagai key baru
    END FOR

    MASUKKAN objBaru ke dalam hasil
  END FOR

  OUTPUT hasil
END
*/

function swapKeyValue(arr) {
  const hasil = [];

  for (let i = 0; i < arr.length; i++) {
    const objLama = arr[i];
    const objBaru = {};

    for (let key in objLama) {
      const nilai = objLama[key];
      objBaru[nilai] = key;
    }

    hasil.push(objBaru);
  }

  return hasil;
}

console.log(swapKeyValue([{ name: "David", age: 20 }]));
// Output: [ { '20': 'age', David: 'name' } ]

//=================================================================================================================================
//level 6
/*
Diberikan array prices di mana prices[i] adalah harga saham pada hari ke-i. 
Tentukan keuntungan maksimal yang bisa didapat dari satu kali beli 
dan satu kali jual di hari setelahnya (beli wajib sebelum jual). 
Jika tidak ada keuntungan yang bisa didapat, kembalikan 0.   
Input: prices = [7, 1, 5, 3, 6, 4] -> 
Output: 5 (Beli di hari ke-2 seharga 1, 
jual di hari ke-5 seharga 6, profit 6 - 1 = 5)

sudecode :
START
  INPUT prices (array berisi harga harian)
  SET hargaTerendah TO prices[0]
  SET maxProfit TO 0

  FOR i FROM 1 TO (panjang prices - 1) DO
    SET hargaHariIni TO prices[i]

    IF hargaHariIni < hargaTerendah THEN
      hargaTerendah = hargaHariIni
    ELSE
      SET potensiProfit TO hargaHariIni - hargaTerendah
      IF potensiProfit > maxProfit THEN
        maxProfit = potensiProfit
      END IF
    END IF
  END FOR

  OUTPUT maxProfit
END
*/

function maxProfit(prices) {
  let hargaTerendah = prices[0];
  let maxProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    const hargaHariIni = prices[i];

    if (hargaHariIni < hargaTerendah) {
      hargaTerendah = hargaHariIni;
    } else {
      const potensiProfit = hargaHariIni - hargaTerendah;
      if (potensiProfit > maxProfit) {
        maxProfit = potensiProfit;
      }
    }
  }

  return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log(maxProfit([7, 6, 4, 3, 1]));    // 0

