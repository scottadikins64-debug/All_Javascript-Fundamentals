const obj = { p: 2, q: 4, r: 6 };
// let newObj = Object.fromEntries(Object.entries(obj).filter(([k,v])=> v!==2).map(([k,v])=>[k.toUpperCase(),v*2]));
let newObj = Object.fromEntries(Object.entries(obj).filter(([k,v])=>{return v!==2}).map(([k,v])=>[k.toUpperCase(),v*2]));
console.log(newObj);  

// this is how filter() works 

// const nums = [1, 2, 3, 4, 5];

// const result = nums.filter(n => n > 2);

// console.log(result); // [3, 4, 5]
