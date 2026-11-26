import React from 'react';
import './Projects.css';

const GITHUB_USER = 'aishwarya-vodnala';
const repo = (name) => `https://github.com/${GITHUB_USER}/${name}`;

const projects = [
  {
    id: 1,
    title: 'JobFit – Resume-to-Job Matcher',
    tag: 'Latest',
    description:
      'A web app that compares a resume with a job description and gives a fit score out of 100. It finds skills in both texts, splits the job\'s skills into must-have and nice-to-have, and shows the resume line that proves each matched skill. It also lists missing skills and suggests improvements. Reads PDF resumes, saves results in SQLite, and has automated tests.',
    tech: ['Python', 'Flask', 'Scikit-learn', 'SQLite', 'pytest'],
    period: 'Nov 2026',
    github: repo('jobfit'),
    live: '',
  },
  {
    id: 2,
    title: 'Sepsis Early-Warning Web App',
    tag: 'IIT Hyderabad',
    description:
      'A web app for doctors, built during my internship at IIT Hyderabad. Doctors log in, add patients and run standard sepsis risk scores (qSOFA, SOFA, NEWS2); each result is saved and shown on a chart so they can see if a patient is getting worse. A trained deep-learning model predicts the chance of sepsis from vital signs and lab values, and the app shows which values are outside normal limits.',
    tech: ['Python', 'Flask', 'SQLite', 'TensorFlow'],
    period: 'Oct 2025 – Present',
    github: '',
    live: '',
  },
  {
    id: 3,
    title: 'Employee Attrition Prediction',
    tag: 'Team of 5',
    description:
      'Predicted which employees are likely to leave a company using IBM\'s HR dataset (1,470 employees). Compared Logistic Regression and Decision Tree models; Logistic Regression performed better (AUC 0.77 vs 0.51). Estimated the expected salary loss per department, with Sales and R&D carrying the highest risk.',
    tech: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib'],
    period: 'Mar 2025 – Apr 2025',
    github: '',
    live: '',
  },
  {
    id: 4,
    title: 'Water Quality Prediction',
    tag: 'Coursework',
    description:
      'Built a classifier to predict water potability using physicochemical parameters. Handled missing values, feature scaling, and class imbalance with SMOTE. Compared Logistic Regression (63%), SVM (66%), and XGBoost (70%), with XGBoost as the best model.',
    tech: ['Python', 'XGBoost', 'Scikit-learn', 'SMOTE'],
    period: '2024',
    github: '',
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
          Web apps and machine learning projects from my internship at IIT Hyderabad, my own work, and university coursework.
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
                {project.tag && <span className="project-tag">{project.tag}</span>}
              </div>
            </div>

            <p className="project-desc">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((t, i) => (
                <span key={i} className="tech-badge">{t}</span>
              ))}
            </div>

            {(project.github || project.live) && (
            <div className="project-links">
              {project.github && (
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
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="project-link live-link">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/>
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
