const AddTodo = ({ todo, setTodo, onSave, isEditing }) => {
  return (
    <div className="addTodo my-5 flex flex-col gap-4">
      <h2 className='text-lg font-bold'>
        {isEditing ? "Edit todo" : "Add a todo"}
      </h2>

      <input
        type="text"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        className='w-full rounded-lg px-5 py-1 bg-white'
      />

      <button
        onClick={onSave}
        className='bg-violet-600 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md'
      >
        {isEditing ? "Update" : "Save"}
      </button>
    </div>
  );
};

export default AddTodo;
