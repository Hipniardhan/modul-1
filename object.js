//OBJECT
const user = {
  username: "hipni",
  email: "hipni@yahoo.com",
  password: "qwertyu",
};

const user1 = {
  //untuk menambahkan data harus dibuat var baru
  //...
  //...
  //...
};

const profile = new Object();
profile.fullName = "hipni";
profile.age = "24";
profile.hobi = "physic";

console.log(user);
console.log(profile);

const student = {
  //ketika function masuk ke dalam object, maka menjadi method
  greeting() {
    console.log("helo stud");
  },
};

student.greeting(); //untuk memanggil function sendiri seperti ini

const userProfile = {
  firstName: "hifni",
  lastname: "asykari",
  password: "qwertyui",
  "full-address": "...",
};

console.log(userProfile.firstName);
console.log(userProfile.lastname);
console.log(userProfile["password"]);
console.log(userProfile["full-address"]);

//MUTABLE vs IMMUTABLE

//MUTABLE
let fullName = "hifni"; //string mempunyai index penomoran
fullName[0] = "S"; //Tidak merubah fullname
fullName = "Gifni"; //ketika ingin mengupdate harus re-create
console.log(fullName);

//IMMUTABLE
const fruit = ["anggur"];
fruit.push("nanas");
console.log(fruit);

const vegetables = ["brokoli", "sawi"];
const newVegetables = vegetables;
newVegetables.push("kangkung"); //dapat menambahkan nilai baru
console.log(newVegetables);
console.log(vegetables);

//untuk menghindari crash data, kita membutuhkan spread operator

//SPREAD OPERATOR (untuk menghindari reference data/type)
{
  const vegetables = ["brokoli", "sawi"];
  const newVegetables = [...vegetables]; //ini yang disebut spread operator
  newVegetables.push("wortel");
  console.log(vegetables);
  console.log(newVegetables); //kedua hasil dari console.log berbeda karna kita menggunakan spread operator

  //contoh lain
  const user = {
    username: "defryan",
  };

  const newUser = { ...user };
  newUser.password = "qwerty";
  console.log(user);
  console.log(newUser);
}

//DESTRUCTURING ASSIGNMENT
const foods = ["ayam goreng", "bakso", "mie ayam"];
const [foods1, foods2, foods3] = foods;
console.log(foods1);
console.log(foods2);
console.log(foods3);
console.log(foods);

//contoh lain :

{
  const studentPwd = {
    fullName: "immanuel",
    address: "bintaro",
    age: 24,
  };

  const { age, address, fullName } = studentPwd;
  console.log(fullName);
  console.log(address);
  console.log(age);
}
