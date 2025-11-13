// Write a BMI calculator

// bmi = weight / (height)*2 -> height square that is meter square

// function BMI(weight,height){
//     let value = weight / (height * height);
//     return value;
// }

// console.log(Math.floor(BMI(65,6)));

function BMI(weight,height){
    let value = weight / (height * height);
    return value;
}

console.log(BMI(65,5.7).toFixed(2)); // .toFixed(2) so here after putting 2 only so, after decimal which starts after point .
                                    // so we get 2 decimal values

