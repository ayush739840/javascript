let url="https://catfact.ninja/fact";
let btn= document.querySelector("button");

btn.addEventListener("click", async ()=>{
    let fact=await getFacts();
    console.log(fact);
    let para=document.querySelector("p");
    para.innerText= fact;
})




async function getFacts(){
    try {
        let res=await axios.get(url);
        return res.data.fact;
    } 
    catch (error) {
        return "No fact found";
    }
}