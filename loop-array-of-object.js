//sering-sering latihan dengan variabel seperti ini, karena akan seirng muncul di kasus kedepan

const product = [
    {name : 'indomie', price : '1500'},
    {name : 'pepsodent', price : '19000'}
]

product[0]          // ketika ingin memanggil index atau hanya parameter nama
product[0].name     // ketika hanya ingin mengambil nama dari parameter name
product[0].price

product.push({name:'sempak', price:'10000'})

for (let i  = 0; i  < product.length; i ++) {
    console.log(product[i].name)
    console.log(product[i].price)
    console.log(`${product[i].name}: Rp${product[i].price}`);   
}

for (let products of product){
    console.log(products.name)
    console.log(products.price)
}

product.forEach((products) => {
    console.log(products.name)
    console.log(products.price)
});