let arr = [2,3,4,5,8,10,23];
let newArr = arr.reduce(function(accumulator,i){
    accumulator += i;
    return accumulator;
},0)
console.log(newArr);

//-------------------------------------

// let arr = [2,3,4,5,8,10,23];
// let newArr = arr.reduce(function(accumulator=0,i){
//     accumulator += i;
//     return accumulator;
// })
// console.log(newArr); // like this also we can do but above part answer is correct way to do