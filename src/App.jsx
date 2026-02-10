import { useState, useEffect } from 'react';
import Navbar from './Components/Navbar';
import { FaEdit } from 'react-icons/fa';
import { AiFillDelete } from 'react-icons/ai';
import { v4 as uuidv4 } from 'uuid';
import './index.css';

function App() {
  const [todo, setTodo] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  const [todos, setTodos] = useState([]);
  const [showFinished, setShowFinished] = useState(true);
  const [filterPriority, setFilterPriority] = useState('All');

  useEffect(() => {
    try {
      const storedTodos = JSON.parse(localStorage.getItem('todos')) || [];
      const storedShowFinished = JSON.parse(localStorage.getItem('showFinished')) ?? true;
      setTodos(storedTodos);
      setShowFinished(storedShowFinished);
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      setTodos([]);
      setShowFinished(true);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem('showFinished', JSON.stringify(showFinished));
  }, [showFinished]);

  const handleAdd = () => {
    if (todo.length <= 3) return;
    const newTodo = {
      id: uuidv4(),
      todo,
      isCompleted: false,
      priority,
      dueDate,
    };
    setTodos([...todos, newTodo]);
    setTodo('');
    setPriority('Medium');
    setDueDate('');
  };

  const handleEdit = (id) => {
    const t = todos.find((item) => item.id === id);
    if (!t) return;
    setTodo(t.todo);
    setPriority(t.priority);
    setDueDate(t.dueDate);
    setTodos(todos.filter((item) => item.id !== id));
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  const handleCheckbox = (id) => {
    const updated = todos.map((item) =>
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    );
    setTodos(updated);
  };

  const filteredTodos = todos.filter((item) => {
    const matchCompletion = showFinished || !item.isCompleted;
    const matchPriority = filterPriority === 'All' || item.priority === filterPriority;
    return matchCompletion && matchPriority;
  });

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-cover py-2 bg-center bg-no-repeat bg-[url('https://img.freepik.com/free-photo/studio-background-concept-abstract-empty-light-gradient-purple-studio-room-background-product-plain-studio-background_1258-63886.jpg')]">
        <div className="mx-3 md:container md:mx-auto my-5 rounded-xl p-5 backdrop-blur-sm bg-white/80 min-h-[80vh] md:w-[35%]">
          <h1 className="font-bold text-center text-3xl">TaskCrafter – Manage your todos at one place</h1>

          <div className="addTodo my-5 flex flex-col gap-4">
            <h2 className="text-2xl font-bold">Add a Todo</h2>
            <input
              onChange={(e) => setTodo(e.target.value)}
              value={todo}
              type="text"
              className="w-full rounded-full px-5 py-1 bg-white"
              placeholder="Enter todo..."
            />
            <div className="flex flex-col gap-2 md:flex-row">
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="rounded-md px-4 py-1"
              >
                <option value="High">🔥 High</option>
                <option value="Medium">⚡ Medium</option>
                <option value="Low">🌱 Low</option>
              </select>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="rounded-md px-4 py-1"
              />
              <button
                onClick={handleAdd}
                disabled={todo.length <= 3}
                className="bg-violet-800 hover:bg-violet-950 disabled:bg-violet-500 p-2 px-4 text-sm font-bold text-white rounded-full"
              >
                Save
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 my-4">
            <input
              id="show"
              onChange={() => setShowFinished(!showFinished)}
              type="checkbox"
              checked={showFinished}
            />
            <label htmlFor="show">Show Finished</label>

            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="ml-auto rounded-md px-2 py-1"
            >
              <option value="All">All Priorities</option>
              <option value="High">🔥 High</option>
              <option value="Medium">⚡ Medium</option>
              <option value="Low">🌱 Low</option>
            </select>
          </div>

          <div className="h-[1px] bg-black opacity-15 w-[90%] mx-auto my-2" />
          <h2 className="text-2xl font-bold mb-2">Your Todos</h2>

          <div className="todos">
            {filteredTodos.length === 0 ? (
              <div className="m-5 text-gray-600">No Todos to display</div>
            ) : (
              filteredTodos.map((item) => (
                <div
                  key={item.id}
                  className={`todo flex flex-col md:flex-row justify-between gap-2 my-3 p-2 rounded-md border ${
                    item.isCompleted ? 'bg-green-100' : 'bg-white'
                  }`}
                >
                  <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
                    <input
                      type="checkbox"
                      checked={item.isCompleted}
                      onChange={() => handleCheckbox(item.id)}
                    />
                    <div className={`text-lg ${item.isCompleted ? 'line-through text-gray-500' : ''}`}>
                      {item.todo}
                    </div>
                    <span className="text-sm font-semibold text-violet-700">({item.priority})</span>
                    <span className="text-sm text-gray-600">
                      📅 {item.dueDate ? item.dueDate : 'No due date'}
                    </span>
                  </div>
                  <div className="buttons flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(item.id)}
                      className="bg-blue-600 hover:bg-blue-800 p-2 py-1 text-sm font-bold text-white rounded-md"
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-600 hover:bg-red-800 p-2 py-1 text-sm font-bold text-white rounded-md"
                    >
                      <AiFillDelete />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;