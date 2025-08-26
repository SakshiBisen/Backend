const express = require('express');
const indexRoutes = require("./router/index.router")  


const app = express();


app.use((req,res,next)=>{
    console.log("this middleware is between app and routes")
    next()
})

app.use('/', indexRoutes);

module.exports = app;