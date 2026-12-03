/*
    Buat program untuk menghitung biaya kirim paket dengan ketentuan :
    1. Apabila jarak kirim > 15 km dan layanan express (isExpress === true) -> ongkir Rp 12.000 / km (total = distance * 12000)
    2. Apabila jarak kirim > 15 km dan bukan express (isExpress === false) -> ongkir Rp 9.000 / km (total = distance * 9000)
    3. Apabila jarak kirim <= 15 km (express/reguler) -> ongkir flat Rp 20.000

    ex :
        const distance = 7
        const isExpress = true

        output :
            jarak kirim : 7 km
            ongkir      : 84000
*/

const distance = 5;
const isExpress = true;

if (distance > 15 && isExpress) {
  totalPayment = 12000;
} else if (distance > 15 && !isExpress) {
  totalPayment = 9000;
} else {
  totalPayment = 20000;
}

console.log(`jarak kirim : ${distance} / km`);
console.log(`ongkir : ${totalPayment} / kg`);

console.log("=======================");
/*
    Buat program untuk menghitung biaya sewa studio musik dengan ketentuan :
    1. Apabila durasi sewa > 5 jam dan member VIP (isVIP === true) -> tarif Rp 40.000 / jam (total = duration * 40000)
    2. Apabila durasi sewa > 5 jam dan bukan member VIP (isVIP === false) -> tarif Rp 55.000 / jam (total = duration * 55000)
    3. Apabila durasi sewa <= 5 jam (VIP/non-VIP) -> tarif flat Rp 225.000

    ex :
        const duration = 7
        const isVIP = false

        output :
            durasi sewa : 7 jam
            total biaya : 385000
*/

const duration = 4;
const isVIP = false;

if (duration > 4 && isVIP) {
  totalPayment = 40000;
} else if (duration > 4 && !isVIP) {
  totalPayment = 55000;
} else {
  totalPayment = 225000;
}

console.log(`durasi sewa : ${duration} `);
console.log(`total biaya : ${totalPayment} / jam`);
