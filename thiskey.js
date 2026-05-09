const car1 ={
    name : "bmw",
    cost : 25.5,
    "total mileage" : 66,
    100 : "century",

    start: function(){console.log("car is starting");
        console.log(this.name);
        
    },

    stop:function(){console.log("car is stoped");
        this.start()
    }
} 

car1.stop() //ok in that code this is keyworrd that work in  the only normal fnction amd named function ok  
//this will not work in arrow functionex