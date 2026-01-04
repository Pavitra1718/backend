import express from "express";
import cors from 'cors'
import mongoConnection from "./Db.js";
import expenseRouter from "./routes/expenseRoutes.js"
const app = express();

//midleware
app.use(express.json())
app.use(cors())

mongoConnection();

app.get('/test',(req,res)=>{
    res.send("Hi i am backend")
})

const Port=7000;

app.use('/expense',expenseRouter);

app.listen(Port,()=>{
    console.log("Backend is running on port"+Port)
})