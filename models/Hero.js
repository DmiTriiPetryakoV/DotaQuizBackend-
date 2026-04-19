const mongoose = require('mongoose')

const HeroSchema = new mongoose.Schema({
    name: String,
    gender: String,
    primary_attribute: String,
    attack_range: String,      
    release_date: Number,     
    complexity: Number,
    icon: { type: String, default: 'https://img.freepik.com/free-icon/dota-2_318-358503.jpg' } 
})
const Hero = mongoose.model('Hero', HeroSchema)
module.exports = Hero