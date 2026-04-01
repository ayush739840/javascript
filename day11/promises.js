function saveInDatabase(data,success,failure){
    let internetSpeed=Math.floor(Math.random()*10+1);
    if(internetSpeed>4){
        success();
    }else{
        failure();
    }
}

saveInDatabase("ayush",()=>{
    console.log("data 1 is successfully saved");
    saveInDatabase("hello",()=>{
        console.log("susccess data 2");
        saveInDatabase("dat3",()=>{
            console.log("data 3 is saved")
        },()=>{
            console.log("data 3 is not saved")
        })
    },()=>{
        console.log("data 2 not saved it get failed");
    })
}, ()=>{
    console.log("due to low intenet sped data is not saved");
});