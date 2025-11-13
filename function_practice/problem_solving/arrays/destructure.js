// let arr = [1,2,3,4,5];
// let [a,b,,c] = arr;
// console.log(a,b,c,arr);

//-----------------------------

// let numbers = [10, 20, 30, 40, 50];

// // Use array destructuring to extract the first, third, and fifth numbers into variables x, y, and z. Then print them.

// let [a,,b,,c] = numbers;

// console.log(a,b,c,numbers);

//------------------------------------------------------------------------------------------------------------------------------

// let person = { name: "Alice", age: 25, city: "Bangalore" };

// // Use object destructuring to extract the name and city properties into variables.

// // Then print them.

// let {name,city} = person;

// console.log({name,city});

//-----------------------------------------------------------------------------------------

// Destructuring (Medium)

// Question:
// let data = { id: 101, user: { name: "Bob", age: 30 }, scores: [80, 90, 100] };

// Use destructuring to extract the name of the user and the second score into separate variables.

// Print them.

// (This tests nested object + nested array destructuring.)

let data = { id: 101, user: { name: "Bob", age: 30 }, scores: [80, 90, 100] };

let {user:{name}, scores:[,secondScore]} = data;

console.log(name,secondScore);

// when we use this [] / {} that means we are accessing the value just looking into a value inside but when we put this = sign 
// than after = we wrote the person or anything which represents objects/array that time it becomes destructuring how? that {user:{name}},
// here we are accessing user property which is name inside name property the value is bob so on person object name:"bob", so this name ,
// when we console.log we don't do {name} , instead we do name only why because we know the bob value is on name so no need of object 
// because when we do object {} like this it will print the entire object/array


