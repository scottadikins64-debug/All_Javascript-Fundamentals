// Can a object key be a number or boolean? Try this

// const obj={
//     true: "yes",
//     42: "answer",
// };
// console.log(obj[42]);
// console.log(obj[true]);

//-----------------------------------------

// Access teh value of "first-name" from this object:

// const user={
//     "first_name": "Jacob",
// };

// console.log(user["first_name"]);

//Short:

// user["first-name"] needs quotes because the property name 
// first-name is not a valid JavaScript identifier (it contains a hyphen). 
// In bracket notation the thing inside [...] is an expression — "first-name" is a 
// string literal, while first-name (without quotes) would be parsed as first minus name (two identifiers with the - operator).


// Given a dynamic key let key = "age", how will you access user[key]?

// let key = "age";

// const user2={
//     key: "abcd"
// }

// console.log(user2[key]);

let obj = {
    name : "name",
    // name : 26,
    food : "meals"
}

// let aa = 'name';
console.log(obj[name]);