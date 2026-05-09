let obj = {
    name:"shubham",
    age : 20,
    usn :44410
}

obj.lastNAME = "jadhav"
obj.city  = "bidar"

let jsonstring = JSON.stringify(obj)

obj.lastNAME = "jadhav"
obj.city  = "bidar"

console.log(jsonstring);

let obj1 = JSON.parse(jsonstring)

console.log(obj1);

