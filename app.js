const express = require('express')
const app = express()
const {PORT} = require('./config/config')
require('dotenv').config()

const taskRoute = require('./routers/task.route')
const userRoute = require('./routers/user.route')

app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use('/tasks',taskRoute)
app.use('/users',userRoute)

app.listen(PORT,()=>{
    console.log('Server is on '+PORT)
})


