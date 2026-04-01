// question 1
/*
let btn=document.querySelector("button");
btn.addEventListener("click", function(){
    this.style.backgroundColor="blue";
    console.log("button is clicked");
})*/
let input=document.querySelector("input");
let h2= document.querySelector("h2");

function changeHeading(){
    let val=input.value;
    let onlyLetters = /^[a-zA-Z ]*$/; 
    if(onlyLetters.test(val)){
        h2.innerText=val;
    }
    else{
        input.value = val.slice(0, -1);
        console.log("oly alphabet are allowed");
    }
     
}

input.addEventListener("input",changeHeading);