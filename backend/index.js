const express = require("express");
const app = express();
const cors = require("cors");
const {timeSchema } = require('./types');
const {dbSchema} = require('./db');
app.use(express.json());
app.use(cors());

app.post("/",(req,res)=>{
    res.send("hiii");
});

app.get("/alltime",async(req,res)=>{
    const allTime = await dbSchema.find({});
    return res.json({
        "data": allTime
    })
});

app.post("/createtime",async(req,res)=>{
    const body = req.body;
    const parsedBody = timeSchema.safeParse(body);
    if(!parsedBody.success){
        return res.json("Invalid Inputs");
    }
    const allTime = await dbSchema.create({
        date: body.date,
        time: body.time
    })
    return res.json({
        "data": allTime
    })
});

app.listen(3000, ()=>{
    console.log(" i am working");
});