let url="https://catfact.ninja/fact";

/*fetch(url)
.then((res)=>{
    console.log(res);
    return res.json();
})
.then((data)=>{
    console.log(data);
})
.catch((err)=>{
    console.log("error is:",err);
})*/

async function getFact(){
   
   try {
    let res1=await fetch(url);
    let data1 = await res1.json();
    console.log( "data 1",data1.fact);

    let res2=await fetch(url);
    let data2 = await res2.json();
    console.log( "data 2",data2.fact);
    
   }
  catch (error) {
   console.log("error is",error);  
   }
    
   console.log("hello i am ayush kumar")
}

getFact();