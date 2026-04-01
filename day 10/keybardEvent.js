let input=document.querySelector("input");
let div=document.querySelector("div");
input.addEventListener("keydown", function(events){
   // console.log(events);
   console.log("key =",events.key);
   console.log("code =",events.code);
   if(events.code=="ArrowUp" || events.code=="KeyU"){
       console.log("you can move upward");
        div.style.backgroundColor="green";

   }
   else if(events.code=="ArrowDown" || events.code=="KeyD"){
       console.log("you can move downward");
       div.style.backgroundColor="blue";

   }
   else if(events.code=="ArrowLeft" || events.code=="KeyL"){
       console.log("you can move toward left");
       div.style.backgroundColor="pink";

   }
   else if (events.code=="ArrowRight" || events.code=="KeyR"){
       console.log("you can move toward right");
        div.style.backgroundColor="yellow";

   }
   else{
      console.log("you have choose right choice");
       div.style.backgroundColor="black";



   }
});



