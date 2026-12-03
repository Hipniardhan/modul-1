// CONDITIONAL - STATEMENTS : Untuk memberikan keputusan

//if
const age = 20;
if (age >= 17) console.log("you can drive!"); //penulisan jika yang ingin ditampilkan hanya satu baris
if (age >= 17) {
  console.log("you can drive!"); //penulisan yang ditampilkan lebih dari 1 baris
  console.log(">>>>>.");
}

//else if
/* 
    syntax :

    if(condition){
        block of code
    }else{
        block of code 
    }

*/

const totalPrice = 100000;
const customerPayment = 20000;

if (customerPayment > totalPrice) {
  console.log("payment success");
} else {
  console.log("payment failde");
}


//nested if : digunakan ketika membutuhkan kondisi yang lebih dari 2, dan nilai berubah
/*
    syntax :

    if (condition){
        block of code
    }else if (condition){ 
        block of code 
    }else if (condition){
        block of code 
    }....{
    
    }else{
        block of code
    }
*/

const examscore = 90;

if (examscore >= 90) {
  console.log("grade : a");
} else if (examscore > 80) {
  console.log("grade ; b");
} else if (examscore >= 70) {
  console.log("grade : c");
} else {
  console.log("grade : d");
}

//switch case : kondisi ketika nilai dari kondisi tersebut fix atau tidak berubah

const grade = "a";

switch (grade) {
  case "a":
    console.log("excellent");
    break; //dalam js harus diberi "break" untuk kondisi case ini, dikarenakan switch yang tertera membutuhkan banyak kondisi
  case "b":
    console.log("good");
    break;
  case "c":
    console.log("average");
    break;
  default:
    console.log("lowest");
}
