let h1= document.querySelector("h1");
function changeColor(color,delay){
    return new Promise((resolve, reject) => {
          setTimeout( ()=>{
        h1.style.color=color;
        resolve("color changed");
    },delay);
    
    })
  
}

changeColor("red",1000)
.then(()=>{
     console.log("red color change");
    return changeColor("yellow",1000);

})
   
.then( ()=>{
     console.log("yellow color change");
     return changeColor("green",1000);

})
.then( ()=>{
     console.log("green color change");
     return changeColor("orange",1000);

})
.then( ()=>{
     console.log("orange color change");
     return changeColor("black",1000);

})




//changeColor("red",1000, ()=>{
  // changeColor("green",1000, () =>{
//        changeColor("blue",1000,()=>{
//            changeColor("yellow",1000,() =>{
  //                changeColor("pink",1000);   
    //        } );
      //  });
    //})
//})

