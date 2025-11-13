// function outer(){
//     let count = 0;
//     return function(){
//         count++;
//         console.log(count);
//     };
// }

// let counter = outer();
// counter();
// counter();


//-------------------------------------

// Question (Function + Array Version):

// Create a function createCounter() that returns a function. This returned function will:

// Take a number as input and add it to a list of previous numbers.

// Print the sum of all numbers added so far.

// Remember the previous numbers using a closure so every new number updates the sum correctly.

// let counter = createCounter();

// counter(5)  → prints 5
// counter(10) → prints 15
// counter(3)  → prints 18

function createCounter(){
    let arr = [];
    return function(num){
        if(num!== undefined){
            arr.push(num)
        }
        else{
            console.log(arr);
        }

    }
}

let counter = createCounter()

counter(5);
counter(10);
counter(3);
counter();

