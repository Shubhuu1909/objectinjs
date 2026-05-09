const car1 ={
    name : "bmw",
    cost : 25.5,
    "total mileage" : 66,
    100 : "century",

    start: ()=>{console.log("car is starting");
    },

    stop:()=>{console.log("car is stoped");
    }
}
/* 
for (keys in car1)
{   
    //console.log(keys);
    
    //cconsole.log(car1[keys]);

    console.log(keys +" : " ,car1[keys]);
    
} */

/* let key = Object.keys(car1)
console.log(key);

for(let i = 0 ; i< key.length;i++)
{   
    console.log(car1[key[i]]);
   // console.log(car1[keys[i]]);
    
    
} */

let val = Object.values(car1)
console.log(val);

