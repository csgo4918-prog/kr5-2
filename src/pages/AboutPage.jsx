import React from 'react';
import { useNavigate } from 'react-router-dom';
import bananaImg from '../assets/banana.png'; 

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="about-hero-section">
        <div className="about-hero-content">
          <p className="about-hero-text">
            Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день — легко, удобно и без лишнего хаоса.
          </p>
          <button className="about-hero-btn" onClick={() => navigate('/')}>
            перейти к задачам
          </button>
        </div>

        <div className="about-image-container">
          <img 
            src={bananaImg} 
            alt="Task Manager Illustration" 
            className="about-main-img" 
          />
        </div>
      </div>

      <div className="values-section">
        <h2 className="values-main-title">Наши ценности</h2>
        <p className="values-main-subtitle">
          Коротко и ясно о том, что делает наше приложение удобным, полезным и незаменимым для вашего ежедневного планирования.
        </p>

        <div className="values-grid">
          <div className="value-item">
            <span className="value-number">01.</span>
            <h4 className="value-title">Просто и эффективно</h4>
            <p className="value-description">
              Наше приложение объединяет удобство и мощный функционал: создавайте задачи, отмечайте выполненные и управляйте своим временем.
            </p>
          </div>
          <div className="value-item">
            <span className="value-number">02.</span>
            <h4 className="value-title">Умный трекинг</h4>
            <p className="value-description">
              Система отслеживания помогает видеть прогресс, контролировать привычки и структуру дня в одном месте.
            </p>
          </div>
          <div className="value-item">
            <span className="value-number">03.</span>
            <h4 className="value-title">Современный дизайн</h4>
            <p className="value-description">
              Интерфейс, который идеально смотрится и работает на любом устройстве — понятно, аккуратно и приятно для глаз.
            </p>
          </div>
          <div className="value-item">
            <span className="value-number">04.</span>
            <h4 className="value-title">Персональные настройки</h4>
            <p className="value-description">
              Гибкие категории, напоминания и приоритеты — настройте приложение так, как удобно именно вам.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;