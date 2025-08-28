
import { useState } from 'react';

export default function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() === "") return;
    setTodos([...todos, input.trim()]);
    setInput("");
  };

  const removeTodo = (idx) => {
    setTodos(todos.filter((_, i) => i !== idx));
  };

  return (
    <div style={{ textAlign: 'center', marginTop: 50, fontFamily: 'system-ui, sans-serif' }}>
      <h1>Todo List</h1>
      <form onSubmit={addTodo} style={{ marginBottom: 20 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a new todo"
          style={{ padding: 8, width: 200 }}
        />
        <button type="submit" style={{ marginLeft: 8, padding: 8 }}>
          Add
        </button>
      </form>
      <ul style={{ listStyle: 'none', padding: 0, maxWidth: 300, margin: '0 auto' }}>
        {todos.length === 0 && <li style={{ color: '#888' }}>No todos yet!</li>}
        {todos.map((todo, idx) => (
          <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, background: '#f9f9f9', padding: 8, borderRadius: 4 }}>
            <span>{todo}</span>
            <button onClick={() => removeTodo(idx)} style={{ background: '#ff4d4f', color: '#fff', border: 'none', borderRadius: 4, padding: '4px 8px', cursor: 'pointer' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
