const express = require("express");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Register route
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;

        const existingUser = await userModel.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already exists" });
        }

        const user = await userModel.create({ username, password });

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h"
        });

res.cookie("token", token);
        res.status(201).json({
            message: "User registered successfully",
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});

// Login route
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await userModel.findOne({ username });

        if (!user) {
            return res.status(401).json({ message: "Invalid username" });
        }

        if (user.password !== password) {
            return res.status(401).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: "1h"
        });

        res.status(200).json({
            message: "Login successful",
            user,
            token
        });
    } catch (error) {
        res.status(500).json({
            message: "Something went wrong",
            error: error.message
        });
    }
});

// Protected route to get user from token
router.get('/user', async (req, res) => {
  const {token} = req.cookies

  if(!token){
    return res.status(401).json({
        message: "Unauthorize"
    })
  }

try{
    
  const decoded = jwt.verify(token, process.env.JWT_SECRET)

   const user = await userModel.findOne({
       _id:decoded.id
   }).select("-password").lean()


    res.status(200).json({
        message:"user data featched succefully",
        user 
    })

}catch(err){
    return res.status(401).json({
        message: "Unauthorize - Invalid token"
    })
}
});



module.exports = router;
