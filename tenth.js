let i = 1;
let counter = 0;
while(i<101){
    if(i%2!==0){
        console.log(i);
        counter++;
    }
    if(counter==5){
        break;
    }
    i++;
}