// (function init(){
//     console.log("initialized");
// })();

//-----------------------------

let shery = (function(){
    let score = 0;
    return {
        getScore: function(){
            console.log(score);
        },
        setScore: function(val){
            score = 10;
        }
    };
})();

shery.getScore();
shery.setScore(10);
shery.getScore();