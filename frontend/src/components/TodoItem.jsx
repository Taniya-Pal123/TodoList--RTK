const TodoItem = ({ item, onToggle, onEdit, onDelete }) => {
  return (
    <div className='todo flex my-3 justify-between'>
      <div className='flex gap-5'>
        <input
          type="checkbox"
          checked={item.isCompleted}
          onChange={() => onToggle(item._id)}
        />

        <div className={item.isCompleted ? "line-through" : ""}>
          {item.todo}
        </div>
      </div>

      <div className='buttons flex'>
        <button
          onClick={() => onEdit(item)}
          className='bg-violet-600 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-2'
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(item._id)}
          className='bg-violet-600 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-2'
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TodoItem;
