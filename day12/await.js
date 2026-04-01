/*function randomNumber(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let num= Math.floor(Math.random()*10)+1;
            console.log(num);
            resolve();
        },1000);
    })
}

async function num() {
    await randomNumber();
    await randomNumber();
    randomNumber();
}

num();*/

let h1= document.querySelector("h1");

function changeColor(color,delay){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            h1.style.backgroundColor=color;
            
            resolve();
        },delay);
    })
}


async function color() {
    await changeColor("red",1000);   
    await changeColor("green",1000);  
    await changeColor("blue",1000);
    await changeColor("yellow",1000);
    changeColor("red",1000);       
}
color();