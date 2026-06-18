import React from 'react';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { LayoutList } from 'lucide-react';
import TodoItem from './TodoItem';

const TodoList = ({ tasks, toggleComplete, deleteTask, editTask }) => {
  if (tasks.length === 0) {
    return (
      <div className="empty-state animate-fade-in">
        <LayoutList size={64} className="empty-icon" />
        <h3>No tasks found</h3>
        <p>You're all caught up! Enjoy your day or add a new task.</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      <SortableContext items={tasks.map(t => t.id)} strategy={verticalListSortingStrategy}>
        {tasks.map((task) => (
          <TodoItem 
            key={task.id} 
            task={task} 
            toggleComplete={toggleComplete}
            deleteTask={deleteTask}
            editTask={editTask}
          />
        ))}
      </SortableContext>
    </div>
  );
};

export default TodoList;
