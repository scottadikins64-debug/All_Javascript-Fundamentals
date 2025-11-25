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
