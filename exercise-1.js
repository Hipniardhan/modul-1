//nomor 1
//rumus persegi panjang panjang*lebar

let length = 5;
let width = 3;

const total = length * width;

console.log(total);

//nomor 2 mencari kelling persegi panjang
//rumus keliling persegi panjang = 2x(pxl)

let lengthPerimeter = 5;
let widthPerimeter = 3;

const totalPerimeter = 2 * (lengthPerimeter + widthPerimeter);

console.log(totalPerimeter);

//nomor 3
//soal lingkaran
// dik = jari-jari / radius / r = 5
// dit = mencari diameter, mencari keliling , mencari luar / area
//rumus diameter = 2xr
//rumus keliling = 2 x phi x r
//rumus luas = phi x r2

let r = 5;
let phi = 22 / 7;

const diameter = 2 * r;
const circumference = 2 * (phi * r);
const area = phi * r ** 2;

console.log(diameter, circumference, area);

//nomor 4
//mencari sudut ke-3 dari segitiga
//rumus sudut = 180° - (A+B)
//derajat di konvert kedalam radiant . rumus radiant = derajat x phi / 180
//dik : A = 80
//      B = 65

let derajat = 180;
let A = 80;
let B = 65;

const sudut = derajat - (A + B);

console.log(sudut);

//nomor 5
//mengubah hari ke tahun, dan bulan ke hari
/*
Dik : 1 tahun = 365 hari
      1 bulan = 30 hari
*/

/*
Rumus =
    Tahun = N / 365
    Misal mencari hari setelah dikurangi tahun = N-(Years * 365)
    BUlan = (sisa hari / 30)
    Hari  = Sisa Hari - (Bulan * 30)
*/

let jumlahHariPertahun = 365;
let jumlahHariPerbulan = 30;
let N = 900;

const rumusTahun = Math.floor(N / 365); //hasilnya 2
const sisaHari = N - rumusTahun * jumlahHariPertahun; //hasilnya 170
const sisaBulan = Math.floor(sisaHari / 30); //hasilnya 5
const totalHari = sisaHari - sisaBulan * 30; //hasilnya 20

// console.log(rumusTahun);
// console.log(sisaHari);
// console.log(sisaBulan);
// console.log(totalHari);

console.log(rumusTahun + " tahun", sisaBulan + " bulan", totalHari + " hari");

//soal 5
//mencari selisih antara dua tanggal
/*
 Dik : 
    date 1 = 20-01-2022
    date 2 = 22-01-2022

    1 detik mempunyai 1000 ms
    1 menit mempunyai 60 detik
    1 jam mempunyai 60 menit
    1 hari mempunyai 24 jam
    maka rumus miliDetikperhari, yaitu :
    miliDetikPerhari = 1000 ms * 60 detik * 60 menit * 24 jam
*/

/*
 Rumus :
    SelisihMilidetik = date2 - date1
    SelisihHari      = selisihMilidetik / miliDetikPerhari
*/

const tanggal1 = new Date("2026-12-02");
const tanggal2 = new Date("2029-12-02");

const selisihMilidetik = Math.abs(tanggal2 - tanggal1);
const selisihHari = Math.abs(selisihMilidetik / (1000 * 60 * 60 * 24));

console.log(selisihHari);

//SELESAI
