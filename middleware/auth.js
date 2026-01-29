const {TOKEN} = require('../config/config')
const jwt = require('jsonwebtoken')
function authToken(req,res,next){
    const authHeader = req.headers['authorization']
    console.log(authHeader)
    if(!authHeader){
        return res.status(400).json({message:'No Token is provided'})
    }
    const token = authHeader.slice(7)
    console.log(token)
    jwt.verify(token,TOKEN,(err,user)=>{
        if(err) return res.json({message:'Error'})
        next()
    })
}
module.exports = {authToken}










