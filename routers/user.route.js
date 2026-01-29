const express = require('express')
const router = express.Router()
const {authToken} = require('../middleware/auth.js')
const {registerUser, loginUser} = require('../controllers/user_control.js')

router.post('/register',registerUser)
router.post('/login',loginUser)

module.exports = router