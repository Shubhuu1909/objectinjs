/* 
const scan =  require("prompt-sync")();
let  a =Number(scan("enter num"))
let b =Number(scan("enter num "))

function add (a,b){
   let res 
   if (b !== 0)
   {
    res = b/a
   }
   else{
    throw new Error("zero not use to divide");
    
   }

   return res 
}
console.log(`${a} / ${b} = ` ,add(a,b));

try {

    console.log(`${a} / ${b} = ` ,add(a,b));
    
} catch (error) {
    console.log(error.stack);
    
    
}
finally{
    console.log("error");
    
}



 */



const scan = require("prompt-sync")();

let a = Number(scan("enter num a : "));
let b = Number(scan("enter num b : "));

function add(a, b) {
  if (a !== 0) {
    throw new Error("Cannot divide by zero");
  }
  return b / a;
}

try {
  console.log(`${a} / ${b} = `, add(a, b));
} catch (error) {
  console.log("Error:", error.message);
} finally {
  console.log("Execution completed");
}