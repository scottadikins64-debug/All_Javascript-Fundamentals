
// spread operator

//function abcd(val1){
//     console.log(val1);
// }
// let value1 = [1,2,3];
// let value2 = [3,4,5];
// let combine = [[...value1]+[...value2]]
// abcd(combine);

//------------------------

// rest operator

// function abcd(...val){
//     console.log("greetings");
// }

// abcd(1,2,3,4,5);

// use rest parameters to accept any number of scores and return it's total

//  use -1 
// function total(...value){
//     let total = 0;
//     for(let i = 0;i<=value.length-1;i++){
//         total = total + value[i];
//     }
//     return(console.log(total));
// }

// total(23,56,12,89,100)

//-----------------------------

// use without -1

// function total(...value){
//     let total = 0;
//     for(let i = 0;i<value.length;i++){
//         total = total + value[i];
//     }
//     return(console.log(total));
// }

// total(23,56,12,89,100)


// using forEach to total the value

function scores(...val){
    let total=0;
    val.forEach(function(value){
        total = total + value;
    })
    console.log(total);
    return total;
}
scores(22,45,67,21,89,140);

//------------------

// forEach loop

//let arr = [1,2,3];
// arr.forEach(function(idx,elem,arr){
//     console.log(idx,elem);
// })