// let person = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     address:{
//         city: "Bangalore"
//     }
// };

// let arr2 = {...person};
// console.log(arr2);

//------------------------------------------

// let person2 = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     address:{
//         city: "Bangalore"
//     }
// };

// let arr2 = {...person2};
// person2.address.city = "Hyderbad";
// console.log(arr2);
// console.log(person2);

//-------------------------------------------------

let person2 = {
    name: "John",
    age: 30,
    city: "New York",
    address:{
        city: "Bangalore"
    }
};

let arr2 = {...person2};
let {address:{city}} = arr2;
arr2.address.city = "Hyderabad";
console.log(arr2);
console.log(person2);