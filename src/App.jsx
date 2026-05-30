import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MainPage from './pages/MainPage';
import AboutPage from './pages/AboutPage';
import TaskDetailPage from './pages/TaskDetailPage';
import './index.css';
import './App.css';

const API_URL = 'http://localhost:3001/tasks';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error('Ошибка загрузки данных:', err));
  }, []);

  const handleAddTask = (taskData) => {
    const nextId = tasks.length > 0 ? Math.max(...tasks.map(t => parseInt(t.id))) + 1 : 1;
    const newTask = { ...taskData, id: nextId.toString() };

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newTask)
    })
      .then((res) => res.json())
      .then((savedTask) => setTasks([...tasks, savedTask]))
      .catch((err) => console.error('Ошибка добавления:', err));
  };


  const handleUpdateTask = (id, updatedData) => {
    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    })
      .then((res) => res.json())
      .then((savedTask) => {
        setTasks(tasks.map((t) => (t.id === id ? savedTask : t)));
      })
      .catch((err) => console.error('Ошибка обновления задачи:', err));
  };

  const handleDeleteTask = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => setTasks(tasks.filter((task) => task.id !== id)))
      .catch((err) => console.error('Ошибка удаления:', err));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route 
          path="/" 
          element={<MainPage tasks={tasks} onAddTask={handleAddTask} onDeleteTask={handleDeleteTask} />} 
        />
        <Route path="/about" element={<AboutPage />} />
        <Route 
          path="/task/:id" 
          element={
            <TaskDetailPage 
              tasks={tasks} 
              onDeleteTask={handleDeleteTask} 
              onUpdateTask={handleUpdateTask} 
            />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;