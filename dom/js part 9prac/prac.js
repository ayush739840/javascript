/*Qs1.CreateanewinputandbuttonelementonthepageusingJavaScriptonly.Setthetextofbuttonto“Clickme” */
let body=document.querySelector("body");
let btn=document.createElement("button");
let input=document.createElement("input");
btn.classList.add("btn");
btn.innerHTML="Click me";
body.prepend(btn);
body.prepend(input);
input.setAttribute('placeholder',"username");
btn.setAttribute('id','btn');

let h1=document.createElement("h1");
h1.innerText="DOM PRACTICE";
h1.setAttribute('class','heading');
body.prepend(h1);

let p=document.createElement("p");
p.innerHTML="Apna college <b>Delta </b> practice";
p.setAttribute('class','p');
body.append(p);