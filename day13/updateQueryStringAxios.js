



let url="http://universities.hipolabs.com/search?name=";

let btn=document.querySelector("button");




btn.addEventListener("click",async ()=>{
    let country=document.querySelector("input").value;
    console.log(country);
    let collegeARR= await getColleges(country);
    //console.log(collegeARR);
    Show(collegeARR);
})

function Show(collegeARR){
    let ul=document.querySelector("#list");
    ul.innerText="";
    for (college  of collegeARR) {
        console.log(college.name);
        let li= document.createElement("li");
        li.innerText=college.name;
        ul.appendChild(li);
        
    }
}

async function getColleges(country) {
    try {
        let res= await axios.get(url+country);
        return res.data;
    } catch (err) {
        console.log("error",err);
        return [];
    }
    
}
