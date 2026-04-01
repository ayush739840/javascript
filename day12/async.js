async function greet(){
  
  return "hello";
  throw "some random error";
 }

greet()
 .then((result)=>{
    console.log("the program is susccessful");
    console.log("the reult was :",result);
})
.catch((err)=>{
    console.log("program was unsuccessful");
    console.log("the error was",err);
})
 