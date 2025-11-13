let arr = [2,4,6]
arr.push(8,10,12) // this also adds element at last like [2,4,6] first than adds [8,10,12] so result is [2,4,6,8,10,12]
arr.unshift(1,2); // it adds value on first array element index like [1,2,2,4,6,8,10,12] so 1,2 adds on first
console.log(arr); // remember this methods don't console.log it because it will give length of the array not the value so 
                  // before u add it than console.log the array itself not the push or unshift and also other methods too