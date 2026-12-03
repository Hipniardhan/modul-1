// BREAK : Menghentikan looping
// Continue : melewati 1x looping

//BREAK 
for ( let i=5; i<=10; i++){
    console.log(i); // 5 -> 6 -> 7
    if(i === 7) break;
}

//CONTINUE
for ( let i=5; i<=10; i++){
    if(i === 7 ) continue;
    console.log(i);
}

console.log('---------')
//tugas : pisah masing2 huruf pada tulisan 'Belajar WebDev'

const randomStr = 'Belajar Webdev'
for ( let i=0; i<=13;i++){
    console.log(randomStr[i])
}


console.log('=======')

//challange 2
//const randomSrt = Belajar
//const findCharacter = a

//output = 3

const randomName = 'Belajar jaranan jepang pakis'
const findCharacter = 'j'

for ( let i=0; i< randomName.length; i++){
    if (randomName[i] === findCharacter){ //jika dalam findChar menemukan apa yang direq maka, hal tersebut terpenuhi, dan dapat dilakukan console.log
        console.log(i)
        break // jika break tidak ditulis maka yang akan di lakukan oleh console adlah menemukan apa yang di request
    }
}