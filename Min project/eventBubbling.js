let div=document.querySelector("div");
let ul=document.querySelector("ul");
let list= document.querySelectorAll("li");

div.addEventListener('click', function(){
    console.log("div is clicked");
})
ul.addEventListener('click', function(event){
    console.log("ul is clicked");
    event.stopPropagation();
})
for(li of list){
li.addEventListener('click', function(event){
    console.log("li is clicked");
    event.stopPropagation();
})
}
