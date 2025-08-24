const express = require("express");
const {Worker} = require("worker_threads")
const app = express();
const port = 3000;

app.get("/non-blocking",(req,resp)=>{
    resp.status(200).send("This Page is Non-Blocking");
})

app.get("/blocking",(req,res)=>{
    const worker = new Worker("./worker.js");
    worker.on("message",(data)=>{
        res.status(200).send(`Counter Value is ${data}`);
    })
    worker.on("error",(error)=>{
        res.status(400).send(`Error Occured ${error}`);
    })
})

app.listen(port,()=>{
    console.log(`App is listening of Port ${port}`)
})