let num=[1,2,3,4];
let final= num.reduce((res,el) =>{ 
    console.log(res); 
    return res+ el ;
   
});
 console.log(final);

 let arr=[1,2,3,4,5];
console.log(Math.min(...arr));