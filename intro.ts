//VARIABLE
let fullname:string = 'hipni'
let isGraduated:Boolean = true
const score:number = 100

//function
function greeting(user: string, address: string) : void{
    console.log(user, address)
}

function hello(): number[]{
    return [11,1,11111]
}

//interface dan type
//interface
interface user {
    name : string
    address : string
    isMain : boolean
    username?: string //opsional
}

const user: user = {
    name:'',
    address:'',
    isMain: false
}

user.username = ''

//types
type Student = {
    fullName:''
    isGraduate: boolean
}

const student: Student = {
    fullName:'',
    isGraduate: false
}