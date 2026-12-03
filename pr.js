/*
    Buat program untuk menghitung biaya parkir kendaraan dengan ketentuan :
    1. Apabila lama parkir > 5 jam dan memiliki kartu langganan -> tarif Rp 10.000
    2. Apabila lama parkir > 5 jam dan tidak memiliki kartu langganan -> tarif Rp 15.000
    3. Apabila lama parkir <= 5 jam (langganan/non-langganan) -> tarif Rp 5.000

    ex :
        const hours = 7
        const isSubscriber = false

        output :
            lama parkir : 7 jam
            tarif       : 15.000
*/
const hours = 7;
const isSubscriber = true;

if (hours > 5 && isSubscriber) {
  totalPayment = 10000;
} else if (hours > 5 && !isSubscriber) {
  totalPayment = 15000;
} else {
  totalPayment = 5000;
}

const formattedTariff = totalPayment;

console.log(`lama parkir : ${hours} jam`);
console.log(`tarif       : ${formattedTariff}`);


console.log('==================')
/*
    Buat program untuk menghitung biaya laundry kiloan dengan ketentuan :
    1. Apabila berat cucian > 5 kg dan memiliki kartu member -> tarif Rp 6.000 / kg (total = berat * 6000)
    2. Apabila berat cucian > 5 kg dan tidak memiliki kartu member -> tarif Rp 8.000 / kg (total = berat * 8000)
    3. Apabila berat cucian <= 5 kg (member/non-member) -> tarif flat Rp 45.000

    ex :
        const weight = 7
        const isMember = false

        output :
            berat cucian : 7 kg
            total biaya  : 56000
*/

const weight = 30
const isMember = true

if ( weight > 5 && isMember ){
    totalPayment = 6000
}else if ( weight > 5 && !isMember){
    totalPayment = 8000
}else {
    totalPayment = 45000
}

console.log(`berat cucian : ${weight}`)
console.log(`total biaya : ${totalPayment}`)

console.log('================')


/*
    Buat program untuk menghitung harga tiket masuk wahana dengan ketentuan :
    1. Apabila jumlah orang > 5 dan hari akhir pekan (weekend) -> harga Rp 30.000 / orang
    2. Apabila jumlah orang > 5 dan bukan hari akhir pekan -> harga Rp 20.000 / orang
    3. Apabila jumlah orang <= 5 (weekend/bukan weekend) -> harga Rp 25.000 / orang

    ex :
        const people = 7
        const isWeekend = true

        output :
            jumlah orang : 7 orang
            total harga  : 210000
*/

const people = 25;
const isWeekend = true;

if ( people > 20 && isWeekend ){
    totalPayment = 30000
} else if ( people > 20 && !isWeekend ){
    totalPayment = 20000
} else {
    totalPayment = 25000
}

console.log(`jumlah orang : ${people}`)
console.log(`total harga : ${totalPayment} / orang`)

console.log('==============')
