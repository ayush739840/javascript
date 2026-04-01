let gameSeq=[];
let userSeq=[];
let start=false;
let level=0;
let btns=["yellow","red","purple","green"];
let p=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start==false){
        start=true;
      
        console.log("game has started");
        levelUp();
    }
   
})

function btnFlash(btn){
      btn.classList.add("flash");
      setTimeout(function(){
        btn.classList.remove("flash");
      },400)
}

function userFlash(btn){
      btn.classList.add("userFlash");
      setTimeout(function(){
        btn.classList.remove("userFlash");
      },600);
}



function levelUp(){
      userSeq=[];
      level++;
      p.innerText=`level${level}`;
      //choose random button
      let ranIdx=Math.floor(Math.random()*4);
      let randColor=btns[ranIdx];
      let randBtns=document.querySelector(`.${randColor}`);
     // console.log(ranIdx);
      //console.log(randColor);
      //console.log(randBtns);
      gameSeq.push(randColor);
      console.log(gameSeq);
      btnFlash(randBtns);
 }


let htmlButton=document.querySelectorAll(".btn");



function checkAns(idx){
   // console.log("current level",level);
   
   if(userSeq[idx]==gameSeq[idx]){
         console.log("same value");
        if(userSeq.length==gameSeq.length){
           setTimeout(levelUp,900);
            

        }
   
   }else{
    console.log("game over");
    p.innerHTML=`game over !! <b> your score was ${level}</b> <br> click anywhere to start`;
    document.querySelector("body").style.backgroundColor="red";
    setTimeout(function(){
        document.querySelector("body").style.backgroundColor="white";
    },150);
    reset();
    
   }
}


function btnPress(){
   console.log(this);
    let btn=this;
   userFlash(btn);
   userColor=btn.getAttribute("id");
   console.log(userColor);
   userSeq.push(userColor);
   console.log(userSeq);
   checkAns(userSeq.length-1);
}
for(btn of htmlButton){
    btn.addEventListener("click",btnPress);
  
}

function reset(){
    start=false;
    gameSeq=[];
    userSeq=[];
    level=0;
   // p.innerText=`level ${level}`;

}
/*let high=document.querySelector("#high");
console.dir(high);
let hihestScore=MIN_VALUE;
if(level>hihestScore){
    hihestScore=level;
    high.innerHTML=`your highest score is ${hihestScore} `;
}*/