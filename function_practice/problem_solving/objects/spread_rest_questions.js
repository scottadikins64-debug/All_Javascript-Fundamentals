
// Question:1

// const person = {
//   name: "John",
//   age: 25
// };
// const numbers = [1, 2, 3];
// const copy_person = {...person,name:"jesica"};
// const copy_numbers = [...numbers,4,5];
// console.log(person);
// console.log(copy_person);
// console.log(numbers);
// console.log(copy_numbers);

//----------------------------------------------

// Question:2

// function analyzeNumbers(...numeric){
//     numeric.forEach(function(val){
//         if(val%2===0) console.log("even: ",val);
//         else console.log("odd: ",val);
//     })
// }

// analyzeNumbers(1,2,3,4);

//-----------------------------------------------

// function analyzeNumbers(...numeric){
//     numeric.forEach(val=> {if(val%2===0) console.log(val);})
// }

// analyzeNumbers(1,2,3,4);
// analyzeNumbers(5,6,7,8);

//----------------------------------------------------------------

// Question: 3

let student = {
    name: "Json",
    age:  17,
    grade: "A",
    city: "Germany"
};


// let newStudent = {firstName,...student};

let {name:firstName,...restValue} = student;

firstName = "Jerry";

console.log(firstName);
console.log(restValue);
console.log(firstName,restValue);
console.log(student);

//--------------------------------------------

const a = [1,2,3,4];
// const b = 0;
const newArr = [b, ...a]; // Works fine
console.log(newArr);

//--------------------------------------------------

