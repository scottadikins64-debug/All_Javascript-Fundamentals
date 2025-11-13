// function numbers(arr){
//     return arr;
// }

// let val = [1,2,3]
// val.push(4)
// console.log(numbers(val)); 


// let total = 0;
// function addTotal(num){
//     total += num;
//     return total;
// }

// console.log(addTotal(10)); // This is impure because it's changing the outside variable how? 
//                             // outside varialbe that is total was 0 and now became 10 so whatever value changes 
//                             // from the current value that becomes a impure function or impure ordinarily...
// console.log(addTotal(5));


// pure function

// let total = 0;
function addTotal(num){
    let total = 0;
    total += num;
    return total;
}

console.log(addTotal(10));
console.log(addTotal(5));