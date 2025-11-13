// let person = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     address:{
//         city: "Bangalore"
//     }
// };

// console.log(person);

// let person2 = JSON.stringify(person);

// console.log(person2);

//-----------------------------------------------------

let person = {
    name: "John",
    age: 30,
    city: "New York",
    address:{
        city: "Bangalore"
    }
};

console.log(person);

let person2 = JSON.stringify(person);

console.log(person2);

let person3 = JSON.parse(person2);

person3.address.city = "Hyderbad";

console.log(person3);

console.log(person);