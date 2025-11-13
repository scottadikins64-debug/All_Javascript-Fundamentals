
// REST OPERATOR

// function val(...x){
//     console.log(x);
// };

// val(1,2,3,4); // ... is a operator which is used on rest & spread depending how we use it both used this ... but operation is different -> this 
                // is a rest operator this code example


//----------------------------------------------

// SPREAD OPERATOR...


// function val(x,x1){
//     console.log(x,x1);
// }

// let comb = [[1,2,4,5,6],[3,4,7,9,1]];
// val(...comb);


// let obj1 = {a:2,b:3}
// let obj2 = {c:1,obj1};
// console.log(...obj2);  // this is wrong why ... cannot go inside of ... won't work remember that want to know why 
                          // problem question is been solved on this current file u can understand remember this is important
                          // ... will work inside of ... only if it's arry/string/list/map except this it won't work 
                          // this work OR not work includes on function normally to get the output values we use spread operator 
                          // first than print the variable like this one // let obj1 = {a:2,b:3}
                          // let obj2 = {c:1,...obj1};
                          // console.log(obj2); 

let greet = function() {
    return console.log("Hi");
};

greet();
