// You have an array of numbers: [5, 2, 9, 1, 5, 6].
// Sort this array in ascending order and display the result

// let arr = [5, 2, 9, 1, 5, 6];
// let newArr = arr.sort(function(a,b){
//     return a-b;
// })
// console.log(newArr);

//--------------------------------------------------------------------

// You have an array of objects representing students:
// [
//   { name: "Alice", score: 85 },
//   { name: "Bob", score: 92 },
//   { name: "Charlie", score: 78 }
// ]
// Task: Sort the array in descending order based on the score property

let arr = [
    { name: "Alice", score: 85 },
    { name: "Bob", score: 92 },
    { name: "Charlie", score: 78 }
]

let [{score:score1},{score:score2},{score:score3}] = arr;

let value = [score1,score2,score3];

let scores = value.sort(function(a,b){
    return b-a;
})

console.log(scores);

