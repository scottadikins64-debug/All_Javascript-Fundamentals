function abcd(){
    let a = 2
    return function(){
        console.log(a);
    }
}

abcd()(); // closure is only created when the inside function is accessing the outside function variable value
          // only than it's created . 
          
          // If the inner function does access variables from the outer function, it definitely forms a closure