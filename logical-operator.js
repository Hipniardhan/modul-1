// LOGICAL - OPERATOR 
/* 
    AND (&&)
    - apabila salah 1 kondisi bernilai false, hasil akhir akan false
    - apabila ingin output akhir bernilai true, semua kondisi harus bernilai true

    OR (||)
    - apabila salah 1 kondisi bernilai true, hasil akhir akan true
    - apabila ingin output akhir bernilai false, semua kondisi harus bernilai false

    NOT (!)
    - Negasi / kebalikan
*/

// AND 
console.log( 10 === 10 && 1 === '1'); //true AND false --> false
console.log(String(123) == 123 && 10 === '10' && Number('1')==='1'); //true AND false AND false -> false
console.log(1 === 1 && 2 === 2 && 'abc' === 'abc'); //true AND true AND true -> true

//OR 
console.log('abc' == 'ABC' || 1 === 1); //false OR true -> ture
console.log(parseInt('123abc') === Number('123abc') || 100 == '100'); //false OR true -> true
    //parseInt digunakan untuk mengambil angka pada sebuah string yang dimulai dengan angka, jika tidak menghasilkan output NaN atau undefined
    //number digunakan untuk merubah nilai dari sebuah string, namun jika terdapat huruf akan dinilai false
    const randomStr = '123abc';
    console.log(parseInt(randomStr))  //akan menghasilkan output 123 
    console.log(Number(randomStr)) //menghasilkan output NaN

console.log('abc' === 'ABC' || (1 === 1 && 10 === '10')); // (false OR true )