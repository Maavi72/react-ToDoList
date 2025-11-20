import { useState, useEffect } from "react";

export default function App() {
  const [todolist, setToDoList] = useState(() => {
    // Load todos from LocalStorage on first render
    const saved = localStorage.getItem("todolist");
    return saved ? JSON.parse(saved) : [];
  });
  const [editIndex, setEditIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  // Save todos to LocalStorage whenever they change
  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todolist));
  }, [todolist]);

  const addTodo = (e) => {
    e.preventDefault();
    let value = e.target.toname.value.trim();
    if (value === "") return;
    if (todolist.includes(value)) {
      alert("Already Exists");
      return;
    }
    setToDoList([...todolist, value]);
    e.target.reset();
  };

  const deleteTodo = (index) => {
    setToDoList(todolist.filter((_, i) => i !== index));
  };

  const startEdit = (index) => {
    setEditIndex(index);
    setEditValue(todolist[index]);
  };

  const saveEdit = () => {
    if (editValue.trim() === "") return;
    let updated = [...todolist];
    updated[editIndex] = editValue;
    setToDoList(updated);
    setEditIndex(null);
    setEditValue("");
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-center text-4xl font-bold mb-6 tracking-wide">
        TO DO LIST
      </h1>

      <form
        onSubmit={addTodo}
        className="flex gap-2 mb-6 justify-center max-w-md mx-auto"
      >
        <input
          type="text"
          name="toname"
          placeholder="Enter todo"
          className="border p-2 flex-1 rounded shadow-sm bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 active:scale-95 transition-all">
          Add
        </button>
      </form>

      <div className="max-w-md mx-auto bg-gray-800 p-5 rounded-xl shadow-lg">
        {todolist.length === 0 ? (
          <p className="text-center text-gray-400">No Todos Yet</p>
        ) : (
          todolist.map((todo, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b border-gray-700 p-3 mb-3 rounded-lg hover:bg-gray-700 transition-all"
            >
              {editIndex === index ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="border p-1 flex-1 mr-2 rounded bg-gray-900 text-white outline-none"
                  autoFocus
                />
              ) : (
                <p className="flex-1 text-gray-200">{todo}</p>
              )}

              {editIndex === index ? (
                <button
                  onClick={saveEdit}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 active:scale-95 transition-all mr-2"
                >
                  Save
                </button>
              ) : (
                <button
                  onClick={() => startEdit(index)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 active:scale-95 transition-all mr-2"
                >
                  Edit
                </button>
              )}

              <button
                onClick={() => deleteTodo(index)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 active:scale-95 transition-all"
              >
                Del
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
