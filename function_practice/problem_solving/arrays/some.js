
// some() topic here

// let arr = [10,20,40,70];
// let newArr = arr.some(function(val){
//     if(val>20) return true;
// })

// console.log(newArr); // output: true // some() -> returns boolean values (true/false), same like find() and also every() too

// let arr = [10,20,40,70];
// let newArr = arr.some(function(val){
//     if(val>10) return true;
//     else return false;
// })

// console.log(newArr); // output: true // some() -> returns boolean values (true/false), same like find() and also every() too


//--------------------------------------------------------------------------------------------------------------------------------------

// every() topic here -> same as some() and find() here also sends boolean values(true/false) but it checks every value should be
// true/false or else it will return false if it doesn't met the if condition

let arr = [10,20,40,70];
let newArr = arr.every(function(val){
    if(val>5) return true;
    else return false;
})

console.log(newArr); // output: true, because on every() it sees everything is metting the condition or not if it mets true or else false


// now val>10 to check every() returns true/false

// let arr = [10,20,40,70];
// let newArr = arr.every(function(val){
//     if(val>10) return true;
//     else return false;
// })

// console.log(newArr); // output: false









