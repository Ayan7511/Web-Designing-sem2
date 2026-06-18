import React, { useState, useEffect } from 'react';

export default function App() {
  // Load initial items from local storage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');

  // Automatically save to local storage when tasks change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    // Add new task
    setTodos([...todos, { text: input, completed: false, id: Date.now() }]);
    setInput('');
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (e, id) => {
    e.preventDefault(); // Prevents normal right-click menu
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Smart To-Do List</h1>
        <p style={styles.hint}>Left-click to complete. Right-click to delete.</p>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your task..."
            style={styles.input}
          />
        </form>

        <ul style={styles.list}>
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => toggleComplete(todo.id)}
              onContextMenu={(e) => deleteTodo(e, todo.id)}
              style={{
                ...styles.item,
                textDecoration: todo.completed ? 'line-through' : 'none',
                color: todo.completed ? '#b91c1c' : '#374151',
                backgroundColor: todo.completed ? '#fee2e2' : '#f9fafb'
              }}
            >
              {todo.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '90vh', fontFamily: 'sans-serif', backgroundColor: '#f3f4f6' },
  card: { background: '#fff', padding: '30px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', width: '350px' },
  title: { margin: '0 0 5px 0', fontSize: '24px', color: '#111827', textAlign: 'center' },
  hint: { margin: '0 0 20px 0', fontSize: '12px', color: '#6b7280', textAlign: 'center' },
  form: { marginBottom: '20px' },
  input: { width: '100%', padding: '12px', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '1 inn6px', outline: 'none', boxSizing: 'border-box' },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  item: { padding: '12px', borderRadius: '8px', marginBottom: '8px', cursor: 'pointer', transition: 'all 0.2s', border: '1px solid #e5e7eb', fontSize: '16px', wordBreak: 'break-word' }
};
