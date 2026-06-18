import React, { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, Edit2, Trash2, GripVertical, Save, X } from 'lucide-react';
import { format, isPast, isToday, parseISO } from 'date-fns';

const TodoItem = ({ task, toggleComplete, deleteTask, editTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 1,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    if (editText.trim() === '') return;
    editTask(task.id, editText.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const renderDueDate = () => {
    if (!task.dueDate) return null;
    const date = parseISO(task.dueDate);
    const overdue = isPast(date) && !isToday(date) && !task.completed;
    
    return (
      <span className={`due-date ${overdue ? 'overdue' : ''}`}>
        {format(date, 'MMM d, yyyy')}
      </span>
    );
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style} 
      className={`todo-item ${task.completed ? 'completed' : ''} animate-fade-in`}
    >
      <div className="drag-handle" {...attributes} {...listeners}>
        <GripVertical size={20} />
      </div>
      
      <div className="checkbox-wrapper" onClick={() => toggleComplete(task.id)}>
        <div className={`checkbox-custom ${task.completed ? 'checked' : ''}`}>
          {task.completed && <Check size={14} />}
        </div>
      </div>
      
      <div className="todo-content">
        {isEditing ? (
          <div className="input-group" style={{ margin: 0 }}>
            <input
              type="text"
              className="task-input"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
              style={{ padding: '0.5rem 1rem' }}
            />
          </div>
        ) : (
          <span className="todo-text">{task.text}</span>
        )}
        
        <div className="todo-meta">
          <span className={`priority-badge priority-${task.priority}`}>
            {task.priority}
          </span>
          {renderDueDate()}
        </div>
      </div>
      
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button className="action-btn edit" onClick={handleSave} aria-label="Save">
              <Save size={18} />
            </button>
            <button className="action-btn" onClick={handleCancel} aria-label="Cancel">
              <X size={18} />
            </button>
          </>
        ) : (
          <>
            <button className="action-btn edit" onClick={() => setIsEditing(true)} aria-label="Edit">
              <Edit2 size={18} />
            </button>
            <button className="action-btn delete" onClick={() => deleteTask(task.id)} aria-label="Delete">
              <Trash2 size={18} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TodoItem;
