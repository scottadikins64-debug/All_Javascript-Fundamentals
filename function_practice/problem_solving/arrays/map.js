// let arr = [1,2,3,4,5];
// let newArr = arr.map(function(val){
//     return val*2;
// })
// console.log(newArr);
// console.log(arr);

//--------------------------------

// let arr = [1,2,3,4,5,6,7,8];
// let newArr = arr.filter(function(val){
//     if(val>4){
//         return val;
//     }
// })

// console.log(newArr);

// let str = "Hello World";
// let arr = str.split("l").length; // splits by "l" and subtract 1
// console.log(arr); // Output: 3

//-------------------------------------------

let arr = ["tapash", "raj", "sita", "anita"];
let newArr = arr.map(function(val){
    let character = val.charAt(0).toUpperCase(); // first charAt(0) first element first index t .toUpperCase = T , than slice(1)--> start from 1 position index
                                                 // and print remaining apash 
    let other_Character = val.slice(1);         
    let total = character + other_Character;    // so, T + apash = Tapash first value it won't return why map() = squence of numbers till when it's not finished 
                                                // it won't return the array
    return total;
})

console.log(newArr);  // slice is always slice(start,end) remember that

