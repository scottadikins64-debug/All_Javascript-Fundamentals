// number = 12345 , count how many numbers are output = 5 , similar 135631892 now count = 9 like that...

// let num = "12345";
// console.log(num.length);

// let num = 12345;
// console.log(num.toString().length);

let num = 12345;
let count = 1;
while(num>0){
    i = Math.floor(num/10);
    num = i;
    if(num!==0){
        count++;
    }
}
console.log(count);