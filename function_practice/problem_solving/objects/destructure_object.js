// Destructure the key "first-name" as a variable called firstName.

const user = {
    "first-name" : "Harsh",
};

let firstName = ["first-name"];

console.log(firstName);
console.log(user);

//-----------------------------------------------

const user2 = {
    "first-name" : "Harry",
};

let {"first-name": firstName2} = user2; // let { "key-in-object": newVariableName } = object;
// taking out this "first-name" property : and storing it in a new variable firstName2. The object itself remains unchanged.
// will act now as a property of user

//-------------------------------------------------------------------------------------------------

// “We are taking the value of the "first-name" property from user and storing it in a new variable firstName2. The object itself remains unchanged.”

//-------------------------------------------------------------------------------------------------

console.log(firstName2);
console.log(user2);

// how it works

// let { "key-in-object": newVariableName } = object;

// "key-in-object" → refers to the property in the object.

// newVariableName → the variable you create to hold that property's value.
