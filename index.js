const dotenv = require('dotenv')
const fs = require('fs')
const routes = require('././routes/index')
dotenv.config()

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
const Hero = require('././models/Hero')
const app = express()

app.use(cors())
app.use(express.json())
app.use('/api' ,routes)


const start = async() => {
    try{
        await mongoose.connect(process.env.BD_URL)
       await Hero.deleteMany({})
        const count = await Hero.countDocuments()
       if(count === 0){
        const dataHeroes = fs.readFileSync('./index.json' , 'utf8')
        const heroes = JSON.parse(dataHeroes)
        await Hero.insertMany(heroes)
       }
        app.listen(process.env.PORT)
        console.log('MONGO CONNECT')
        console.log('SERVER GOOD WORK')
    
    }catch(e){
        throw new Error(e)
    }
}
start()