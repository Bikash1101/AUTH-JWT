const express = require("express");
const { route, response } = require("../app");
const userModel = require("../models/user.model");
const jwt = require('jsonwebtoken')


const router = express.Router();


router.post('/register', async (req, res) => {
    const { username, password } = req.body

    const isUser = await userModel.findOne({
        username
    })
    if (isUser) {
        return res.status(409).json({
            message: "User Already Exist"
        })
    }
    const user = await userModel.create({ username, password })

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)

    res.cookie("token", token)

    res.status(201).json({
        message: "User registerd successfully",
        user
    })
})


router.get('/user', async (req, res) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not found for this user"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.find({
            _id: decoded.id
        })

        return res.status(200).json({
            message: "User data fetched successfully",
            user
        })

    } catch (error) {
        res.status(401).json({
            message : "Unauthorized Token access"
        })
    }

})


router.post('/login' , async (req , res)=>{
    const {username , password} = req.body 

    const user = await userModel.findOne({username})

    if(!user){
        return res.status(404).json({
            message: "User Not Found"
        })
    }

    const isPasswordValid = user.password === password

    if(!isPasswordValid){
        return res.status(401).json({
            message: "Incorrect Password"
        })
    }
    const token = jwt.sign({id:user._id}, process.env.JWT_SECRET)

    res.cookie("token" , token,{
        expires: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
    })
    res.status(200).json({
        message: "User Logged in successfully",
        user
    })
})


router.post('/logout', async (req , res)=>{
    res.clearCookie("token")
    

    res.status(200).json({
        message: "User Logged out successfully"
    })
})

module.exports = router;