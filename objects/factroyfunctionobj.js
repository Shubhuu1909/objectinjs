/* function car (carname,carcolor,carmilege)
{
    return{
        cname:carname,
        ccolor:carcolor,
        cmilege:carmilege,
        start:function(){
            console.log("car started");
            
        }
    };
} */

/* c1 =car("toyta","gray",90)
console.log(c1);
c1.start() */

function bike ()
{
   

        const bike1 = new Object();

        bike1.name="bullet",
        bike1.color ="gray",

        bike1.start=function()
        {
            console.log("bike is started");
            
        };
        
        return bike1

      
            
        
  
}

b1=bike()

console.log(b1.color);
b1.start()
 

 
