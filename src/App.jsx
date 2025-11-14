import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Check, X, Plus } from 'lucide-react';

import Header from './components/Header';
import Statistics from './components/Statistics';
import AddTodoForm from './components/AddTodoForm';
import TodoList from './components/TodoList';
import EducationalFooter from './components/EducationalFooter';
import Filter from './components/FilterButtons';

// ❌ REMOVA ESTAS LINHAS:
// @import './App.css';
// import styles from './Statistics.module.css';

function App() {
  // Estados
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [priority, setPriority] = useState('média');
  const [filter, setFilter] = useState('todas');

  // useEffect - Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // useEffect - Salvar no localStorage
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem('todos', JSON.stringify(todos));
    }
  }, [todos]);

  // Handlers
  const handleAddTodo = () => {
    if (inputText.trim()) {
      const newTodo = {
        id: Date.now(),
        text: inputText,
        completed: false,
        priority: priority,
        createdAt: new Date().toISOString()
      };
      setTodos([...todos, newTodo]);
      setInputText('');
      setPriority('média');
    }
  };

  const handleToggle = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDelete = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEdit = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  // Lógica de filtro
  const filteredTodos = todos.filter(todo => {
    if (filter === 'ativas') return !todo.completed;
    if (filter === 'concluídas') return todo.completed;
    return true;
  });

  // Estatísticas
  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <Header />
        
        <Statistics 
          total={stats.total}
          completed={stats.completed}
          active={stats.active}
        />

        <AddTodoForm
          inputText={inputText}
          onInputChange={(e) => setInputText(e.target.value)}
          priority={priority}
          onPriorityChange={(e) => setPriority(e.target.value)}
          onAddTodo={handleAddTodo}
          filter={filter}
          onFilterChange={setFilter}
        />

        <TodoList
          todos={filteredTodos}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}
        />

        <EducationalFooter />
      </div>
    </div>
  );
}

export default App;