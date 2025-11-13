let obj = {
    name:"haulson",
    age: 26,
    email: "test@gmail.com"
};

let arr =  Object.entries(obj).map(([key,value])=> `${key} : ${value}`); 
console.log(arr);

//If you want to map over an object’s key–value pairs, you must first turn
//  it into an array using Object.entries():

// Opposite, from array - object we use Object.fromEntries

// let arr = [
//   ["name", "haulson"],
//   ["age", 26],
//   ["email", "test@gmail.com"]
// ];

// let obj = Object.fromEntries(arr);
// console.log(obj);

// output

// {
//   name: "haulson",
//   age: 26,
//   email: "test@gmail.com"
// }

