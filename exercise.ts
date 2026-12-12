/*
Create a function to merge two array of student data and remove duplicate data
● Student data : name & email
● Example :
Array1 → [
{ name: ‘Student 1’, email : ‘student1@mail.com’ },
{ name: ‘Student 2’, email : ‘student2@mail.com’ }
]
Array2 → [
{ name: ‘Student 1’, email : ‘student1@mail.com’ },
{ name: ‘Student 3’, email : ‘student3@mail.com’ }
]
● Result :
ArrayResult → [
{ name: ‘Student 1’, email : ‘student1@mail.com’ },
{ name: ‘Student 2’, email : ‘student2@mail.com’ },
{ name: ‘Student 3’, email : ‘student3@mail.com’ }

sudecode :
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


function mergeArr(arr1: string, arr2: string) {
    const nama:string = ''
    const email:string = ''

    for ( let i:number=0; i <= arr1.length; i++ ){
        const merge:string = nama 

        return merge
    }
   
}

console.log(mergeArr('hipni', 'hipni@gmail.com'));
