let person = {
    name: "John",
    age: 30,
    city: "New York",
    address:{
        city: "Bangalore"
    }
};

console.log(person.address.city); // output: Bangalore

//------------------------------------------------------------

// But what if address now change to addresses there will be an error

// let person2 = {
//     name: "John",
//     age: 30,
//     city: "New York",
//     addresses:{
//         city: "Bangalore"
//     }
// };

// console.log(person.addresses.city); // output: Cannot read properties of undefined error is coming why because address property doesn't exist 
//                                     // that's why not the city but the addresses...

//--------------------------------------------------------------------------------------------------

// So, to resolve that we use Optional Chaining solution 


let person3 = {
    name: "John",
    age: 30,
    city: "New York",
    addresses:{
        city: "Bangalore"
    }
};

console.log(person3?.address?.city); // Now, no error but output was undefined

