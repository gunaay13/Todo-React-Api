import { useEffect, useState } from "react";

function App() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/todos")
      .then(res => res.json())
      .then(data => setList(data.todos)); 
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 flex flex-col">
        <h1 className="text-3xl font-extrabold text-center mb-5 text-purple-600">
          ToDo List
        </h1>

        <ul className="space-y-3 max-h-96 overflow-y-auto pr-2">
          {list.map((item) => (
            <li
              key={item.id}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all cursor-pointer ${
                item.completed
                  ? "bg-green-100 text-gray-700 line-through"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              <span>{item.todo}</span>
              {item.completed && (
                <span className="text-green-600 font-bold text-lg">✓</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;

