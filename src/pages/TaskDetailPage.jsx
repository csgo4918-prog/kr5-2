import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import trashIcon from '../assets/Vector.png';
import editIcon from '../assets/Vector (1).png';

function TaskDetailPage({ tasks, onDeleteTask, onUpdateTask }) {
  const { id } = useParams();
  const navigate = useNavigate();


  const task = tasks?.find((t) => t.id.toString() === id.toString());

 
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editPriority, setEditPriority] = useState('normal');


  useEffect(() => {
    if (task) {
      setEditTitle(task.title);
      setEditDescription(task.description);
      setEditPriority(task.priority || 'normal');
    }
  }, [task]);

  if (!task) {
    return (
      <div className="container">
        <button className="btn-back-link" onClick={() => navigate('/')}>&lt; Назад</button>
        <h3 style={{ marginTop: '20px' }}>Задача загружается или не найдена...</h3>
      </div>
    );
  }

  const handleDelete = () => {
    onDeleteTask(task.id);
    navigate('/'); 
  };

  const handleSave = () => {
    if (!editTitle.trim() || !editDescription.trim()) return;

   
    onUpdateTask(task.id, {
      id: task.id,
      title: editTitle,
      description: editDescription,
      priority: editPriority
    });

    setIsEditing(false); 
  };

  return (
    <div className="container">
      <div className="detail-layout">
        <div className="detail-card-extended">
          
          <button className="btn-back-link" onClick={() => navigate('/')}>
            &lt; Назад
          </button>

          {isEditing ? (
          
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', width: '100%' }}>
              <input 
                type="text" 
                className="input-field" 
                value={editTitle} 
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Название задачи"
              />
              
              <textarea 
                className="input-field" 
                style={{ height: '100px', borderRadius: '20px', resize: 'none', paddingTop: '10px' }}
                value={editDescription} 
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Описание задачи"
              />

              <div className="priority-selector" style={{ width: '100%' }}>
                <span className="priority-title-text">Приоритет:</span>
                <div className="priority-labels-container">
                  <input 
                    type="radio" id="edit-p-normal" name="edit-priority" value="normal" 
                    checked={editPriority === 'normal'} onChange={() => setEditPriority('normal')}
                    className="priority-radio"
                  />
                  <label htmlFor="edit-p-normal" className="priority-label label-normal">Normal</label>

                  <input 
                    type="radio" id="edit-p-middle" name="edit-priority" value="middle" 
                    checked={editPriority === 'middle'} onChange={() => setEditPriority('middle')}
                    className="priority-radio"
                  />
                  <label htmlFor="edit-p-middle" className="priority-label label-middle">Middle</label>

                  <input 
                    type="radio" id="edit-p-high" name="edit-priority" value="high" 
                    checked={editPriority === 'high'} onChange={() => setEditPriority('high')}
                    className="priority-radio"
                  />
                  <label htmlFor="edit-p-high" className="priority-label label-high">High</label>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '15px', marginTop: '10px' }}>
                <button className="btn-card" style={{ flex: 1, padding: '12px' }} onClick={handleSave}>
                  Сохранить
                </button>
                <button className="btn-card" style={{ flex: 1, padding: '12px', borderColor: 'red' }} onClick={() => setIsEditing(false)}>
                  Отмена
                </button>
              </div>
            </div>
          ) : (
         
            <>
              <div className="detail-card-header">
                <h3 className="detail-card-title">№{task.id} {task.title}</h3>
                <span className={`priority-badge-inline priority-${task.priority}`}>
                  {task.priority === 'high' ? 'High' : task.priority === 'middle' ? 'Middle' : 'Normal'}
                </span>
              </div>

              <p className="detail-card-text">{task.description}</p>
              <span className="purple-dots">...</span>

              <div className="detail-card-footer">
                <button className="icon-btn" onClick={handleDelete} title="Удалить задачу">
                  <img src={trashIcon} alt="Удалить" />
                </button>
                <button className="icon-btn" onClick={() => setIsEditing(true)} title="Редактировать задачу">
                  <img src={editIcon} alt="Редактировать" />
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}

export default TaskDetailPage;