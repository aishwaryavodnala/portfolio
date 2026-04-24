import React from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Sepsis Detection Model',
    description:
      'Developed a hybrid CNN + BiLSTM model for early sepsis prediction using time-series patient data at IIT Hyderabad. Built an end-to-end data pipeline, handled severe class imbalance with resampling, and optimized classification threshold via precision-recall curves to maximize F1-score.',
    tech: ['Python', 'TensorFlow', 'CNN-LSTM', 'BiLSTM'],
    period: 'Nov 2025 – Feb 2026',
    live: '',
  },
  {
    id: 2,
    title: 'HR Analytics – Attrition & Salary Loss',
    description:
      'Built ML models to predict employee attrition and forecast salary growth. Achieved AUC-ROC of 0.93 for attrition prediction and identified 733 retainable employees (~50%), estimating $12.1M annual salary loss. Random Forest was the best regression performer (R² = 0.44, RMSE = $5,172).',
    tech: ['Python', 'Scikit-learn', 'XGBoost', 'Random Forest'],
    period: 'Mar 2025 – Apr 2025',
    live: '',
  },
  {
    id: 3,
    title: 'Water Quality Prediction',
    description:
      'Built a classifier to predict water potability using physicochemical parameters. Handled missing values, feature scaling, and class imbalance with SMOTE. Compared Logistic Regression (63%), SVM (66%), and XGBoost (70%), with XGBoost as the best model.',
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE'],
    period: '2024',
    live: '',
  },
];

function Projects() {
  return (
    <div className="projects-page">
      <div className="projects-header">
        <span className="section-label">My Work</span>
        <h2 className="projects-title">Projects</h2>
        <p className="projects-subtitle">
          ML models and data science projects built during my internship at IIT Hyderabad and university coursework.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-top">
              <span className="project-num">0{project.id}</span>
              <div>
                <h3 className="project-title">{project.title}</h3>
                <span className="project-period">{project.period}</span>
              </div>
            </div>

            <p className="project-desc">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-badge">{t}</span>
              ))}
            </div>

            <div className="project-links">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link github-link"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12c0-5.523-4.477-10-10-10z" />
                </svg>
                GitHub Repo
              </a>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link live-link">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
