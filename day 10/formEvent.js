let form=document.querySelector("form");
form.addEventListener("submit", function(event){
    event.preventDefault();
   // let user=this.elements[0];// yaha this ki jagah form bhi likh sakte hai
    //let pass=this.elements[1];
   // alert(`your username is ${user.value}, and your password is ${pass.value}`);
});

let user=document.querySelector("#user");
user.addEventListener("change", function(){
    console.log("change event");
    console.log("final value=",this.value);
})
user.addEventListener("input", function(){
    console.log("input event");
    console.log("final value=",this.value);
})