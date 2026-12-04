const fruit = ['anggur', 'jaruk', 'nanas']
for ( let i = 0; i < fruit.length; i++){ //digunakan ketka ingin melooping atau menemukan suatu index dalam array
    console.log(i)
    console.log(fruit[i]) 
}

//for ... of  
const drinks = ['ari es', 'vodka', 'leci']
for (let d of drinks){  //penulisan ini dapat digunakan looping, namun jika ingin melooping sampai akhir
    console.log(d)
}


const numbers = [100,50,10]
//.forEach 
numbers.forEach((item,idx) => {
    console.log(item)
    console.log(idx)
});

//.map
const newNum = numbers.map((item, index) => {
    return item * 2
})
console.log(newNum);

//.filter
const alphabets = ['a','b','c','d','e']
const filteredAlphabets = alphabets.filter((item, index) =>{
    if (item === 'a') return item
})
console.log(filteredAlphabets)