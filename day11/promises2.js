function saveDAta(data){
    return new Promise((resolve, reject) => {
        let internetSpeed= Math.floor(Math.random()*10 )+1;

        if(internetSpeed > 4){
            resolve(" data is saved");

        }
        else{
            reject("data is not saved due to weak connection");
        }
    })

}

/*let request=saveDAta("hello");
request.then(()=>{
    console.log("promise was accepted");
    console.log(request);
})
.catch(()=>{
    console.log("promise was rejected");
    console.log(request);

})*/

/*saveDAta("hello").then(()=>{
    console.log("promise was accepted");
   // console.log(saveDAta);
})
.catch(()=>{
    console.log("promise was rejected");
  //  console.log(saveDAta);
})*/
// promise chaining 

/*saveDAta("hello")
.then(()=>{
    console.log("data 1 is saved");
    return saveDAta("giraafe");
})
.then(()=>{
    console.log("data 2 is saved");
    return saveDAta("camel");
})
.then(()=>{
    console.log("data 3 is saved");
   
})
.catch(()=>{
    console.log("promise was rejected");
  
})*/

// resulet and errors
saveDAta("hello")
.then((result)=>{
    console.log("data 1 is saved");
    console.log("the result is",result);
    return saveDAta("giraafe");
})
.then((result)=>{
    console.log("data 2 is saved");
    return saveDAta("camel");
    console.log("the result is",result);
})
.then((result)=>{
    console.log("data 3 is saved");
    console.log("the result is",result);
   
})
.catch((error)=>{
    console.log("promise was rejected");
    console.log("the result is",result);
})