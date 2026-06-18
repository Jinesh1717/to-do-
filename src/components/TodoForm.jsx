import React, { useState } from 'react';
import { Plus } from 'lucide-react';

const TodoForm = ({ addTask }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('low');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() === '') return;
    
    addTask({
      text: text.trim(),
      priority,
      dueDate: dueDate || null
    });
    
    setText('');
    setPriority('low');
    setDueDate('');
  };

  return (
    <form className="todo-form animate-fade-in" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="task-input"
          placeholder="Enter a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button 
          type="submit" 
          className="add-btn"
          disabled={!text.trim()}
          aria-label="Add task"
        >
          <Plus size={24} />
        </button>
      </div>
      
      <div className="form-options">
        <select 
          className="option-select"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        
        <input 
          type="date" 
          className="date-input"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
        />
      </div>
    </form>
  );
};

export default TodoForm;
