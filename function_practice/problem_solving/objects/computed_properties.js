let person3 = {
    name: "John",
    age: 30,
    city: "New York",
    addresses:{
        city: "Bangalore"
    }
};

console.log(person3);

//-------------------------------------------------------

let role = "admin";

let person4 = {
    name: "John",
    age: 30,
    city: "New York",
    addresses:{
        city: "Bangalore"
    },
    [role]: "joseph" // role : to put into bracket we need quotes why to access the value so, role value was admin from there we could print no dot
                     // notation because we are not calling the parent object inside it's calling the parent object again remember that...
};

console.log(person4);

//--------------------------------------------------------------------------------------

let role2 = "admin";

let person5 = {
    name: "John",
    age: 30,
    city: "New York",
    addresses:{
        city: "Bangalore"
    },
    [role2]: 24 // role : to put into bracket we need quotes why to access the value so, role value was admin from there we could print no dot
                     // notation because we are not calling the parent object inside it's calling the parent object again remember that...
};

console.log(person5);


// remember that optional chaining is ? it says it just checks whether the property exist or not if not print undefined not the error 

// example

let role3 = "admin";

let person6 = {
    name: "John",
    age: 30,
    city: "New York",
    addresses2:{
        city: "Bangalore"
    },
    [role3]: 24 // role : to put into bracket we need quotes why to access the value so, role value was admin from there we could print no dot
                     // notation because we are not calling the parent object inside it's calling the parent object again remember that...
};

console.log(person6);