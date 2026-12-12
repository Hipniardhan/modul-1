//1. Riset tentang function 'fetch'
//2. Gunakan 'Fetch' untuk call ke URL API berikut :https://jsonplaceholder.typicode.com/posts

fetch("https://jsonplaceholder.typicode.com/posts") // 1. Kirim kurir ke alamat URL ini
  .then((response) => response.json()) // 2. Ubah paket mentah menjadi format JSON (data yang bisa dibaca JS)
  .then((data) => {
    console.log(data); // 3. Tampilkan atau pakai datanya!
  })
  .catch((error) => {
    console.log("Gagal ambil data:", error); // 4. Kalau internet putus / URL salah, tangkap error-nya di sini
  });
