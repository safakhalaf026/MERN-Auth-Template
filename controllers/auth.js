const express = require('express')
const router = express.Router()
const User = require('../models/user')

router.post('/sign-up', async (req,res)=>{
    try {
        res.status(200).json({msg:'registration'})
    } catch (error) {
        console.log(error)
    }
})




module.exports=router