import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, LayoutList, CheckCircle2, Circle } from 'lucide-react';
import './App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      return JSON.parse(saved);
    } else {
      return [
        { id: 1, text: 'Clean up the house', completed: false },
        { id: 2, text: 'Attend team meeting', completed: true },
        { id: 3, text: 'Finish React coding task', completed: false }
      ];
    }
  });
  
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      completed: false
    };
    
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1 className="todo-title">Task Master</h1>
        <p className="todo-subtitle">Stay organized, stay focused.</p>
      </div>

      <form onSubmit={handleAddTodo} className="todo-input-wrapper">
        <input
          type="text"
          className="todo-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button 
          type="submit" 
          className="add-btn"
          disabled={!inputValue.trim()}
          aria-label="Add task"
        >
          <Plus size={24} />
        </button>
      </form>

      {todos.length > 0 && (
        <div className="filters">
          <button 
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            Active
          </button>
          <button 
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
        </div>
      )}

      {filteredTodos.length > 0 ? (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  id={`todo-${todo.id}`}
                />
                <div className="checkbox-custom">
                  <Check className="check-icon" strokeWidth={3} />
                </div>
              </div>
              <label htmlFor={`todo-${todo.id}`} className="todo-text">
                {todo.text}
              </label>
              <button 
                className="delete-btn" 
                onClick={() => deleteTodo(todo.id)}
                aria-label="Delete task"
              >
                <Trash2 size={20} />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty-state">
          {filter === 'completed' ? (
            <>
              <CheckCircle2 className="empty-icon" size={48} />
              <p>No completed tasks yet.</p>
            </>
          ) : filter === 'active' ? (
            <>
              <Circle className="empty-icon" size={48} />
              <p>No active tasks! You are all caught up.</p>
            </>
          ) : (
            <>
              <LayoutList className="empty-icon" size={48} />
              <p>Your to-do list is empty. Add a task to get started!</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
