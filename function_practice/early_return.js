
// This is not an early return statement 

//function checkAge(Age){
//     if(age<18){
//         console.log("Too Young");
//     }
//     else{
//         console.log("Allowed");
//     }
// }

//--------------------------

// early return statement is this

function checkAge(Age){
    if(Age<18) return "Too Young";
    else return "Allowed";
}

console.log(checkAge(12));