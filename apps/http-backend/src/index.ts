import express from "express";
import { middleware } from "./middleware";
const app = express();

app.post("/signup",(req,res)=>{

    res.json({
        
        message: "Hello i am signup"
    })

})


app.post("/signin",(req,res)=>{
    res.json({
        message: "Hello i am signin"
    })
})

app.get("/room",middleware,(req,res)=>{
    
})
app.listen(3002,()=>{
    console.log("Server is running on 3002 PORT");
})