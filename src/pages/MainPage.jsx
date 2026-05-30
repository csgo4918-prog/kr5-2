import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function MainPage({ tasks, onAddTask, onDeleteTask }) {
  const navigate = useNavigate();
  
 
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('normal');
  const [errors, setErrors] = useState({});

  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!title.trim()) newErrors.title = '*Укажите название';
    if (!description.trim()) newErrors.description = '*Укажите описание';
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onAddTask({ title, description, priority });
    setTitle('');
    setDescription('');
    setPriority('normal');
    setErrors({});
  };


  const filteredTasks = tasks.filter((task) => {
    if (activeFilter === 'all') return true;
    return task.priority === activeFilter;
  });

  return (
    <div className="container">
      <header className="main-header">
        <div>
          <h1 className="main-title">Задачи</h1>
          <h2 className="sub-title">Список задач</h2>
        </div>
        
    
        <div className="filter-wrapper" style={{ position: 'relative' }}>
          <button 
            className="filter-btn" 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            Фильтры <span>▼</span>
          </button>
          
          {isFilterOpen && (
            <div className="filter-dropdown" style={{
              position: 'absolute',
              top: '100%',
              right: 0,
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              borderRadius: '8px',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
              zIndex: 10,
              minWidth: '150px',
              marginTop: '5px',
              overflow: 'hidden'
            }}>
              <button 
                onClick={() => { setActiveFilter('all'); setIsFilterOpen(false); }}
                style={{ width: '100%', padding: '10px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', borderBottom: '1px solid #eee', fontWeight: activeFilter === 'all' ? 'bold' : 'normal' }}
              >
                All
              </button>
              <button 
                onClick={() => { setActiveFilter('high'); setIsFilterOpen(false); }}
                style={{ width: '100%', padding: '10px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', borderBottom: '1px solid #eee', color: '#ff4d4d', fontWeight: activeFilter === 'high' ? 'bold' : 'normal' }}
              >
                High
              </button>
              <button 
                onClick={() => { setActiveFilter('middle'); setIsFilterOpen(false); }}
                style={{ width: '100%', padding: '10px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', borderBottom: '1px solid #eee', color: '#ffa500', fontWeight: activeFilter === 'middle' ? 'bold' : 'normal' }}
              >
                Middle
              </button>
              <button 
                onClick={() => { setActiveFilter('normal'); setIsFilterOpen(false); }}
                style={{ width: '100%', padding: '10px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'center', color: '#2ed573', fontWeight: activeFilter === 'normal' ? 'bold' : 'normal' }}
              >
                Normal
              </button>
            </div>
          )}
        </div>
      </header>

      
      <div className="grid-tasks">
        {filteredTasks.map((task) => (
          <div key={task.id} className="task-card">
            <div className="task-card-content">
         
              <span className={`priority-badge priority-${task.priority}`}>
                {task.priority === 'high' ? 'High' : task.priority === 'middle' ? 'Middle' : 'Normal'}
              </span>
              <h3>№{task.id} {task.title}</h3>
              <p>{task.description}</p>
            </div>

            <div className="card-buttons">
              <button className="btn-card" onClick={() => navigate(`/task/${task.id}`)}>Открыть</button>
              <button className="btn-card" onClick={() => navigate(`/task/${task.id}`)}>Изменить</button>
              <button className="btn-card" onClick={() => onDeleteTask(task.id)}>Удалить</button>
            </div>
          </div>
        ))}
        
        {filteredTasks.length === 0 && (
          <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#777', marginTop: '20px' }}>
            No tasks found with this priority
          </p>
        )}
      </div>

  
      <section className="form-section">
        <h2 className="sub-title" style={{ marginBottom: '25px' }}>Форма добавления</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-inputs-row">
            
            <div className="input-group">
              <input 
                type="text" 
                placeholder="Название" 
                className="input-field"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
              {errors.title && <span className="error-text">{errors.title}</span>}
            </div>

            <div className="input-group">
              <input 
                type="text" 
                placeholder="Описание" 
                className="input-field"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
              {errors.description && <span className="error-text">{errors.description}</span>}
            </div>

            <div className="input-group priority-group">
              <div className="priority-selector">
                <span className="priority-title-text">Приоритет:</span>
                <div className="priority-labels-container">
                  <input 
                    type="radio" id="p-normal" name="priority" value="normal" 
                    checked={priority === 'normal'} onChange={() => setPriority('normal')}
                    className="priority-radio"
                  />
                  <label htmlFor="p-normal" className="priority-label label-normal">Normal</label>

                  <input 
                    type="radio" id="p-middle" name="priority" value="middle" 
                    checked={priority === 'middle'} onChange={() => setPriority('middle')}
                    className="priority-radio"
                  />
                  <label htmlFor="p-middle" className="priority-label label-middle">Middle</label>

                  <input 
                    type="radio" id="p-high" name="priority" value="high" 
                    checked={priority === 'high'} onChange={() => setPriority('high')}
                    className="priority-radio"
                  />
                  <label htmlFor="p-high" className="priority-label label-high">High</label>
                </div>
              </div>
            </div>

          </div>
          <button type="submit" className="btn-submit">Создать задачу</button>
        </form>
      </section>
    </div>
  );
}

export default MainPage;