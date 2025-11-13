let arr = [1,2,3,4,5,6,7,8];
let newArr = arr.filter(function(val){
    if(val>3) return true;
})

console.log(newArr); // filter returns new array as other methods does like map/reduce/filter etc but on filter it returns 
                     // not value but boolean values (true/false)
                     // so if statement will work if is true, if it's false than the value won't come to newArr because it 
                     // not meeting with it's condition 