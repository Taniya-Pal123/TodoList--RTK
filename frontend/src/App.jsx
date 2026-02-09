import React, { useState } from 'react'
import Navbar from './components/Navbar'
import {
  useGetTodosQuery, useAddTodoMutation, useDeleteTodoMutation, useToggleTodoMutation,useEditTodoMutation
} from './redux/api/todoApi'

const App = () => {
  const [todo, setTodo] = useState('')
  const [edit, setEdit] = useState(null);


  const { data: todos = [], isLoading } = useGetTodosQuery()
  const [addTodo] = useAddTodoMutation()
  const [deleteTodo] = useDeleteTodoMutation()
  const [toggleTodo] = useToggleTodoMutation()
  const [editTodo] = useEditTodoMutation();
  

  const handleAdd = async () => {
    if(edit){
      if(!todo.trim()) return
      await editTodo({id: edit,todo});
      setEdit(null)
    }else{
    await addTodo(todo);
    }
    setTodo('');
  }

  if (isLoading) return <p>Loading...</p>

  return (
    <>
      <Navbar />

      <div className=" mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-200 min-h-[80vh] md:w-1/2">
        <h1 className='font-bold text-center text-xl'>iTask - Manage your todos at one place</h1>
        <div className="addTodo my-5 flex flex-col gap-4">
          
          <h2 className='text-lg font-bold'>Add a todo</h2>
          <input
            type="text"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className='w-full rounded-lg px-5 py-1 bg-white'
          />
          <button
            onClick={handleAdd}
            className='bg-violet-600 hover:bg-violet-800 disabled:bg-violet-700 p-2 py-1 text-sm font-bold text-white rounded-md '
          >
            Save
          </button>
        </div>

        <h2 className='text-xl font-bold'>Your todos</h2>

        {todos.length === 0 && <div className='m-5'>No todos to display</div>}

        {todos.map((item) => (
          <div key={item._id} className='todo flex  my-3 justify-between'>
            <div className='flex gap-5 '>
              <input
                type="checkbox"
                checked={item.isCompleted}
                onChange={() => toggleTodo(item._id)}
              />
              <div className={item.isCompleted ? "line-through" : ""}>
                {item.todo}
              </div>
            </div>

            <div className='buttons flex h-full'>
             <button
                onClick={() => {setTodo(item.todo);
                  setEdit(item._id);
                }}
                className='bg-violet-600 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-2'
              >
                Edit
              </button>

              <button
                onClick={() => deleteTodo(item._id)}
                className='bg-violet-600 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-2'
              >
                Delete
              </button>

              
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default App