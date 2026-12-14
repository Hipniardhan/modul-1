/*
Write function bmi that calculates body mass index (bmi = weight / height2).
if bmi <= 18.5 return "Underweight"
if bmi <= 25.0 return "Normal"
if bmi <= 30.0 return "Overweight"
if bmi > 30 return "Obese"
*/

function bmi (weight, height){
    const findHeight = height / 100 
    const finalHeight = findHeight * findHeight
    const hasil = weight / finalHeight

    if ( hasil <= 18.5 ){
        return  ("Underweight")
    }else if ( hasil <= 25.0 ){
        return  ('normal')
    }else if ( hasil <= 30.0 ){
        return ('overweight')
    }else{
        return ('obese')
    }

    return hasil
}

console.log(bmi (50, 180))
