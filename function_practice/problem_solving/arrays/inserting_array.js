// Insert "Red" and "Blue" at index 1 in this array

// let colors = ["Green","Yellow"];
// colors.splice(1,1);
// colors.push("Red","Blue");
// console.log(colors);

// splice() works how? it works like first is index position and 2nd is how many example 
// splice(1,1) -> first 1 -> index position , 2nd -> 1 is for how many elements so 1 elements and 
// that element is "Yellow", so it gets removed

// important to note if we do splice(1,0) -> first index which is 1 , 2nd is how many we took 0 so 0 value to remove 
// so we will get the actual array value output

// let colors = ["Green","Yellow"];
// colors.splice(1,0,"Red","Blue") // here splice works (which index position , how many elements now is 0 no element 
// // item1,item2 splice(1,0,"Red","Blue") -> this red & blue is item1 and item2 we are adding this value using splice() not push() 
// // so this is the way we can use splice()
// console.log(colors);

//-------------------------------------------------------------------------------------------------------------------------------------

// let colors = ["Green","Yellow"]
// let result = colors.splice(1, 2,"Red","Blue");
// console.log(result,colors);

//---------------------------------------------------

// slicing problem
// Extract only the middle 3 elements from this array

// let items = [1,2,3,4,5,6];
// console.log(items.slice(1,4));

// Note if we are using a variable to store the push()
//value than it will return the length not the value to get the value we print the actual array remember it important

//----------------------------------------------------------

// sort this array alphabetically and than reverse it...

let names = ["Zara","Arjun","Mira","Bhavya"];

let newArr = names.sort();
console.log(newArr.reverse());