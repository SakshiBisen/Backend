const express = require("express");
 const connectToDB = require('./src/db/db')



connectToDB()
const app = express();   
app.use(express.json())


app.get('/',(req,res)=>{
    res.send("hello world")
})

app.post('/notes', (req,res)=>{
    console.log(req.body)
    res.send("Note received")
})


app.listen(3000, ()=>{
    console.log("server is  runinng on port 3000")
})