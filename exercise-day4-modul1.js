let teks = "";

for (let i = 1; i <= 3; i++) {
  teks += "* ";
}

console.log(teks);

//Create a function that can create a triangle pattern 
// according to the height we provide like the following
function segitigaAngka(tinggi) {
  let angka = 1;
  for (let baris = 1; baris <= tinggi; baris++) {
    let teks = "";
    for (let i = 1; i <= baris; i++) {
      teks += String(angka).padStart(2, "0") + " ";
      angka++;
    }
    console.log(teks);
  }
}

segitigaAngka(4);