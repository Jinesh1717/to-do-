import React, { useState, useEffect, useMemo } from 'react';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, sortableKeyboardCoordinates } from '@dnd-kit/sortable';
import Confetti from 'react-confetti';
import { v4 as uuidv4 } from 'uuid';

import Header from './components/Header';
import TodoForm from './components/TodoForm';
import Filter from './components/Filter';
import TodoList from './components/TodoList';
import Stats from './components/Stats';
import './App.css';

function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('todo-tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });
  
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('todo-theme-dark');
    return saved === 'true';
  });
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
    
    // Check for confetti: > 0 tasks and all completed
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      setShowConfetti(true);
      const timer = setTimeout(() => setShowConfetti(false), 5000);
      return () => clearTimeout(timer);
    } else {
      setShowConfetti(false);
    }
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('todo-theme-dark', darkMode);
    if (darkMode) {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }, [darkMode]);

  const addTask = ({ text, priority, dueDate }) => {
    const newTask = {
      id: uuidv4(),
      text,
      completed: false,
      priority,
      dueDate,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [newTask, ...prev]);
  };

  const toggleComplete = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, isDeleting: true } : task
    ));
    
    // Allow animation to play before actual removal
    setTimeout(() => {
      setTasks(prev => prev.filter(task => task.id !== id));
    }, 300);
  };

  const editTask = (id, newText) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  };

  // Drag and drop configuration
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (active.id !== over.id) {
      setTasks((items) => {
        const oldIndex = items.findIndex(i => i.id === active.id);
        const newIndex = items.findIndex(i => i.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };

  // Filtering and Searching
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      // Don't show tasks marked for deletion
      if (task.isDeleting) return false;
      
      // Apply search query
      if (searchQuery && !task.text.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Apply status filter
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true;
    });
  }, [tasks, filter, searchQuery]);

  return (
    <div className="app-container">
      {showConfetti && <Confetti recycle={false} numberOfPieces={500} />}
      
      <div className="glass-panel">
        <Header darkMode={darkMode} setDarkMode={setDarkMode} />
        
        <TodoForm addTask={addTask} />
        
        <Filter 
          filter={filter} 
          setFilter={setFilter} 
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
        />
        
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <TodoList 
            tasks={filteredTasks} 
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        </DndContext>
        
        <Stats tasks={tasks} clearCompleted={clearCompleted} />
      </div>
      
      <footer className="footer">
        <p>Built with React <span>❤️</span></p>
      </footer>
    </div>
  );
}

export default App;
