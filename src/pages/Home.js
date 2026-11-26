import React from 'react';
import { NavLink } from 'react-router-dom';
import './Home.css';

const GITHUB_USER = 'aishwarya-vodnala';

const profile = {
  name: 'Aishwarya Vodnala',
  role: 'CS Engineer · Backend & AI',
  aboutMe:
    'I am a final-year Computer Science student at Mahindra University, Hyderabad. I like building web apps that use machine learning to help people make decisions. At IIT Hyderabad, I am building a web app that helps doctors spot sepsis early and shows them why a patient is at risk. Most recently I built JobFit, which compares a resume with a job description and explains which skills are missing. I work mostly in Python, with Flask and SQL.',
  researchInterests: [
    'Building AI-powered web applications',
    'Machine learning for healthcare',
    'Backend development with Python and Flask',
    'Explainable AI: showing why a model made its decision',
  ],
  phone: '+91 9700562888',
  personalEmail: 'aishwarya28.vodnala@gmail.com',
  collegeEmail: 'se23ucse187@mahindrauniversity.edu.in',
  linkedin: 'https://www.linkedin.com/in/vodnala-aishwarya-865232333/',
  github: `https://github.com/${GITHUB_USER}`,
  location: 'Hyderabad, India',
  skills: [
    'Python', 'SQL', 'Flask', 'SQLite',
    'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy',
    'Matplotlib', 'HTML5', 'CSS3', 'Git', 'GitHub',
  ],
  photo: `${process.env.PUBLIC_URL}/profile.jpg`,
};

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-text">
            <p className="hero-greeting">Hello, I'm</p>
            <h1 className="hero-name">{profile.name}</h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-location">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
              </svg>
              {profile.location}
            </p>
            <div className="hero-actions">
              <NavLink to="/projects" className="btn btn-primary">View Projects</NavLink>
              <a href={`mailto:${profile.personalEmail}`} className="btn btn-outline">Contact Me</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">GitHub ↗</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">LinkedIn ↗</a>
            </div>
          </div>
          <div className="hero-photo-wrap">
            <div className="photo-ring">
              <img src={profile.photo} alt={profile.name} className="hero-photo" />
            </div>
          </div>
        </div>
        <div className="hero-bg-text" aria-hidden="true">AI · ML</div>
      </section>

      <section className="section about-section">
        <div className="section-inner">
          <span className="section-label">01 — About Me</span>
          <p className="about-text">{profile.aboutMe}</p>
          <div className="intern-badge">
            <span className="badge-dot"></span>
            AI/ML Intern @ IIT Hyderabad — Currently Active
          </div>
        </div>
      </section>

      <section className="section interests-section">
        <div className="section-inner">
          <span className="section-label">02 — Research Interests</span>
          <ul className="interest-list">
            {profile.researchInterests.map((item, i) => (
              <li key={i} className="interest-item">
                <span className="interest-num">0{i + 1}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section details-section">
        <div className="section-inner">
          <span className="section-label">03 — Personal Details</span>
          <div className="details-grid">
            <div className="detail-card">
              <span className="detail-label">Phone</span>
              <span className="detail-value">{profile.phone}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Personal Email</span>
              <span className="detail-value">{profile.personalEmail}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">College Email</span>
              <span className="detail-value">{profile.collegeEmail}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Location</span>
              <span className="detail-value">{profile.location}</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">University</span>
              <span className="detail-value">Mahindra University, Hyderabad</span>
            </div>
            <div className="detail-card">
              <span className="detail-label">Degree</span>
              <span className="detail-value">B.Tech — CSE (2023–2027)</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section">
        <div className="section-inner">
          <span className="section-label">04 — Technical Skills</span>
          <div className="skills-wrap">
            {profile.skills.map((skill, i) => (
              <span key={i} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
