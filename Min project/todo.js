let input= document.querySelector("input");
let button=document.querySelector("#add");
let ul=document.querySelector("ul");
let del=document.querySelector("#del");
button.addEventListener("click",addTask);

function addTask(){
    let li=document.createElement("li");
    li.innerText=input.value;
    input.value="";
    let btn=document.createElement("button");
    btn.classList.add("delete");
    btn.innerText="delete";
  
    li.appendChild(btn);
    ul.append(li);
    console.log("the task is added");

}

ul.addEventListener("click", function(event){
    if(event.target.nodeName=="BUTTON"){
        let listPar=event.target.parentElement;
        listPar.remove();
        console.log("element is removed");
    }
})

 /*let delBtn=document.querySelectorAll(".delete");
 for(del of delBtn){
     del.addEventListener("click", function (){
    let par=this.parentElement;
    par.remove();
    console.log("new task is removed");
 });
 }*/
