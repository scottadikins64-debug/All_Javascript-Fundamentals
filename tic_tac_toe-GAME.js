const readline = require("readline").createInterface({
    input:process.stdin,
    output:process.stdout    
});

let userEmpty = ["","","","","","","","",""];
let userIndex = [0,1,2,3,4,5,6,7,8];
let winnerValue = [[0,1,2],[3,4,5],[6,7,8], // rows
                     [0,3,6],[1,4,7],[2,5,8], // columns
                     [0,4,8],[2,4,6]] // diagonals


function printBoard(){
    let display = userEmpty.map((val,idx)=> val===""? idx:val)
    console.log(`${display[0]} | ${display[1]} | ${display[2]}`);
    console.log("-------------");
    console.log(`${display[3]} | ${display[4]} | ${display[5]}`);
    console.log("-------------");
    console.log(`${display[6]} | ${display[7]} | ${display[8]}`);
}

function checkWinner(){
    for(let pattern of winnerValue){
        let [a,b,c] = pattern;
        if(userEmpty[a] !== "" && userEmpty[a] === userEmpty[b] && userEmpty[a] === userEmpty[c]){
            console.log(`${userEmpty[a]} Winner!`);
            readline.close();
            return true;
        }
    }
    return false;
}

function askMove(){
    if(!userEmpty.includes("")){
        console.log("DRAW");
        readline.close();
        return;
    }

    readline.question("Enter The Input Values: ",input=>{
        let currentIndex = parseInt(input);
        if(userIndex.includes(currentIndex) && userEmpty[currentIndex] === ""){
            readline.question("Enter The X/O Value: ",character =>{
                let move = character.toUpperCase();
                if(move!=='X' && move !== 'O'){
                    console.log("Invalid Token, Please Enter Again!");
                    askMove();
                    return
                }
                userEmpty[currentIndex] = move;
                printBoard();

                if(!checkWinner()){
                    askMove();
                    
                }
            });
            
        }
        else{
            console.log("Wrong Input Value, Please Enter valid Input Value Only!");
            askMove();
        }
    })
}

printBoard();
askMove();