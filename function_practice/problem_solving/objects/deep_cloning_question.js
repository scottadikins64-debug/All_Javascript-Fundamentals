
// Deep clone the obj1 safely:

const obj1 = {info:{score:80}};
const clone = {...obj1};
console.log(clone.info.score=100);
console.log(clone);
console.log(obj1);

// for not happening this like changing the original value also we do deep cloning using JSON.stringfy

const obj2 = {info:{score:90}};
const clone2 = JSON.parse(JSON.stringify(obj2));
clone2.info.score = 200;

console.log("copy",clone2);

//----------------------------------

console.log("original",obj2);

