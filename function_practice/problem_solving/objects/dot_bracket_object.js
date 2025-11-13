// Easy:
// Write a for...in loop to print all the keys of the following object:
let person = {
    name: "John",
    age: 30,
    city: "New York"
};

for(let key in person){
    console.log(key,person[key]);
}



//---------------------------------------------------------



// // Medium:
// // Write a for...in loop to print the names of products that cost more than 500 from the following object:
// let products = {
//     laptop: 800,
//     phone: 400,
//     tablet: 600,
//     mouse: 200
// };


//---------------------------------------------------------


// // Hard:
// // Write a for...in loop to separate numeric keys (as strings) and regular string keys into two separate arrays from the following object:
// let mixedKeys = {
//     1: "one",
//     2: "two",
//     name: "Alice",
//     city: "London",
//     5: "five"
// };
