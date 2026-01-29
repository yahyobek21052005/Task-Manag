const fs = require('fs/promises')
const path = require('path')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const {TOKEN} = require('../config/config')
const userFilePath = path.join(__dirname,'../db/user.json')

async function registerUser(req,res){
    const {email, password} = req.body
    if(!email || !password){
        return res.status(400).json({message:'Email and password required'})
    }
    if(password.length < 6){
        return res.status(400).json({message:'Password length must be longer than 6'})
    }
    const userFile = await fs.readFile(userFilePath,'utf-8')
    const users = JSON.parse(userFile)
    const user = users.find(user=>user.email === email)
    if(user){
        return res.status(400).json({message:'User already registered'})
    }
    const salt = await bcrypt.genSalt()
    const hashPassword = await bcrypt.hash(password,salt)
    const newUser = {
        id: users.length + 1,
        email,
        password:hashPassword,
    }
    users.push(newUser)
    await fs.writeFile(userFilePath,JSON.stringify(users))
    return res.status(200).json({message:'User registered successfully'})}

async function loginUser(req,res){
    const {email, password} = req.body
    if(!email || !password){
        return res.status(400).json({message:'Email and Password required'})
    }
    const userFile = await fs.readFile(userFilePath,'utf-8')
    const users = JSON.parse(userFile)
    const userExist = users.find(user=>user.email === email)
    if(!userExist){
        return res.status(400).json({message:'No user found'})
    }
    const match = await bcrypt.compare(password,userExist.password)
    if(!match){
        return res.json({message:'Password is incorrect'})
    }
    const jwtToken = jwt.sign({id:userExist.id},TOKEN)
    return res.status(200).json({message:'Login Successfull',token:jwtToken})
}

module.exports = {registerUser, loginUser}




//use bcrypt to compare hashed password with plain password

// You must give it a function to run later when the file is ready.

// fs.readFile('db/user.json', 'utf-8', (err, data) => {
//   // this runs later
// })
// Promise version (fs/promises)
// It gives you a “ticket” (Promise). await pauses until the ticket is done.

// const data = await fs.readFile('db/user.json', 'utf-8')
// So fs/promises is just the same file read, but packaged in a way that works with await.

// If you want, tell me “show me the exact change in my file,” and I’ll point to the lines.

