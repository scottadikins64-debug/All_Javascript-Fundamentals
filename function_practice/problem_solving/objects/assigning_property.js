
// Use a variable to dynamically assign a property

const key = "role";
let obj = {
    name: "Gun",
    [key]: "admin"
};

console.log(obj); // Output: { name: 'Gun', role: 'admin' }

//-------------------------------------------------------------

const key2 = "role";
let obj2 = {
    name: "Gautlet",
    ["key2"]: "administrator"
};

console.log(obj2); // Output: { name: 'Gautlet', key2: 'administrator' }

// Even ["key2"] this quote what we have given this also works because []
// When we give that bracket sees an expression so when u use [] there should be an expression
// like "",arrays,strings,numbers but not object

//---------------------------------------------------------------

const obj3 = {};
const keyObj = { a: 1 };

// Convert object to string
obj3[JSON.stringify(keyObj)] = "values"; // [JSON.stringify(keyObj)] -> ['{"a":1}'] , than = convert to : key-value pairs right

console.log(obj3); // "values"
