//PRIMITIVE DATA TYPES
// - String
// - Number
// - Boolean
// - Undifined & Null

// STRING : Tipe data yang nilainya diapit dengan '...' / "..." / `...`
let campusName = "Purwadhika";
console.log(typeof campusName);
let randomString = "12345";
console.log(randomString);

//NUMBER
let score = 100;
let discount = 20.5;
console.log(typeof score);
console.log(typeof discount);

//BOOLEAN : type yang berisikan 2 nilai, yaitu 'true' dan 'false'
const isGraduated = true;
const isPassed = false;

//UNDIFINED & NULL
let startNumber;
let endNumber = null;

console.log(startNumber);
startNumber = 1000;

//STRING LITERALS
let fullName = "Hipni";
let address = "BSD";
let age = 24;

console.log(
  "Halo nama saya " +
    fullName +
    ". Rumah saya di " +
    address +
    ", umur saya " +
    age,
);

//TEMPLATE LITERALS
console.log(
  `Halo nama saya ${fullName}. Rumah saya di ${address}, umur saya ${age}`,
);
