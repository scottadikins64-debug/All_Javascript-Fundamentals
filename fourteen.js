// function abcd(x){
//     return x();
// };

// abcd(function(){
//     console.log("hello world"); // this is also a Hight Order Funtion(HOF),rmember this is that a function which can return a function
//                                 //  on it's parameter which is used not for giving a values but used as a function and there u put the values which 
//                                 // will show as an output and on the function declaration of abcd there we return our calling function were that 
//                                 // calling function we took as a parameter which is an x so that x when we return on our function declaration we use
//                                 // return as x() not only x because now x is a function how? u can see on calling function were we are passing a function
//                                 // not a value well value is inside a function , so this a HOF...
// })



// NOW is First Class Function(FCF), this concept talks about that whenever there is a value we can take that value as function werever we take a value as 
// x =5; x= "ghhh", but now that x = will be a function i mean't x = function(){ } 



function abcd(val){ // now this is val a parameter if not val u can take any variable which is not a keyword or anything that javascript is predefined it
                    // OR pre-built it remeber that first
    return val();   // now as we know when we return we return as return val; right now why return val() this because this val() is called as a function
                    // u can see on a calling function abcd(function(){}) , here we didn't pass abcd(2) and this 2 will be taken as value of that val a
                    // parameter got it so val is now become as a FCF(first class function) remember that...
};

abcd(function(){
    console.log("hello");
})