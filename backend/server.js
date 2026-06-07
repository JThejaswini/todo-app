const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/todoapp")
    .then(() => {
        console.log("DB connected..!");
    })
    .catch((err) => {
        console.log(err);
    });

const taskschema = new mongoose.Schema({
    title: String,
    completed: {
        type: Boolean,
        default: false
    },
    userId: String,
    dueDate : Date
});

const task = mongoose.model("task", taskschema);

const userschema = new mongoose.Schema({
    username: String,
    password: String
});

const user = mongoose.model("user", userschema);

app.post("/signup", async (req, res) => {
    const username = req.body.username.trim();
    const password = req.body.password;
    const check = await user.findOne({ username });
    if (check) {
        res.json({
            message: "Username already exists"
        });
    }
    else {
        const User = new user({
            username, password
        });
        await User.save();
        res.json({
            message: "User created"
        });
    }
});

app.post("/login", async (req, res) => {
    const username = req.body.username.trim();
    const password = req.body.password;
    const check = await user.findOne({ username, password });
    if (check) {
        const id = check._id;
        res.json({
            userId: id,
            message: "Login successful"
        });
    }
    else {
        res.json({
            message: "Invalid credentials"
        });
    }
});

app.get("/tasks", async (req, res) => {
    const id = req.query.userId;
    const tasks = await task.find({ userId: id });
    if (tasks.length > 0) {
        res.json({ tasks });
    }
    else {
        res.json({
            message: "No tasks found"
        });
    }
});

app.post("/tasks", async (req, res) => {
    const id = req.body.userId;
    if(req.body.title.trim().length == 0){
        res.json({
            message: "Title cannot be empty"
        });
        return;
    }
    const newTask = new task({
        title: req.body.title,
        userId: id,
        dueDate: req.body.dueDate
    });
    await newTask.save();
    res.json({
        message: "Task added"
    });
});

app.delete("/tasks/:id", async (req, res) => {
    const id = req.params.id;
    await task.findByIdAndDelete(id);
    res.json({
        message: "Task deleted"
    });
});

app.put("/tasks/:id", async (req, res) => {
    const id = req.params.id;
    const taskitem = await task.findById(id);
    if(taskitem){
        taskitem.completed = !taskitem.completed;
        await taskitem.save();
        res.json(taskitem);
    }
    else{
        res.json({message : "Task not found"});
    }
});

app.put("/tasks/:id/edit", async (req, res) => {
    const id = req.params.id;
    const newtitle = req.body.title.trim();
    const taskitem = await task.findById(id);
    if(taskitem){
        if(newtitle.length > 0){
            taskitem.title = newtitle;
            taskitem.dueDate = req.body.dueDate;
            await taskitem.save();
            res.json({message : "Task updated"});
        }
        else{
            res.json({message : "Title cannot be empty"});
        }
    }
    else{
        res.json({message : "Task not found"});
    }
});

app.listen(5000, () => {
    console.log("Server running successfully..!");
});