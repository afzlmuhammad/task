import React, { useState } from "react";
import TaskList from './TaskList';
import './App.css';

function App() {
  const [task, setTask] = useState('');
  const [tasks, setTasks] = useState([]);
  const [message, setMessage] = useState('Add a task to get started!');
  const [bgColor, setBgColor] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();

    if (task.trim() !== '') {
      setTasks([...tasks, task]);
      setMessage(`Task added: ${task}!`);
      setTask('');
      setBgColor('lightblue');
    }
  };
   return (
    <div className="container mt-4">
      <h1 style={{ backgroundColor: bgColor }}>Task Planner</h1>

      <div className="card p-4 mb-4">
        <form onSubmit={handleAddTask}>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Enter task name"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <button type="submit" className="btn btn-primary">
            Add Task
          </button>
        </form>
      </div>

      <TaskList tasks={tasks} message={message} />
    </div>
  );

}


export default App;