const express = require("express");
const authRouters = require('./routers/auth.routers');
const postRouters = require('./routers/post.routers')
const cookieParser = require('cookie-parser')

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use('/api/auth', authRouters);
app.use('/api/posts', postRouters)

module.exports = app;
