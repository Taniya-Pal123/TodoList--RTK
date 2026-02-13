import React, { useState } from 'react';
import AddTodo from '../components/AddTodo';
import TodoList from '../components/TodoList';

import {
  useGetTodosQuery,
  useAddTodoMutation,
  useDeleteTodoMutation,
  useToggleTodoMutation,
  useEditTodoMutation
} from '../redux/api/todoApi';

const TodoPage = () => {
  const [todo, setTodo] = useState('');
  const [edit, setEdit] = useState(null);

  const { data: todos = [], isLoading } = useGetTodosQuery();
  const [addTodo] = useAddTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [toggleTodo] = useToggleTodoMutation();
  const [editTodo] = useEditTodoMutation();

  const handleSave = async () => {
    if (!todo.trim()) return;

    if (edit) {
      await editTodo({ id: edit, todo });
      setEdit(null);
    } else {
      await addTodo(todo);
    }

    setTodo('');
  };

  const handleEdit = (item) => {
    setTodo(item.todo);
    setEdit(item._id);
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="rounded-xl p-5 bg-violet-200 min-h-[80vh] md:w-1/2 mx-auto">
      <h1 className="font-bold text-center text-xl">
        iTask - Manage your todos at one place
      </h1>

      <AddTodo
        todo={todo}
        setTodo={setTodo}
        onSave={handleSave}
        isEditing={!!edit}
      />

      <h2 className="text-xl font-bold">Your todos</h2>

      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onEdit={handleEdit}
        onDelete={deleteTodo}
      />
    </div>
  );
};

export default TodoPage;
