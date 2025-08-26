const express = require('express');
const index = require('./routers/index.routes');



 const app = express();

 app.use(express.json());
 


 app.set("view engine", "ejs");
 app.use("/", index); 
 
 
 app.use(express.static('public'));

module.exports = app;
