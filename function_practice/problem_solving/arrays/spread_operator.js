// let a = [1,2];
// let b = [3,4];
// let c = [...a] + ","+ [...b];
// console.log(c);

//------------------------------------

// let a = [1,2];
// let b = [3,4];
// let c = [...a , ...b]
// console.log(c);

//------------------------------------------

// Add "INDIA" to the start of this array using spread:

// let countries = ["USA","UK"];
// let newArr = [...countries].concat("INDIA");
// console.log(newArr);  // here we use concat --> means adding the value to the new array

//-----------------------------------------------------------------------------------------

let countries = ["USA","UK"];
countries = ["INDIA",...countries];
console.log(countries);