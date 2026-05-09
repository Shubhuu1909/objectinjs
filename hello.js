function step1 (){
    return new Promise((resolve,reject)=>{
        console.log("step1 is executing ok ....")
        setTimeout(()=>{
            console.log("step1 is execution is done  ok ....")
            resolve()},2000)

    })

}

function step2 (){
    return new Promise((resolve,reject)=>{
        console.log("step2 is executing ok ....")
        setTimeout(()=>{
            console.log("step2 is execution is done  ok ....")
            resolve()
        },3000)

    })

}

function step3 (){
    return new Promise((resolve,reject)=>{
        console.log("step3 is executing ok ....")
        setTimeout(()=>{
            console.log("step3 is execution is done  ok ....")
            resolve()},4000)

    })

}

function step4 (){
    return new Promise((resolve,reject)=>{
        console.log("step4 is executing ok ....")
        setTimeout(()=>{
            console.log("step4 is execution is done  ok ....")
            reject()},5000)

    })

}


try{
    await step1()
    await step2()
    await step3()
    await step4()
    console.log("promise is executed done ok ....")
}
catch(err){
    console.error(err)
}
