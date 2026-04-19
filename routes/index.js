const express = require('express')
const Hero = require('../models/Hero')
const router = express.Router()

router.get('/heroes' , async(req ,res) => {
    try{
        const heroes = await Hero.find({})
        res.json(heroes)        
    }catch(e){
        throw new Error(e)
    }
})
router.get('/heroes/random' , async(req , res) => {
    try{
        const count = await Hero.countDocuments()
        const random = Math.floor(Math.random() * count)
        const data = await Hero.findOne().skip(random)
        res.json(data)
    }catch(e){
        res.status(500).json({ error: e.message });
    }

})
module.exports = router