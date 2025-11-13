// closure 

// function abcd(){
//     let a = 12;
//     return function abcd(){
//         console.log(a);
//     };
// };

// abcd()();

function cdef(a){
    // let a = 2;
    return ()=>{
        console.log(a);
    }
}

cdef(23)()