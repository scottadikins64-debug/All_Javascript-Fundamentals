// let obj = {
//     name:"haulson",
//     age: 26,
//     email: "test@gmail.com"
// };

// for(let [key,value] of Object.entries(obj)){
//     console.log(value);
// }

//----------------------------------------------------

// let obj = {
//     name:"haulson",
//     $1: 26,
//     email: "test@gmail.com"
// };

// console.log(obj.name);
// console.log(obj["name"]);

// console.log(obj.$1);
// console.log(obj["$1"]);

//----------------------------------------------------

let obj = {
    name:"haulson",
    1: 26,
    email: "test@gmail.com"
};

console.log(obj.name);
console.log(obj["name"]);

console.log(obj[1]);
console.log(obj["1"]);