const express = require('express');
const userModel = require("../modules/user.module")
const { registerController,
    loginController} = require("../controllers/auth.controller")

const router = express.Router();

router.post("/register",registerController)
router.post("/login",loginController)

module.exports = router;
