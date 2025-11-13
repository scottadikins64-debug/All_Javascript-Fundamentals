// push,pop,shift,unshift,splice,reverse,sort,map,filter,reduce,forEach

// now push() 2 -> questions from chatGPT

// You’re creating a command-line todo app that runs in the terminal.
// Write a logic where, whenever the user types the command “add”, the program asks for a new task name and adds it to the existing task list using push().
// After adding, the updated task list should be displayed on the terminal.

const readline = require("readline").createInterface({
    input:process.stdin,
    output:process.stdout
});

let arr = [];

function addCommand(){
    readline.question("Enter Your Command: ",command=>{
            if(command==="add"){
                readline.question("Enter Your Input: ",input=>{
                    arr.push(input.trim());
                    console.log(arr);
                    addCommand();
                })
            }
            else if(command === "exit"){
                readline.close();
            }
            else{
                console.log("Unknown Command");
                addCommand();
            }
        });
}

addCommand();