// VARIABLE : Untuk menyimpan data/informasi
// Syntax: Var NAMAVARIABLE
var programName = "JCWD";
console.log(programName);

//Rules pembuatan variable
//1.Nama variable tidak boleh ambigu
var streetname = "bung karno";

//2. Nama variable bisa ditulis dengan format camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

//student score module01
var studentScoreModul01 = 100;
var StudentScoreModul01 = 1000000;
var student_score_modul01;
console.log(studentScoreModul01);
console.log(StudentScoreModul01);

//3.Nama variable tidak diawali dengan angka atau spesial karakter kecuali _ dan $
var _siswaKelas; //boleh
var $iswaKelas; //boleh

//contoh spesial karakter
// " var !student "
// " var 5tudent "
// " var @student "

//--------------------------------------------------------------------------

//aturan variable            var     x     let     x     const
//duplikat nama variable?      YES           NO             NO
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);

//const dan let tidak dapat menduplikat, sehingga harus diberikan perbedaan dalam penamaan variable
const programName1 = 'JCWD';
const programName2 = 'JCDM';
console.log(programName);

//isi variable bisa diubah?   YES          YES             NO
// contoh : 
// const examMoudle01Score = 100;
//examMoudle01Score = 80;
//console.log(examModule01Score);

//punya aturan scope?         NO           YES            YES
//contoh scope " { } "
 const footballName = 'timnas';
 {
    const footballName = 'malay';
    console.log(footballName);
 }
console.log(footballName);