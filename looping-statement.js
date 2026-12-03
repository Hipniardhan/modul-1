//task. untuk menampilkan kalimat 'hello, jcwd sebanyak request
//daripada menulis 'console.log=(hello jcwd) sebanyak 10, ada fungsi for-loop di dalam js

// FOR LOOP
/*
    syntax :
    for(first codition; condition; exit way){
        block of code
    }
*/

for (let i = 0; i <= 10; i++) {
  console.log("hello jcwd!");
}
//i=0 ; 0<=10 --> true
//i=1 ; 1<=10 --> true
//i=2 ; 2<=10 --> true
//i=3 ; 0<=10 --> true
//.....
//i=10 ; 10<=10 --> true
//i=11 ; 11<=10 --> false  ( karna req yang diminta  hanya 10, maka system menampilan 10 atau sama dengan )

for (let i = 0; i < 3; i++) {
  console.log(i);
}

for (let i = 0; i <= 10; i--) {
  console.log(i); //hasil dari code ini adalah infinity. dikarenakan i tersebut tidak pernah menemukan req yang tertulis dalam code
}

//WHILE LOOP
/* 
    syntax :
    while(condition){
        block of code
    }
*/

let i = 1;
while (i < 5) {
  console.log("hello, jcwd!");
  i++;
}

//DO WHILE
/*
    syntax :
    do{
        block of code/task
    }while(condition)
*/

let init = 0;
do {
  console.log(init);
} while (init <= 5);

{
  let i = 0;
  while (i < 1) {
    console.log(i);
    i++;
  }
}
