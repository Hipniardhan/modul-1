/*
    Buat program untuk menghitung total belanja customer dengan ketentuan :
    1. Apabila total belanja >= 200000 dan memiliki member -> akan mendapatkan diskon 5%
    2. Apabila total belanja >= 200000 dan tidak memiliki member -> akan mendapatkan diskon 3%
    3. Apabila total belanja < 300000 (member/nonmember) -> tidak mendapatkan diskon

    ex :
        const totalPrice = 210000
        const isMember = true 

        output :
            total belanja : 210000
            diskon        : 5%
            potongan      : 10.500
            total bayar   : 199.500
*/

const totalPrice = 210000;
const isMember = true;
const minPurchase = 200000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (totalPrice >= minPurchase && isMember === true) {
  discount = 0.5;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else if (totalPrice >= minPurchase && isMember === false) {
  discount = 0.3;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
} else {
  discount = 0;
  deduction = totalPrice * discount;
  totalPayment = totalPrice - deduction;
}

console.log(`
    total belanja: ${totalPrice}
    diskon: ${discount}%
    potongan: ${deduction}
    total bayar: ${totalPayment}
`);
