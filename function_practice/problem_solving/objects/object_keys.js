let person = {
    name: "John",
    age: 30,
    city: "New York"
};

console.log(Object.keys(person));

// console.log(person["age"]);

//----------------------------------------------

// Object.entries

let arr = Object.entries(person);

console.log(arr);

let arr2 = Object.fromEntries(arr);

console.log(arr2);


