// Higher-order function: accepts a function as an argument
function applyOperation(x, operation) {
    return operation(x);
}

// A normal function to pass as argument
function square(num) {
    return num * num;
}

// Call HOF
console.log(applyOperation(5, square)); // 25
console.log(applyOperation(10, square)); // 100

// Another function
function double(num) {
    return num * 2;
}

console.log(applyOperation(7, double)); // 14
