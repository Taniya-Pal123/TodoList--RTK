const todoModel = require('../models/todo')

async function getTodos(req,res) {
     try{
    const todos = await todoModel.find();
    res.status(200).json({
        success: true,
        data: todos
    })
  } catch(err){
    res.status(500).json({
        success:false,
        message: "failed to fetch todos",
        error: err.message
    })
  }
}

async function createTodo(req,res) {
    try{
        const {todo} = req.body

        if(!todo || todo.trim() === ""){
            return res.status(400).json({
                success: false,
                message: "Todo text is required"
            })
        }
       
         const newTodo = await todoModel.create({
        todo: todo.trim()
        })
        res.status(201).json({
            success: true,
            message: "Todo created successfully",
            data: newTodo
        });
    }catch(err){
        res.status(500).json({
            success: false,
            message: "Failed to create todo",
            error: err.message
        })
    }
}

async function updatedTodo(req,res) {
      try{
     const updatedTodo = await todoModel.findByIdAndUpdate(
      req.params.id,         
      { todo: req.body.todo }, 
      { new: true, runValidators: true }           
    );

    if(!updatedTodo){
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        });
    }

    res.status(200).json({
        success: true,
        data: updatedTodo
    })
   }catch (err){
    res.status(500).json({
        success: false,
        message: "Failed to update todo",
        error: err.message
    })
   }
    
}

async function toggle(req,res){
    try{
      const todo = await todoModel.findById(req.params.id);
      if(!todo){
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        })
      }
     todo.isCompleted = !todo.isCompleted;
     const updatedTodo = await todo.save();

     res.status(200).json({
        success: true,
        data: updatedTodo
     });
    } catch(err) {
        res.status(500).json({
            success:false,
            message: "failed to toggle todo",
            error: err.message
        })
    }
 
}

async function deleteTodo(req,res){
     try{
     const deleteTodo = await todoModel.findByIdAndDelete(req.params.id);
      
     if(!deleteTodo){
        return res.status(404).json({
            success: false,
            message: "Todo not found"
        });
     }

     res.status(200).json({
        success: true,
        message: "Todo deleted successfully"
     })
    }catch (err){
        res.status(500).json({
            success: false,
            message: "failed to delete todo",
            error: err.message
        })
    }
}

module.exports = {
    getTodos,
    createTodo,
    updatedTodo,
    toggle,
    deleteTodo
}