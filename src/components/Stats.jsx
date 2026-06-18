import React from 'react';

const Stats = ({ tasks, clearCompleted }) => {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  if (total === 0) return null;

  return (
    <div className="stats-container animate-fade-in">
      <div className="stats-info">
        <div className="stat-item">
          <span>Total</span>
          <span className="stat-value">{total}</span>
        </div>
        <div className="stat-item">
          <span>Completed</span>
          <span className="stat-value">{completed}</span>
        </div>
        <div className="stat-item">
          <span>Pending</span>
          <span className="stat-value">{pending}</span>
        </div>
      </div>
      
      {completed > 0 && (
        <button className="clear-btn" onClick={clearCompleted}>
          Clear Completed
        </button>
      )}
    </div>
  );
};

export default Stats;
