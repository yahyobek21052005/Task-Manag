const fs = require('fs/promises')
const Module = require('module')
const path = require('path')
taskFilePath = path.join(__dirname,'../db/task.json')

async function createTask(req,res){
    const {title} = req.body
    if(!title){
        return res.json({message:'Title is required'})
    }
    const taskFile = await fs.readFile(taskFilePath,'utf-8')
    const tasks = await JSON.parse(taskFile)
    const newTask = {
        id: tasks.length + 1,
        title,
        completed: false
    }
    tasks.push(newTask)
    await fs.writeFile(taskFilePath,JSON.stringify(tasks))
    return res.status(200).json({message:'Task created Successfully'})
}
async function getAll(req,res){
    const taskFile = await fs.readFile(taskFilePath,'utf-8')
    const tasks = await JSON.parse(taskFile)
    res.json({tasks})
}
async function getById(req,res){
    const id = Number(req.params.id)
    const taskFile = await fs.readFile(taskFilePath,'utf-8')
    const tasks = await JSON.parse(taskFile)
    const task = tasks.find(task=>task.id === id)
    if(!task){
        return res.status(400).json({message:'No task is found with this id'})
    }
    return res.status(200).json({task})
}
async function updateTask(req,res){
    const id = Number(req.params.id)
    const {title,completed} = req.body
    const taskFile = await fs.readFile(taskFilePath,'utf-8')
    const tasks = await JSON.parse(taskFile)
    const task = tasks.find(task=>task.id === id)
    if(!task){
        return res.status(400).json({message:'No task is found with this id'})
    }
    task.title = title;
    task.completed = completed;
    await fs.writeFile(taskFilePath,JSON.stringify(tasks))
    return res.status(200).json({message:'Task updated successfully'})
}
async function deleteTask(req,res){
    const id = Number(req.params.id)
    const taskFile = await fs.readFile(taskFilePath,'utf-8')
    const tasks = await JSON.parse(taskFile)
    const index = tasks.findIndex(task=>task.id === id)
    if(index === -1){
        return res.status(400).json({message:'No task is found with this id'})
    }
    tasks.splice(index,1)
    await fs.writeFile(taskFilePath,JSON.stringify(tasks))
    return res.status(200).json({message:'Task deleted'})
}

module.exports = {createTask,getAll,updateTask,getById,deleteTask}