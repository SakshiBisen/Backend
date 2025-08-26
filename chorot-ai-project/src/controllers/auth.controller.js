const userModel = require("../modules/user.module");
const jwt = require("jsonwebtoken");
const bcrypt  = require("bcryptjs");

async function registerController(req, res) {
  try {
    const { username, password } = req.body;

    // Check if user exists
    const isUserAlreadyExists = await userModel.findOne({ username });
    if (isUserAlreadyExists) {
      return res.status(400).json({
        message: "User already exists"
      });
    }

    // Create user
    const user = await userModel.create({ username, password: await bcrypt.hash(password,10) });

    // Generate JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);

    // Set token in cookie
    res.cookie("token", token);

    // Respond with user data
    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        password: user.password  // ⚠️ REMOVE this in production!
      }
    });

  } catch (error) {
    console.error("Register Error:", error);
    res.status(500).json({
      message: "Registration failed",
      error: error.message
    });
  }
}



async function loginController(req,res){
    const {username,password} = req.body;

    const user = await userModel.findOne({
        username
    })

    if(!user){
        return res.status(400).json({message:"User not found"})
    }

    const isPasswordValid = await bcrypt.compare(password,user.password)

    if(!isPasswordValid ){
         return res.status(400).json({message:"Invalid password"})
    }
    const token = jwt.sign({ id:user._id}, process.env.JWT_SECRET)
    res.cookie("token",token);

    res.status(200).json({
        message: "User loggen in successfully",
        user:{
            username: user.username,
            id: user._id
        }
    })
}

module.exports = {
    registerController,
    loginController
}
