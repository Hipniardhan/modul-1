// CLASS : Template untuk membuat object

class User {
  username = "";
  email = "";
  address = "";

  constructor(username, email) {
    this.username = username;
    this.email = email;
  }

  addAddress(newAddress) {
    this.address = newAddress;
  }

  greeting() {
    console.log("hello user");
  }
}

const user1 = new User("defryan", "defryan@gmail.com");
const user2 = new User("hipni", "hipni@gmail.com");
console.log(user1);
console.log(user2);
user1.addAddress("bogor");
user1.greeting()


//ENCAPSULATION
class bankAccount {
    fullName =''
    #balance = 0

    constructor(fullName, initBalance){
        this.fullName = fullName
        this.#balance = initBalance
        Object.freeze(this)
    }

    set updateBalance (newBalance){
        if(newBalance <= 0) return

        this.#balance += newBalance
    }

    get readBalance(){
        return this.#balance
    }
}

const user01 = new bankAccount ('hipni', 1000000)
//user01.balance = -999 ( hal ini tidak bisa dilakukan ketika sudah dilakukan encaptulation)
user01.updateBalance = 500000
console.log(user01.readBalance)
console.log(user01)
