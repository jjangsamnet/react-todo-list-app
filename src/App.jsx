import React, { useState, useEffect } from 'react';
import { Plus, Check, Trash2, LayoutList, CheckCircle2, Circle } from 'lucide-react';
import { collection, addDoc, onSnapshot, doc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import './App.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all'); // 'all', 'active', 'completed'

  useEffect(() => {
    // 1. Create a query that orders items by createdAt (descending)
    const q = query(collection(db, 'todos'), orderBy('createdAt', 'desc'));
    
    // 2. Setup real-time listener
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const todosArr = [];
      querySnapshot.forEach((doc) => {
        todosArr.push({ ...doc.data(), id: doc.id });
      });
      setTodos(todosArr);
    });

    return () => unsubscribe();
  }, []);

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;
    
    try {
      await addDoc(collection(db, 'todos'), {
        text: inputValue,
        completed: false,
        createdAt: serverTimestamp()
      });
      setInputValue('');
    } catch (error) {
      console.error("Error adding document: ", error);
    }
  };

  const toggleTodo = async (todo) => {
    try {
      const todoRef = doc(db, 'todos', todo.id);
      await updateDoc(todoRef, {
        completed: !todo.completed
      });
    } catch (error) {
      console.error("Error updating document: ", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteDoc(doc(db, 'todos', id));
    } catch (error) {
      console.error("Error deleting document: ", error);
    }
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

      {filteredTodos.length > 0 ? (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <div className="checkbox-wrapper">
                <input
                  type="checkbox"
                  className="todo-checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo)}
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
