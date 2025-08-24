const express = require("express");
const {Worker, workerData} = require("worker_threads")
const app = express();
const port = 3000;
const THREAD_COUNT = 3;

app.get("/non-blocking",(req,resp)=>{
    resp.status(200).send("This Page is Non-Blocking");
})

function createWorker(){
    return new Promise((resolve,reject)=>{
        const worker = new Worker("./three-worker.js",{workerData:{thread_count:THREAD_COUNT}});

        worker.on("message",(data)=>{
            resolve(data);
        })
        worker.on("error",(error)=>{
            reject(`Error Occured ${error}`);
        })

    })
    
    
}

app.get("/blocking",async(req,res)=>{
    
    const workerPromises = [];

    for(let i=0;i<=THREAD_COUNT;i++){
        workerPromises.push(createWorker())
    };

    const results = await Promise.all(workerPromises);
    const total_count = results[0] + results[1] + results[2];
    
    res.status(200).send(`Total Value is ${total_count}`);
})

app.listen(port,()=>{
    console.log(`App is listening of Port ${port}`)
})

