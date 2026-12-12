// CALLBACK
//Indirect callback
function sum(num1, num2, cb) {
  return cb(num1 + num2);
}

function output(result) {  //contoh direct
  return result;
}

console.log(sum(3, 5, output));

//direct callback
function sum(num1, num2, cb) {
  return cb(num1 + num2);
}

console.log(
  sum(3, 5, function (result) { //contoh indirect
    return result;
  }),
);


//perbedaan dari direct dan indirect adalah penulisan function untuk memanggil callback tsb