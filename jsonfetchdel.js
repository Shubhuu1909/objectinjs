const data = {
  "name": "Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 1849.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB"
  }
}

const data1 = {
  "name": "Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 2049.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB",
    "color": "silver"
  }
}










async function run ()
{
    let  exp= await fetch("https://api.restful-api.dev/objects/ff8081819d62221a019d6e30df471323",
    
    {
        method:"PUT",
        headers :{
            "Content-Type":'application/json',
            "Accept":'application/json'
        },
        body:JSON.stringify(data1)

})
let x = await exp.json()
console.log(x);


}

run()
