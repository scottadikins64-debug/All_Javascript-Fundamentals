let person = {
    name: "John",
    age: 30,
    city: "New York"
};

let obj2 = Object.assign({jesica: "herione"},person);
console.log(obj2);
console.log(person);

// here quotes is needed for herione but for Infinity is not

let persona = {
    name: "John",
    age: 30,
    city: "New York"
};

let obj3 = Object.assign({jesica: Infinity},persona);
console.log(obj3);
console.log(persona);