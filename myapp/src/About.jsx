import React from 'react';
import './App.css';
import './About.css';
import kellyImg from './images/kelly.jpg';
import wenzheImg from './images/wenzhe.jpeg';
import sakshiImg from './images/sakshi.jpeg';
import wajeehImg from './images/wajeeh.jpg';

export default function About() {
  const teamMembers = [
    {
      name: "Sakshi Patel",
      photo: sakshiImg,
      role: "Frontend",
      bio: "UX & frontend developer",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Rohith Karthikeyan",
      photo: "/images/rohith.jpg",
      role: "Backend",
      bio: "Backend & data integration",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
      name: "Wenzhe Zhou",
      photo: wenzheImg,
      role: "Fullstack",
      bio: "Fullstack & deployment",
      commits: 0,
      issues: 0,
      tests: 0,
    },
    {
    name: "Kelly Alvarez",
    photo: kellyImg,
    role: "Frontend",
    bio: "UI design & accessibility",
    commits: 0,
    issues: 0,
    tests: 0,
  },
  {
    name: "Wajeeh Jafry",
    photo: wajeehImg,
    role: "Backend",
    bio: "Database & API integration",
    commits: 0,
    issues: 0,
    tests: 0,
  }
  ];

  return (
    <div className="about-page">
      {/* Hero */}
     <header className="hero" style={{backgroundColor: "#3b82f6"}}>
        <p className="badge">About MyHealthMatters</p>
        <h1>Connecting Families to Affordable Healthcare</h1>
        <p className="subtitle">Helping low-income families find clinics, health services, and pharmacies.</p>
      </header>

      <main>
        {/* Mission */}
        <section className="about-section mission" style={{background: "#f0f8ff"}}>
          <div className="container">
            <h2>Our Mission</h2>
            <p>
              MyHealthMatters provides a community health navigator platform, helping families access
              low-cost clinics, health services, and pharmacies. Our intended users are families, volunteers, and local health agencies.
            </p>
          </div>
        </section>

        {/* Team */}
        <section className="about-section team" style={{background: "#e0f2fe"}}>
          <div className="container">
            <h2>Meet the Team</h2>
            <div className="team-grid">
              {teamMembers.map(member => (
                <div key={member.name} className="team-card">
                  <img src={member.photo} alt={member.name} className="team-photo"/>
                  <div className="team-info">
                    <h3>{member.name}</h3>
                    <span className="role-badge">{member.role}</span>
                    <p>{member.bio}</p>
                    <div className="team-stats">
                      <div className="stat"><strong>{member.commits}</strong><span>Commits </span></div>
                      <div className="stat"><strong>{member.issues}</strong><span>Issues</span></div>
                      <div className="stat"><strong>{member.tests}</strong><span>Unit Tests</span></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Data Sources & Tools */}
        <section className="about-section tools" style={{background: "#f8fafc"}}>
          <div className="container">
            <h2>Data & Tools</h2>
            <p>We use one public API for clinic and pharmacy data (scraping methodology in Phase II).</p>
            <div className="tool-grid">
              <div className="tool-card">React 18 - Frontend UI</div>
              <div className="tool-card">Vite - Dev & Build</div>
              <div className="tool-card">Postman - API Documentation</div>
              <div className="tool-card">GitLab - Version Control & CI/CD</div>
              <div className="tool-card">Docker - Optional Local Environment</div>
            </div>
          </div>
        </section>

        {/* Links */}
        <section className="about-section links" style={{background: "#e0f2fe"}}>
          <div className="container">
            <h2>Project Links</h2>
            <div className="link-grid">
              <a href="https://gitlab.com/your-repo" className="link-card">GitLab Repo</a>
              <a href="https://documenter.getpostman.com/view/your-public-postman-doc" className="link-card">Postman API</a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
