// function discount_calculator(discount){
//     return function(price){
//         return price - price * ( discount/100);
//     };
// }

// let discounter = discount_calculator(10);
// console.log(discounter(200));

function counter(count){
    return function(){
        count++;
        return count
    }
}

let count = counter(0);
console.log(count());
console.log(count());
console.log(count());
console.log(count());
