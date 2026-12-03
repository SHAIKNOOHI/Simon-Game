let gameSeq = [];
let userSeq = [];
let random = ["red","yellow","green","purple"];
let h3 = document.querySelector('h3');
let h4 = document.querySelector('h4');
let currScore = document.querySelector('p');
let restart = document.querySelector('#restart');
let level = 0;
let highScore = 0;

let started = false;

function startGame(){
     if (started == false) {
        console.log('game started');
        started = true;
        levelUp();
    }
}

document.addEventListener('keypress',startGame);
document.addEventListener('click',function(event){
     if(!event.target.classList.contains('btn')){
              startGame();
     }
});


function gameFlash(btn){
     btn.classList.add('flash');
     setTimeout(function(){
          btn.classList.remove('flash');
     },250)
}

function userFlash(btn){
     btn.classList.add('userflash');
     setTimeout(function(){
          btn.classList.remove('userflash');
     },250)
}

function levelUp(){
     userSeq = [];
     level++;
     h3.innerText = `Level -  ${level}`;

     let rdmIndx = Math.floor(Math.random() * 4);
     let rdmColor = random[rdmIndx];
     let rdmBtn = document.querySelector(`.${rdmColor}`);

     gameSeq.push(rdmColor);
     console.log(gameSeq);

     gameFlash(rdmBtn);
}

function checkAns(idx){
     if(userSeq[idx] == gameSeq[idx]){
           if(userSeq.length == gameSeq.length){
              setTimeout(levelUp,500);
              currScore.innerText = `Current Score: ${level}`;
           }
     }else{
          h3.innerHTML = `GAME OVER! Your score was <b>${level}</b>  <br> Press any Key to Start again`;
          document.querySelector('body').classList.add('game-over');
          setTimeout(function(){
          document.querySelector('body').classList.remove('game-over');
          },1000);
          highest();
          reset();
     }
}

function btnPress(){
     if (!started) {
        return;
    }

     let btn = this;
      userFlash(btn);

     let userColor = btn.getAttribute("id");
     userSeq.push(userColor);
     
     checkAns(userSeq.length-1);
}

let allbtns = document.querySelectorAll('.btn');
for(let btn of allbtns){
   btn.addEventListener('click',btnPress);
}

function reset(){
     started = false;
     gameSeq = [];
     userSeq = [];
     level = 0;
}

function highest(){
     if(highScore < level){
          highScore = level;
     }
    h4.innerText = `Highest Score: ${highScore}`;
}

restart.addEventListener('click',function(){
     reset();
     h3.innerText = "Press any Key to Start";
});