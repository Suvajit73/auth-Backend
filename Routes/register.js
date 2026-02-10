const express = require('express')
const bcrypt = require('bcryptjs')
const userModel = require('../models/userModel')

const router = express.Router()

router.post('/register', async(req,res) => {

    const{name,email,password} = req.body;

    const existUser = await userModel.findOne({email})

    if(existUser){
        return res.json("User Already Exist")
    }

    const hashPassword = await bcrypt.hash(password,10)
    const user = await userModel.create({
        name,
        email,
        password : hashPassword
    })

    res.json("Registration Successfull")
})



module.exports = router;