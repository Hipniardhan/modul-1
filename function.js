// FUNCTION : wadah menampung code

//function declaration
function greeting(){
    console.log('hello, world')
}

//function expression
const welcome = function (){
    console.log ('welcome')
}

//function arrow
const printOut =() => {
    console.log('hello!')
}

//untuk pemanggilan function sendiri harus seperti ini
greeting()
welcome()
printOut()


//function w params
function Greeting (Name, program){
    console.log(`hello ${Name}, program ${program}`)
}

//seperti keterangan di atas pemanggilan function adalah seperti ini
Greeting('hifni', 'jcwd')


const printUser = (username, email) => {
    console.log(`hello ${Name}, email ${email}`)
}

//function scope ( function w return )
function printData(){
    const fullName = 'cindy'
    const address = 'bsd'

    return [fullName, address] // ini berlaku jika ingin memanggil semua data. jika tida maka hanya
}

const newFullName = printData()
console.log(newFullName[0])
console.log(newFullName[1])

//destructuring array
const [x,y] = printData()
console.log(x)
console.log(y)