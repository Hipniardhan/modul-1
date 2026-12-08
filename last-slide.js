//no 1
const mixArray = [1, [], undefined, {}, "string", {}, []];
let hasil = 0;
for (let i = 0; i < mixArray.length; i++) {
  if (typeof mixArray[i] === "number") {
    hasil += mixArray[i];
  } else if (typeof mixArray[i] === "string") {
    console.log(mixArray[i]);
  } else {
    console.log("undefined");
  }
}
console.log(hasil);


// no 2