let h1= document.querySelector("h1");

function changeColor(color,delay){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let num =Math.floor(Math.random()*10)+1;
            if(num>8){
                reject("promise rejected")
            }
            h1.style.backgroundColor=color;
            
            resolve();
        },delay);
    })
}


async function color() {
  try {await changeColor("red",1000);   
    await changeColor("green",1000);  
    await changeColor("blue",1000);
    await changeColor("yellow",1000);
    await changeColor("red",1000);       
}
    
catch (error) {
    console.log("error caught");
    console.log(error);
  } 

let hello="hii iam ayush ";
console.log(hello);
  } 
color();