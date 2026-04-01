let div=document.querySelector("#div");
let h1=document.querySelector("h1");
let btn=document.querySelector("button");
function changeColor(){
    let r=Math.floor(Math.random() * (256) + 0);
    let g=Math.floor(Math.random() * (256) + 0);
    let b=Math.floor(Math.random() * (256) + 0);
    let color=`(${r},${g},${b})`;
    console.log(` you choose the color is ${color}`);
    h1.innerHTML=`rgb${color}`;
    div.style.backgroundColor=`rgb${color}`;
}




btn.addEventListener("click",changeColor);
  
   

