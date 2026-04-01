let btns=document.querySelectorAll("button");
//let btnId=document.querySelector(".btn");
//console.log(btn);
/*btn.onclick=function(){
    alert("you have clicke the button");
// };*/
/*for(btn of btns){
     btn.onclick=click;
     btn.onmouseenter= function(){
         btn.style.color="green";
         console.log("you have enter in button area");
         
}
     }
*/


function click(){
    alert('your button has clicked');
   // prompt("ask what are your demand");
   // btn.style.color="blue";// isme keval last wale ka color change hoga
}


for(btn of btns){
    // btn.addEventListener("click", click);
       btn.addEventListener("click",function(){
        alert("you are successful you have clicked right button");
       })
}
// let first=document.querySelector("#first");
// first.addEventListener("click", handleClick)