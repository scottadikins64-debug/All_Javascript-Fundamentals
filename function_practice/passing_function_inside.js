
// Pass a function into another function and execute it inside

// function outside(){
//     let a = 12;
//     return function(){
//         console.log(a);
//     }
// }

// outside()();


function abcd(val){ // val = acting now as a function because the calling function which send the argument was a function so 
                    // on declaration parameter name which is val the return will be a val() because the argument also acting as a function that's it
   return val();
}

abcd(function(){
    console.log("hello");
})


// This is confusing follow the above part which is correct way abcd() above one hello part

//function abcd(val){
//    console.log("hello siri");
// }

// abcd(function(val){
//     return val;  
// })