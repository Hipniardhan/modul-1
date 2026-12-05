// hitungGanjil([3, 8, 5, 10, 7]);

function hitungGanjil(angka) {
  let hasil = 0;
  for (let i = 0; i < angka.length; i++) {
    if (angka[i] % 2 === 1) {
      hasil = hasil + 1;
    }
  }
  return hasil + angka;
}

console.log(hitungGanjil([7, 2, 4, 6, 11]));

console.log("===========================");

// Buat fungsi hitungHargaDiskon(harga, diskon = 10)

function hitungHargaDiskon(harga, diskon = 10) {
  const potongan = harga * (diskon / 100);
  const hargaAkhir = harga - potongan;
  return hargaAkhir;
}

console.log(hitungHargaDiskon(100000)); // 90000  (pakai diskon default 10%)
console.log(hitungHargaDiskon(100000, 25)); // 75000  (diskon 25%)
console.log(hitungHargaDiskon(50000, 0)); // 50000  (tanpa diskon)

console.log("-=========================-");

//Buat fungsi hitungTotalBelanja(harga, jumlah, pajak = 11)

function hitungTotalBelanja(harga, jumlah, pajak = 14) {
  const ppn = harga * jumlah * (pajak / 100);
  const totalAkhir = harga * jumlah + ppn;
  return totalAkhir;
}

console.log(hitungTotalBelanja(5000, 5, 20));

console.log("==========================");

/* 
    Buat fungsi hitungCicilan(hargaBarang, dp = 20, bulan = 12)

    Penjelasan:
    hargaBarang → harga barang
    dp → uang muka dalam persen, default 20
    bulan → lama cicilan, default 12 bulan
    Fungsi harus mengembalikan besar cicilan per bulan
*/

function hitungCicilan(hargaBarang, dp = 20, bulan =12) {
    const uangMuka = hargaBarang * ( dp / 100)
    const sisaCicilan = hargaBarang - uangMuka
    const tagihanBulanan = sisaCicilan / bulan

    return tagihanBulanan
}

console.log( hitungCicilan (3000000))

console.log("==========================");

/* 

Buat fungsi hitungGajiBersih(gajiPokok, tunjangan = 500000, potongan = 5)

Penjelasan:

gajiPokok → gaji pokok per bulan
tunjangan → tunjangan dalam rupiah, default 500.000
potongan → potongan dalam persen, default 5
Potongan dihitung dari gaji kotor (gaji pokok + tunjangan), bukan dari gaji pokok saja
Fungsi harus mengembalikan gaji bersih

Contoh: gaji pokok 5.000.000, tunjangan default, potongan default

Gaji kotor: 5.000.000 + 500.000 = 5.500.000
Potongan: 5.500.000 × 5% = 275.000
Gaji bersih: 5.500.000 − 275.000 = 5.225.000

*/

function hitungGajiBersih(gajiPokok, tunjangan = 500000, potongan = 5) {
    const gajiKotor = gajiPokok + tunjangan
    const potonganGaji = gajiKotor * ( potongan / 100)
    const gajiBersih = gajiKotor - potonganGaji

    return gajiBersih
}

console.log( hitungGajiBersih (6000000))
console.log( hitungGajiBersih (6000000, 100000, 2))

console.log("==========================");

//Kamu beli 4 kaos, harganya 75.000 per kaos. 
// Kaosnya dapat diskon 10%. Setelah itu ada ongkir 20.000. 
// Berapa total yang harus kamu bayar?

function hargaAkhiKaos (harga, jumlahKaos , diskon = 10, ongkir = 20000){
    const totalKaos = harga * jumlahKaos 
    const potonganKaos = totalKaos * (diskon / 100) 
    const setelahDiskon = totalKaos - potonganKaos
    const totalBayar = setelahDiskon + ongkir

    return totalBayar
}

console.log( hargaAkhiKaos (75000, 4, 10, 20000))
console.log("==========================");


//Kamu nonton bioskop. Beli 3 tiket @ 50.000. Karena kamu member, 
// tiket dapat diskon 20%. Lalu kamu beli popcorn 40.000 (popcorn tidak didiskon). 
// Berapa total yang dibayar?

function bayarBioskop ( hargaTiket, jumlahTiket, diskon = 20, popcorn = 40000) {
    const totalTiket = hargaTiket * jumlahTiket
    const diskonTiket = totalTiket * ( diskon / 100 )
    const bayarTiket = totalTiket - diskonTiket + popcorn 

    return bayarTiket
}

console.log( bayarBioskop (35000, 2))

