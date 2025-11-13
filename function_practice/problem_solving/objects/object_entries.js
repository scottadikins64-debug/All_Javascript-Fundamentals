// Use Object.entries() to print all key-value pairs as:
// title: Javascript
// duration: 4 weeks

const course = {
    title: "Javascript",
    duration: "4 weeks",
};
//-------------------------------------------------------------------
// Object.entries(course) will convert object to an array
// Object.fromEnteries(arr) is opposite converts array to an object 
//-------------------------------------------------------------------


let arr = Object.entries(course);

for(let key_value in arr ){
    console.log(key_value+": "+arr[key_value]);
}


console.log("--------------------------------------");

// Object.entries(course);
// console.log(course["duration"]);

const course2 = {
    title: "AWS",
    duration: "5 weeks",
};

Object.entries(course2).forEach(val=>console.log(val[0] + ": " + val[1]));

Object.entries(course2).forEach(val=>console.log(`${val[0]}: ${val[1]}`));


console.log("--------------------------------------");
