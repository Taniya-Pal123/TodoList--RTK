const express = require('express')
const app = express()
const todoModel = require('./models/todo')
const cors = require('cors')

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.get("/todos",async (req,res)=>{
  const todos = await todoModel.find();
  res.json(todos)
});

app.post("/todos",async(req,res)=>{
  const newTodo = await todoModel.create({
    todo:req.body.todo
  })
  res.json({message: "todo is created"})
})


app.put("/todos/:id", async (req, res) => {
    const updatedTodo = await todoModel.findByIdAndUpdate(
      req.params.id,         
      { todo: req.body.todo }, 
      { new: true }           
    );

    res.json(updatedTodo);
  
});

app.put("/todos/toggle/:id", async (req, res) => {
  
    const todo = await todoModel.findById(req.params.id);
    todo.isCompleted = !todo.isCompleted;
    const updatedTodo = await todo.save();

    res.json(updatedTodo);
 
});



app.delete("/todos/:id",async(req,res)=>{
   await todoModel.findByIdAndDelete(req.params.id);
  res.json({message: "todo deleted"});
})

app.listen(3000);