// what does it mean when we say "functions are first-class citizens"?

// the functions which are treated as values like making function expression or else passing the funciton on to an parameter these examples are already present 
// on this folder

// example

// let greet = function(name){
//     return `hello ${name}`;
// }

// function welcome(fnc,name){
//     console.log(fnc(),name);
// }

// welcome(greet,"jojo");


// function multiplyByTwo(num) {
//     return num * 2;
// }

// function processValue(func, value) {
//     // Your code here
//     console.log(func(value));
// }

// processValue(multiplyByTwo,5);


// multiplyByTwo = function multiplyByTwo(num) {
                //     return num * 2;
                // }

// so processValue(func,value) --> func is refering to multiplyByTwo function, value which is 2 now, value 1 is a function so it will go inside multiplyByTwo
                                    // were there is a parameter so that parameter is being acted as a value on processValue(func,value)--> func(value)--> function
                                    // with it's value which act as an argument 


// Question 1 first:

// Create a function that doubles a number.

// Create another function that takes a function and a number as parameters and prints the result.

// Call it with 5.

// function double(num){
//     return num * 2;
// }

// function taking(fnc,val){
//     console.log(fnc(val));
// }

// taking(double,5) // which is now fnc(val)

//---------------------------------------


// let value = "hello";
// let total = [];
// for(let i in value){
//     total.push(value[i]);
// }

// console.log(total.slice(0,3).join(""));


// Question 2 (medium) reminder:

// Create a function that reverses a string.

// Create another function that takes a function and a string as parameters and prints the result of that function applied to the string.

// Call it with "hello" → should print "olleh".


let reverse = function(str){
    let doIt = [];
    for(let i = str.length - 1;i>=0;i--){
        doIt.push(str[i]);
    }
    return doIt.join("");
}

function takingFunction(val1,val2){
    console.log(val1(val2));
}

takingFunction(reverse,"hello");