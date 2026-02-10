const express = require('express')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const userModel = require('../models/userModel')
const verifyToken = require('../middleWare/tokenVerify')

const router = express.Router()

JWT_SICRET = process.env.JWT_SICRET

router.post('/login',async(req,res) => {
    try {
        const {email,password} = req.body;

    //email check
    const user = await userModel.findOne({email})
    if(!user){
       return res.json("user not found")
    }

    //password check
    const isPassword = await bcrypt.compare(password,user.password)
    if(!isPassword){
       return res.json("Incorrect Password")
    }

    //jwt generate
    const token = jwt.sign(
        {id:user._id,email:user.email},
        JWT_SICRET,{expiresIn:'3h'}
    )
    res.json({
        message: "Success",
        token
    })
    } catch (error) {
        res.json(error.message)
    }

    //protected route
    router.get('/home',verifyToken,(req,res) => {
        res.json({
            message:"Protected Route",
            user: req.user
        })
    })


})

module.exports = router;