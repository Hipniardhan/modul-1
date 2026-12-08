//disebuah supermarket terdapat banyak product dnegan berbagai categoy, seperti foodBaverage, electronic, dan fashion
/*
1. sebutkan property apa saja yang terdapat di tiap2 category. contoh :
foodBaverage :
- name
- price
- discount
- expiryDate
- weight

2. buatkan class untuk tiap2 category. contoh :
class foodBaverage {
    name =''
    price = 0
}
*/

/* 
category fashion mempunyai properti :
- nama
- harga
- ukuran
*/

class fashion {
  nama = "";
  harga = 0;
  ukuran = "";
  diskon = "";

  constructor(nama, harga, ukuran, diskon) {
    this.nama = nama;
    this.harga = harga;
    this.ukuran = ukuran;
    this.diskon = diskon;
  }
}

const fashion1 = new fashion("eiger", "750000", "L", "30%");
console.log(fashion1);

class foodBaverage {
  nama = "";
  harga = 0;
  rasa = "";
  diskon = 0;

  constructor(nama, harga, rasa, diskon) {
    this.nama = nama;
    this.harga = harga;
    this.rasa = rasa;
    this.diskon = diskon;
  }
}

const foodBaverage1 = new foodBaverage("udon xilau", "25000", "asin", "10%");
console.log(foodBaverage1);

class electronic {
  nama = "";
  harga = 0;
  brand = "";
  diskon = 0;

  constructor(nama, harga, brand, diskon) {
    this.nama = nama;
    this.harga = harga;
    this.brand = brand;
    this.diskon = diskon;
  }
}

const electronic1 = new electronic('iphone', '11000000', 'apple' ,'10%');
console.log(electronic1);


/* 
 ketika menemukan parameter yang sama di ketiga class,
 maka ada tools yang bernama in heritage dan menggunakan
 extend, maka contoh code seperti ini :
*/

class product{
    constructor(nama, harga, diskon, category){ //parameter yang sama yang dibutuhkan di class berikutnya akan dipanggil menggunakan extends
        this.nama = nama
        this.harga = harga
        this.diskon = diskon
        this.category = category
    }

}

class car extends product {
    constructor (nama, harga, diskon, category){
        super (nama, harga, diskon, category)
    }
}

const car1 = new car ('10000', 'lamborgini', '10%', 'itali')
console.log(car1)