let h1=document.querySelector("h1");
let p=document.querySelector("p");
let h2=document.querySelector("h2");
let button =document.querySelector("button");

/*function changeColor(){
    this.style.backgroundColor="blue";
    console.log(this.innerText);
}*/

// Isme hum 'element' pass kar rahe hain
function changeColor(element) {
    element.style.backgroundColor = "blue";
    console.log(element.innerText);
}
/* MEthod 1*/  
function Colors(){
    changeColor(h1);
    changeColor(h2);
    changeColor(p);
}  

//h1.addEventListener("click",changeColor);
//h2.addEventListener("click",changeColor);
//p.addEventListener("click",changeColor);
button.addEventListener("click",Colors);

// method 2 sirf button ke click karne per h1,h2,aur p tag ke bhi background color ko change kiya jaa sakta hai
/*
function Colors() {
    // .call(h1) ka matlab hai: changeColor function chalao aur 'this' ki jagah h1 ko rakho
    changeColor.call(h1);
    changeColor.call(h2);
    changeColor.call(p);
}*/