// Destructure the key "first-name" as a variable called firstName

const user = {
    "first-name" : "jessica",
};

// by destructuring we do like this

// let {"first-name":firstName} = user;

// console.log(firstName);

//------------------------------------------------

// without destructuring we do like this

let firstName = user["first-name"];

console.log(firstName);


//--------------------------------------------------


const user2 = {
    "first-name2" : "romeo",
};

let {"first-name2":firstName2} = user2;
console.log(firstName2);


//------------------------------------------------------


const course = {javascript: "course",duration: "4-weeks"};
console.log(Object.entries(course));
console.log("---------------------------------------------");
console.log("---------------------------------------------");


console.log("i am using 1 variable for printing which is k as k[0] & k[1]");

console.log(Object.entries(course).map((k)=> k[0] + ": "+ k[1]) );

console.log("---------------------------------------------");

console.log("---------------------------------------------");

//----------------------------------------------------------

Object.entries(course).map(([k,v])=> console.log(k,":",v));
console.log("---------------------------------------------");
Object.entries(course).map((k,v)=> console.log(k,":",v));
console.log("---------------------------------------------");
let newObj = Object.fromEntries(Object.entries(course).map(([k,v])=> {return [k,v]})); // return statement u write on curly braces {} remember that 
console.log(newObj);
