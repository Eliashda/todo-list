import { useEffect, useState } from "react";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");

  const API_URL = "https://68f0e6fb0b966ad50034a3ee.mockapi.io/TAREFA/Criar"; 


  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Erro ao carregar tarefas:", err));
  }, []);

  const addTodo = async () => {
    if (!newTask.trim()) return;
    const newTodo = { task: newTask, completed: false };

    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTodo),
    });
    const data = await res.json();
    setTodos([...todos, data]);
    setNewTask("");
  };


  const toggleTodo = async (id, completed) => {
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed: !completed }),
    });
    setTodos(todos.map(t => (t.id === id ? { ...t, completed: !completed } : t)));
  };

  
  const deleteTodo = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    setTodos(todos.filter(t => t.id !== id));
  };

  return (
    <div style={{ maxWidth: 400, margin: "auto",}}>
      <h1>To-Do List</h1>

      <input
        value={newTask}
        onChange={e => setNewTask(e.target.value)}
        placeholder="Nova tarefa..."
      />
      <button onClick={addTodo}>Adicionar</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => toggleTodo(todo.id, todo.completed)}
            />
            <span style={{ textDecoration: todo.completed ? "line-through" : "none", marginLeft: 8, marginRight: 8 }}>
              {todo.task}
            </span>
            <button onClick={() => deleteTodo(todo.id)}>delete</button>
          </li>
        ))}
      </ul>
    </div>
    
  );
}
