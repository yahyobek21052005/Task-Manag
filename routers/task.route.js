const express = require('express')
const router = express.Router()

const {createTask,getAll,updateTask,getById,deleteTask} = require('../controllers/task_control.js')
const {authToken} = require('../middleware/auth.js')
router.post('/',createTask)
router.get('/',authToken,getAll)
router.put('/:id',authToken,updateTask)
router.post('/:id',authToken,getById)
router.delete('/:id',authToken,deleteTask)

module.exports = router