let gameSeq=[];
let userSeq=[];

let btns=['red','yellow','green','purple'];

let started=false;
let level=0;
let h3=document.querySelector("#title");

// Load high score from localStorage
let highScore = localStorage.getItem("highScore") || 0;
document.querySelector("#highscore").innerText = `High Score: ${highScore}`;


document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game has started");
        started=true;

        levelUp();
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function levelUp(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    
    
    document.querySelector("#highscore").innerText = `High Score: ${highScore}`;

    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    //user click on any button then it flashes
    btnflash(randBtn);
}

function checkAns(idx){

    if(userSeq[idx]===gameSeq[idx]){
       if(userSeq.length==gameSeq.length){
        setTimeout(levelUp,1000);
       }
    }else{
        if(level>highScore){
            highScore=level;
             localStorage.setItem("highScore", highScore);
            document.querySelector("#highscore").innerText = `High Score: ${highScore}`;
        }
        h3.innerHTML=`Game Over! Your Score is <b>${level}</b> <br>press any key to play again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
          document.querySelector("body").style.backgroundColor="black";
        },150)
        reset();
    }
}
function btnPress(){
    let btn=this;
    btnflash(btn);

    usercolor=btn.getAttribute("id");
    userSeq.push(usercolor);

    checkAns(userSeq.length-1);
}

let Allbtns=document.querySelectorAll(".btn");
for(btn of Allbtns){
    btn.addEventListener("click",btnPress);
}



function reset(){
    started=false;
    userSeq=[];
    gameSeq=[];
    level=0;
}