// let arr = [{
//     first: "tapash",
//     greet: function(){
//         console.log("hello "+ this.first);
//     }
// }]

// console.log(arr[0].greet()); object related problem

//----------------------------------------------

// Now, find() related question

//  Question 1 (Easy):
// You have an array of numbers: [5, 12, 8, 130, 44]. Find the first number in the array that is greater than 10.

// let arr = [5, 12, 8, 130, 44];
// let newArr = arr.find(function(val){
//     if(val>10) return true;
// })
// console.log(newArr);

//----------------------------------

let arr = [5, 12, 8, 130, 44];
let newArr = arr.filter(function(val){
    if(val>10) return val;
})

console.log(newArr);  // map() always returns the same length of the current array remember that every time

//-------------------------------------------------------------------------------------------------------------------

// Question 2 (Medium):

// You have an array of objects representing people:

// Find the first person whose age is less than 25.


// function age(obj){
//     let newArr = obj.find(function(val){
//         if(val.age<25) return true;
//     })
//     return newArr;
// }

// console.log(age(arr = [
//     { name: "Alice", age: 25 },
//     { name: "Bob", age: 30 },
//     { name: "Charlie", age: 20 }
//     ]));

// filter() will return a new array the updated one it doesn't give value as the length of an actual array
// find() return only one value if it meets the condition